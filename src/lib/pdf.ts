import jsPDF from 'jspdf';

export interface PdfLabelData {
  palletNumber: string;
  weight: number;
  logoUrl: string;
}

const LABEL_WIDTH_MM = 100;
const LABEL_HEIGHT_MM = 150;
const WEIGHT_THRESHOLD = 15;

/**
 * Generate a PDF label (100x150mm) and trigger download.
 */
export async function downloadLabelPdf(data: PdfLabelData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [LABEL_WIDTH_MM, LABEL_HEIGHT_MM],
  });

  const isHeavy = data.weight > WEIGHT_THRESHOLD;
  const centerX = LABEL_WIDTH_MM / 2;

  // Load logo
  const logoImg = await loadImage(data.logoUrl);
  const logoWidth = 50;
  const logoHeight = logoWidth * (logoImg.height / logoImg.width);
  doc.addImage(logoImg, 'PNG', centerX - logoWidth / 2, 6, logoWidth, logoHeight);

  // Line under logo
  const lineY = 6 + logoHeight + 4;
  doc.setDrawColor(0);
  doc.setLineWidth(0.3);
  doc.line(8, lineY, LABEL_WIDTH_MM - 8, lineY);

  // Paleta label
  let y = lineY + 8;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Paleta:', 10, y);

  // Pallet number
  y += 8;
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text(data.palletNumber, 10, y);

  // Line
  y += 6;
  doc.line(8, y, LABEL_WIDTH_MM - 8, y);

  // Váha label
  y += 8;
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Váha:', 10, y);

  // Weight
  y += 10;
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text(`${data.weight} kg`, 10, y);

  if (isHeavy) {
    // Warning section
    y += 8;
    doc.line(8, y, LABEL_WIDTH_MM - 8, y);

    // Warning box
    y += 4;
    doc.setDrawColor(0);
    doc.setLineWidth(0.8);
    doc.rect(8, y, LABEL_WIDTH_MM - 16, 48);

    // Warning icon
    y += 16;
    doc.setFontSize(40);
    doc.setFont('helvetica', 'bold');
    doc.text('! ! !', centerX, y, { align: 'center' });

    // Warning text
    y += 14;
    doc.setFontSize(22);
    doc.text('TĚŽKÁ PALETA', centerX, y, { align: 'center' });

    // Weight again
    y += 12;
    doc.setFontSize(26);
    doc.text(`${data.weight} kg`, centerX, y, { align: 'center' });
  }

  doc.save(`stitek-${data.palletNumber}.pdf`);
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}
