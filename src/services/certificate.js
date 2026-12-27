import { jsPDF } from 'jspdf';
import { downloadBlob } from './download';

export function downloadCertificate({ name, course, date, id }) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const centre = (text, y, size, color, style = 'normal', font = 'helvetica') => {
    doc.setFont(font, style).setFontSize(size).setTextColor(color);
    while (doc.getTextWidth(text) > 250 && size > 10) doc.setFontSize((size -= 1));
    doc.text(text, 148.5, y, { align: 'center' });
  };
  doc.setFillColor('#FDFCFF').rect(0, 0, 297, 210, 'F');
  doc.setDrawColor('#7C3AED').setLineWidth(3).rect(8, 8, 281, 194);
  doc.setDrawColor('#EC4899').setLineWidth(0.6).rect(14, 14, 269, 182);
  [[14, 14], [283, 14], [14, 196], [283, 196]].forEach(([x, y]) => { doc.setFillColor('#2563EB').circle(x, y, 4, 'F'); });
  centre('LearnSphere', 36, 22, '#7C3AED', 'bold');
  centre('Certificate of Completion', 58, 34, '#1B1840', 'bold', 'times');
  centre('This certifies that', 76, 13, '#5B5980');
  // Built-in PDF fonts cover Latin text only; other scripts are shown in the on-screen preview.
  centre(name, 96, 32, '#2563EB', 'italic', 'times');
  doc.setDrawColor('#C4B5FD').setLineWidth(0.5).line(70, 102, 227, 102);
  centre('has successfully completed', 116, 13, '#5B5980');
  centre(course, 132, 22, '#1B1840', 'bold');
  centre(`Completed on ${date}`, 160, 12, '#5B5980');
  centre(`Certificate ID: ${id}`, 170, 11, '#5B5980');
  centre('Sample certificate from a product demonstration. Not an accredited qualification.', 188, 9, '#8B89A8');
  downloadBlob(`${id}.pdf`, doc.output('blob'));
}
