import { useState, useEffect, useRef, useCallback } from 'react';

export interface GPSPosition {
  latitude: number;
  longitude: number;
  accuracy: number; // meters
  speed: number | null; // m/s
  speedKmH: number; // km/h
  heading: number | null; // degrees
  altitude: number | null; // meters
  timestamp: number;
  isFiltered?: boolean;
}

export type GPSPermissionState = 'prompt' | 'granted' | 'denied' | 'unsupported';

interface UseGeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  autoStart?: boolean;
  minDistanceMeters?: number; // Distance threshold filter
  accuracyThresholdMeters?: number; // Ignore updates worse than this accuracy
}

/**
 * Exponential Moving Average (EMA) / Kalman-style smoothing algorithm
 * Filters out jittery GPS hardware noise
 */
function smoothCoordinate(
  prevVal: number,
  newVal: number,
  smoothingFactor: number = 0.35
): number {
  return prevVal + smoothingFactor * (newVal - prevVal);
}

/**
 * Haversine formula to compute distance in meters between two lat/lng points
 */
function getHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Radius of Earth in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function useGeolocation(options: UseGeolocationOptions = {}) {
  const {
    enableHighAccuracy = true,
    timeout = 20000,
    maximumAge = 0,
    autoStart = true,
    minDistanceMeters = 2, // minimum 2 meters movement to update path
    accuracyThresholdMeters = 100 // reject inaccurate wifi/IP fallback fixes over 100m
  } = options;

  const [position, setPosition] = useState<GPSPosition | null>(null);
  const [permissionState, setPermissionState] = useState<GPSPermissionState>('prompt');
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pathHistory, setPathHistory] = useState<[number, number][]>([]);

  const watchIdRef = useRef<number | null>(null);
  const rawPositionRef = useRef<GPSPosition | null>(null);

  // Check browser permission status
  useEffect(() => {
    if (!navigator.geolocation) {
      setPermissionState('unsupported');
      setError('Geolocation is not supported by this browser/device.');
      return;
    }

    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then((res) => {
        setPermissionState(res.state as GPSPermissionState);
        res.onchange = () => setPermissionState(res.state as GPSPermissionState);
      }).catch(() => {});
    }
  }, []);

  const handleSuccess = useCallback((pos: GeolocationPosition) => {
    const coords = pos.coords;
    const rawAccuracy = Math.round(coords.accuracy);

    // Reject extremely inaccurate readings (e.g. cellular IP location fallback > 100m)
    if (rawAccuracy > accuracyThresholdMeters && rawPositionRef.current !== null) {
      console.warn(`[GPS Optimizer] Rejected noisy update (Accuracy: ${rawAccuracy}m > threshold ${accuracyThresholdMeters}m)`);
      return;
    }

    let targetLat = coords.latitude;
    let targetLng = coords.longitude;

    // Apply EMA noise filter if previous point exists
    if (rawPositionRef.current) {
      targetLat = smoothCoordinate(rawPositionRef.current.latitude, coords.latitude, 0.4);
      targetLng = smoothCoordinate(rawPositionRef.current.longitude, coords.longitude, 0.4);
    }

    const speedMs = coords.speed || 0;
    const smoothedPos: GPSPosition = {
      latitude: targetLat,
      longitude: targetLng,
      accuracy: rawAccuracy,
      speed: coords.speed,
      speedKmH: Math.round(speedMs * 3.6),
      heading: coords.heading,
      altitude: coords.altitude,
      timestamp: pos.timestamp,
      isFiltered: true
    };

    rawPositionRef.current = smoothedPos;
    setPosition(smoothedPos);
    setPermissionState('granted');
    setError(null);

    // Append to path history only if moved beyond distance threshold (reduces map jitter)
    setPathHistory(prev => {
      if (prev.length === 0) return [[targetLat, targetLng]];
      const last = prev[prev.length - 1];
      const dist = getHaversineDistance(last[0], last[1], targetLat, targetLng);
      if (dist >= minDistanceMeters) {
        return [...prev, [targetLat, targetLng]];
      }
      return prev;
    });
  }, [accuracyThresholdMeters, minDistanceMeters]);

  const handleError = useCallback((err: GeolocationPositionError) => {
    let msg = 'Failed to acquire high-accuracy GPS fix.';
    switch (err.code) {
      case err.PERMISSION_DENIED:
        msg = 'GPS permission denied. Enable location services in your browser settings.';
        setPermissionState('denied');
        break;
      case err.POSITION_UNAVAILABLE:
        msg = 'Device GPS signal unavailable. Move near a window or outdoors.';
        break;
      case err.TIMEOUT:
        msg = 'GPS acquisition timed out. Retrying high-precision satellite lock...';
        break;
    }
    setError(msg);
    setIsTracking(false);
  }, []);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation unsupported.');
      return;
    }

    setError(null);
    setIsTracking(true);

    // Request high precision single fix
    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    });

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    // Continuous high precision tracking
    watchIdRef.current = navigator.geolocation.watchPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 0
    });
  }, [handleSuccess, handleError]);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  }, []);

  useEffect(() => {
    if (autoStart) {
      startTracking();
    }
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [autoStart, startTracking]);

  return {
    position,
    permissionState,
    isTracking,
    error,
    pathHistory,
    startTracking,
    stopTracking,
    clearHistory: () => setPathHistory([])
  };
}
