import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const resumeJsonPath = path.join(rootDir, 'src', 'content', 'resume-data.json');
const outputDir = path.join(rootDir, 'public', 'assets', 'resume');
const outputPath = path.join(outputDir, 'mathew-chris-hopton-resume.pdf');

const pageWidth = 612;
const pageHeight = 792;
const marginX = 48;
const marginTop = 44;
const marginBottom = 48;

const sanitize = (text) =>
  text
    .normalize('NFKD')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '-')
    .replace(/[^\x20-\x7E]/g, '');

const wrapText = (text, font, fontSize, maxWidth) => {
  const safeText = sanitize(text);
  const words = safeText.split(/\s+/).filter(Boolean);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;
    const lineWidth = font.widthOfTextAtSize(nextLine, fontSize);

    if (lineWidth <= maxWidth) {
      currentLine = nextLine;
      continue;
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    currentLine = word;
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
};

const resumeData = JSON.parse(await readFile(resumeJsonPath, 'utf8'));
const pdfDoc = await PDFDocument.create();
const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

let page = pdfDoc.addPage([pageWidth, pageHeight]);
let cursorY = pageHeight - marginTop;

const maxTextWidth = pageWidth - marginX * 2;

const startNewPage = () => {
  page = pdfDoc.addPage([pageWidth, pageHeight]);
  cursorY = pageHeight - marginTop;
};

const ensureSpace = (neededHeight) => {
  if (cursorY - neededHeight < marginBottom) {
    startNewPage();
  }
};

const drawLines = (lines, options) => {
  const { font, fontSize, color = rgb(0.1, 0.18, 0.22), lineHeight = fontSize + 3 } = options;

  ensureSpace(lines.length * lineHeight + 4);

  for (const line of lines) {
    page.drawText(sanitize(line), {
      x: marginX,
      y: cursorY,
      font,
      size: fontSize,
      color,
    });
    cursorY -= lineHeight;
  }

  cursorY -= 4;
};

const drawParagraph = (text, options) => {
  const { font = regularFont, fontSize = 10.5 } = options;
  const lines = wrapText(text, font, fontSize, maxTextWidth);
  drawLines(lines, { ...options, font, fontSize });
};

const drawHeading = (text) => {
  ensureSpace(28);
  page.drawText(sanitize(text.toUpperCase()), {
    x: marginX,
    y: cursorY,
    font: boldFont,
    size: 11,
    color: rgb(0.06, 0.32, 0.29),
  });
  cursorY -= 16;
  page.drawLine({
    start: { x: marginX, y: cursorY },
    end: { x: pageWidth - marginX, y: cursorY },
    thickness: 1,
    color: rgb(0.79, 0.72, 0.62),
  });
  cursorY -= 14;
};

const drawBulletList = (items) => {
  for (const item of items) {
    const wrapped = wrapText(item, regularFont, 10, maxTextWidth - 14);
    ensureSpace(wrapped.length * 13 + 4);

    wrapped.forEach((line, index) => {
      page.drawText(index === 0 ? '- ' : '  ', {
        x: marginX,
        y: cursorY,
        font: regularFont,
        size: 10,
        color: rgb(0.1, 0.18, 0.22),
      });
      page.drawText(sanitize(line), {
        x: marginX + 12,
        y: cursorY,
        font: regularFont,
        size: 10,
        color: rgb(0.1, 0.18, 0.22),
      });
      cursorY -= 13;
    });

    cursorY -= 1;
  }

  cursorY -= 4;
};

drawLines([resumeData.name], {
  font: boldFont,
  fontSize: 19,
  lineHeight: 22,
  color: rgb(0.08, 0.19, 0.23),
});

drawParagraph(
  `${resumeData.headline} ${resumeData.contact.email} | ${resumeData.contact.phone} | ${resumeData.contact.linkedinLabel} | ${resumeData.contact.locations.join(' / ')}`,
  {
    fontSize: 10.25,
    color: rgb(0.25, 0.35, 0.39),
    lineHeight: 13,
  },
);

drawHeading('Summary');
drawParagraph(resumeData.summary, { fontSize: 10.5, lineHeight: 14 });

drawHeading('Skills');
for (const group of resumeData.skills) {
  drawParagraph(`${group.label}: ${group.items.join(', ')}`, {
    fontSize: 10,
    lineHeight: 13,
  });
}

drawHeading('Education');
for (const entry of resumeData.education) {
  drawParagraph(`${entry.school} - ${entry.degree}`, {
    font: boldFont,
    fontSize: 10.5,
    lineHeight: 13,
  });
  if (entry.secondaryDegree) {
    drawParagraph(entry.secondaryDegree, {
      fontSize: 10,
      lineHeight: 13,
      color: rgb(0.25, 0.35, 0.39),
    });
  }
  drawParagraph(entry.dateLabel, {
    fontSize: 9.5,
    lineHeight: 12,
    color: rgb(0.25, 0.35, 0.39),
  });
}

drawHeading('Certifications');
for (const entry of resumeData.certifications) {
  drawParagraph(`${entry.title} - ${entry.dateLabel}`, {
    fontSize: 10,
    lineHeight: 13,
  });
}

drawHeading('Experience');
for (const role of resumeData.experience) {
  drawParagraph(`${role.title} | ${role.company} | ${role.location} | ${role.period}`, {
    font: boldFont,
    fontSize: 10.3,
    lineHeight: 13,
  });
  drawBulletList(role.bullets);
}

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, await pdfDoc.save());

console.log(`Generated ${path.relative(rootDir, outputPath)}`);

