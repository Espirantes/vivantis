import logoData from './logo-zpl.json';

export interface LabelData {
  palletNumber: string;
  weight: number;
}

const LABEL_WIDTH_DOTS = 1181; // 100mm at 300dpi
const LABEL_HEIGHT_DOTS = 1772; // 150mm at 300dpi
const WEIGHT_THRESHOLD = 15;

/**
 * Generate ZPL for a label based on weight.
 * ≤15 kg = standard label
 * >15 kg = heavy label with warning icon
 */
export function generateZpl(data: LabelData): string {
  const isHeavy = data.weight > WEIGHT_THRESHOLD;
  const weightStr = `${data.weight} kg`;

  // Center the logo horizontally
  const logoWidthDots = logoData.width * 8; // bytes * 8 = pixels
  const logoX = Math.round((LABEL_WIDTH_DOTS - logoWidthDots) / 2);

  const zpl = [
    '^XA', // Start label
    `^PW${LABEL_WIDTH_DOTS}`, // Print width
    `^LL${LABEL_HEIGHT_DOTS}`, // Label length
    '^CI28', // UTF-8

    // Logo (centered, top)
    `^FO${logoX},80`,
    logoData.zplCommand,
    '^FS',

    // Horizontal line under logo
    `^FO40,340^GB1100,4,4^FS`,

    // "Paleta:" label
    `^FO80,420^A0N,40,40^FDPaleta:^FS`,
    // Pallet number (large)
    `^FO80,480^A0N,70,70^FD${data.palletNumber}^FS`,

    // Horizontal line
    `^FO40,600^GB1100,4,4^FS`,

    // "Váha:" label
    `^FO80,680^A0N,40,40^FDVáha:^FS`,
    // Weight (large, bold)
    `^FO80,740^A0N,90,90^FD${weightStr}^FS`,
  ];

  if (isHeavy) {
    // Horizontal line before warning
    zpl.push(`^FO40,900^GB1100,4,4^FS`);

    // Warning triangle (⚠) using box drawing
    // Triangle made of lines
    const warnX = Math.round(LABEL_WIDTH_DOTS / 2);
    zpl.push(
      // Warning box
      `^FO80,960^GB1020,500,4^FS`,

      // Exclamation mark icon (large)
      `^FO${warnX - 140},1000^A0N,200,200^FD! ! !^FS`,

      // Warning text
      `^FO${warnX - 260},1220^A0N,80,80^FDTEZKA PALETA^FS`,

      // Weight repeated large
      `^FO${warnX - 160},1340^A0N,100,100^FD${weightStr}^FS`,
    );
  }

  zpl.push('^XZ'); // End label

  return zpl.join('\n');
}
