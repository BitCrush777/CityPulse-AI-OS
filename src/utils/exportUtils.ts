import jsPDF from 'jspdf';
import type { SmartAIChatMessage } from '../types/ai';

export const exportChatToMarkdown = (title: string, messages: SmartAIChatMessage[]) => {
  let content = `# CityPulse AI Command Center - ${title}\n\n`;
  content += `**Export Date:** ${new Date().toLocaleString()}\n`;
  content += `**System Context:** Smart City Operations Intelligence Matrix\n\n---\n\n`;

  messages.forEach((msg) => {
    const role = msg.sender === 'user' ? '👤 Citizen / Operator' : '🤖 CityPulse AI Officer';
    content += `### ${role} [${msg.timestamp}]\n\n${msg.content}\n\n`;
    if (msg.widget) {
      content += `*Attached Data Widget: ${msg.widget.title} (${msg.widget.type})*\n\n`;
    }
    content += `---\n\n`;
  });

  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${title.replace(/\s+/g, '_')}_Report.md`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportChatToPDF = (title: string, messages: SmartAIChatMessage[]) => {
  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.setTextColor(37, 99, 235);
  doc.text(`CityPulse AI OS - Operational Report`, 14, y);
  y += 8;

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Title: ${title} | Date: ${new Date().toLocaleString()}`, 14, y);
  y += 12;
  doc.line(14, y, 196, y);
  y += 10;

  messages.forEach((msg) => {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    if (msg.sender === 'user') {
      doc.setTextColor(37, 99, 235);
      doc.text(`[USER/OFFICER] - ${msg.timestamp}`, 14, y);
    } else {
      doc.setTextColor(16, 185, 129);
      doc.text(`[CITYPULSE AI OFFICER] - ${msg.timestamp}`, 14, y);
    }
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);

    const cleanLines = doc.splitTextToSize(msg.content.replace(/[*#_`]/g, ''), 180);
    doc.text(cleanLines, 14, y);
    y += cleanLines.length * 5 + 8;
  });

  doc.save(`${title.replace(/\s+/g, '_')}_Official_Report.pdf`);
};
