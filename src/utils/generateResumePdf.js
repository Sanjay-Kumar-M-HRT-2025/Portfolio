import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_DATA,
  PERSONAL_DETAILS,
  PROJECTS,
  ROLE_RESUMES,
  SKILL_CATEGORIES,
} from '../data/portfolioData.js';

const COLORS = {
  ink: [15, 23, 42],
  body: [30, 41, 59],
  muted: [71, 85, 105],
  subtle: [100, 116, 139],
  teal: [15, 118, 110],
  border: [203, 213, 225],
  rowBorder: [226, 232, 240],
  rowAlt: [241, 245, 249],
};

/** Normalize characters outside standard PDF WinAnsi encoding. */
function cleanText(value) {
  return String(value ?? '')
    .replace(/\u2192/g, '->')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ');
}

/** Load an image URL into a circular cropped PNG data URL for the Photo variant. */
async function loadCircularPhotoDataUrl(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Top-aligned cover crop so face & shoulders frame cleanly
        const scale = Math.max(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (size - drawW) / 2;
        const offsetY = 0;
        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        ctx.restore();

        // Crisp teal ring matching resume accent
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#0f766e';
        ctx.stroke();

        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function getResumeFileName(roleObj, withPhoto) {
  const safeName = cleanText(PERSONAL_DETAILS.fullName || 'Resume')
    .trim()
    .replace(/\s+/g, '-');
  const safeRole = cleanText(roleObj?.role || 'Profile')
    .trim()
    .replace(/\s+/g, '-');
  return `${safeName}-${safeRole}-Resume-${withPhoto ? 'Photo' : 'ATS'}.pdf`;
}

/**
 * Dynamically builds a crisp, ATS-friendly vector PDF directly from live
 * portfolioData.js entries so any future data edits reflect immediately.
 */
export async function buildResumePdf(roleObj, withPhoto = false) {
  const { jsPDF } = await import('jspdf');
  const activeRole = roleObj || ROLE_RESUMES[0];
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const marginTop = 13;
  const marginBottom = 16;
  const contentW = pageW - marginX * 2;
  const lineH = 4.2;

  let y = marginTop;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > pageH - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(12);
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(title.toUpperCase()), marginX, y);
    y += 1.6;
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageW - marginX, y);
    y += 4.5;
  };

  const drawBullet = (text) => {
    const bulletIndent = 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.body);
    const lines = doc.splitTextToSize(cleanText(text), contentW - bulletIndent);
    ensureSpace(lines.length * lineH + 1.5);
    doc.circle(marginX + 1.5, y - 1.1, 0.55, 'F');
    lines.forEach((line, idx) => {
      doc.text(line, marginX + bulletIndent, y + idx * lineH);
    });
    y += lines.length * lineH + 1.2;
  };

  const drawTechStack = (items, indentMm = 0) => {
    if (!Array.isArray(items) || items.length === 0) return;
    const label = 'Tech Stack: ';
    const startX = marginX + indentMm;
    const availW = contentW - indentMm;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const labelW = doc.getTextWidth(label);
    const stackText = cleanText(items.join(', '));

    doc.setFont('helvetica', 'normal');
    const firstLineMaxW = Math.max(20, availW - labelW);
    const firstSplit = doc.splitTextToSize(stackText, firstLineMaxW);
    const firstLine = firstSplit[0] || '';
    const remainder = stackText.slice(firstLine.length).trimStart();
    const extraLines = remainder ? doc.splitTextToSize(remainder, availW) : [];
    const totalLines = 1 + extraLines.length;

    ensureSpace(totalLines * 3.9 + 1.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.ink);
    doc.text(label, startX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.teal);
    doc.text(firstLine, startX + labelW, y);

    extraLines.forEach((line, idx) => {
      doc.text(line, startX, y + (idx + 1) * 3.9);
    });

    y += totalLines * 3.9 + 1.8;
  };

  // --- HEADER ---
  const photoSize = 21;
  const headerTextW = withPhoto ? contentW - photoSize - 6 : contentW;

  if (withPhoto) {
    const photoDataUrl = await loadCircularPhotoDataUrl('/images/sk-headshot.jpg');
    if (photoDataUrl) {
      doc.addImage(photoDataUrl, 'PNG', pageW - marginX - photoSize, y - 1, photoSize, photoSize);
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...COLORS.ink);
  doc.text(cleanText(PERSONAL_DETAILS.fullName), marginX, y + 4.5);
  y += 9.2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.teal);
  const subtitleText = cleanText(`${activeRole.role} • ${activeRole.badge}`);
  const subtitleLines = doc.splitTextToSize(subtitleText, headerTextW);
  subtitleLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += 4.5;
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(...COLORS.muted);
  const contactText = cleanText(
    `${PERSONAL_DETAILS.phone}  |  ${PERSONAL_DETAILS.email}  |  ${PERSONAL_DETAILS.location}`
  );
  const contactLines = doc.splitTextToSize(contactText, headerTextW);
  contactLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += 4;
  });

  // Links line 1: LinkedIn | GitHub
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.teal);
  const liLabel = cleanText(PERSONAL_DETAILS.linkedinLabel);
  const ghLabel = cleanText(PERSONAL_DETAILS.githubLabel);
  const sep = '  |  ';
  doc.textWithLink(liLabel, marginX, y, { url: PERSONAL_DETAILS.linkedin });
  const liW = doc.getTextWidth(liLabel);
  doc.setTextColor(...COLORS.subtle);
  doc.setFont('helvetica', 'normal');
  doc.text(sep, marginX + liW, y);
  const sepW = doc.getTextWidth(sep);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...COLORS.teal);
  doc.textWithLink(ghLabel, marginX + liW + sepW, y, { url: PERSONAL_DETAILS.github });
  y += 4.2;

  // Links line 2: Portfolio Link
  if (PERSONAL_DETAILS.portfolio) {
    const prefix = 'Portfolio Link: ';
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...COLORS.ink);
    doc.text(prefix, marginX, y);
    const prefixW = doc.getTextWidth(prefix);
    doc.setTextColor(...COLORS.teal);
    doc.textWithLink(cleanText(PERSONAL_DETAILS.portfolio), marginX + prefixW, y, {
      url: PERSONAL_DETAILS.portfolio,
    });
    y += 4.2;
  }

  if (withPhoto) {
    y = Math.max(y, marginTop + photoSize + 1);
  }

  doc.setDrawColor(...COLORS.teal);
  doc.setLineWidth(0.7);
  doc.line(marginX, y, pageW - marginX, y);
  y += 5;

  // --- PROFESSIONAL SUMMARY ---
  drawSectionHeading('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.1);
  doc.setTextColor(...COLORS.body);
  const summaryLines = doc.splitTextToSize(cleanText(activeRole.summary), contentW);
  ensureSpace(summaryLines.length * lineH + 2);
  summaryLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += lineH;
  });
  y += 1.5;

  // --- WORK EXPERIENCE ---
  drawSectionHeading('Work Experience');
  ensureSpace(10);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.4);
  doc.setTextColor(...COLORS.ink);
  doc.text(cleanText(`${EXPERIENCE_DATA.role} — ${EXPERIENCE_DATA.company}`), marginX, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.7);
  doc.setTextColor(...COLORS.teal);
  doc.text(cleanText(EXPERIENCE_DATA.period), pageW - marginX, y, { align: 'right' });
  y += 4.8;

  EXPERIENCE_DATA.products.forEach((product) => {
    const bullets =
      product.id === 'goldis' && Array.isArray(activeRole.goldisHighlights)
        ? activeRole.goldisHighlights
        : product.highlights || [];
    const stackItems = product.techStack || product.tags || [];

    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(`${product.name} — ${product.subtitle}`), marginX, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(product.period), pageW - marginX, y, { align: 'right' });
    y += 4.5;

    bullets.forEach((item) => drawBullet(item));
    drawTechStack(stackItems, 4.2);
    y += 1.2;
  });

  // --- TECHNICAL SKILLS ---
  drawSectionHeading('Technical Skills');
  const skillRows = [
    ...(Array.isArray(activeRole.topSkills) && activeRole.topSkills.length > 0
      ? [{ label: 'Role Focus', values: activeRole.topSkills.join(', ') }]
      : []),
    ...SKILL_CATEGORIES.map((cat) => ({
      label: cat.label,
      values: (cat.skills || []).map((s) => s.name).join(', '),
    })),
  ];

  const catColW = 44;
  const valColW = contentW - catColW - 4;

  skillRows.forEach((row, idx) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const valLines = doc.splitTextToSize(cleanText(row.values), valColW);
    const catLines = doc.splitTextToSize(cleanText(row.label), catColW - 3);
    const rowLines = Math.max(valLines.length, catLines.length);
    const rowH = rowLines * 4 + 3;

    ensureSpace(rowH);

    if (idx % 2 === 1) {
      doc.setFillColor(...COLORS.rowAlt);
      doc.rect(marginX, y - 3.3, contentW, rowH, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.ink);
    catLines.forEach((line, i) => {
      doc.text(line, marginX + 1.5, y + i * 4);
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...COLORS.body);
    valLines.forEach((line, i) => {
      doc.text(line, marginX + catColW, y + i * 4);
    });

    y += rowH - 1.5;
    doc.setDrawColor(...COLORS.rowBorder);
    doc.setLineWidth(0.2);
    doc.line(marginX, y - 1.2, pageW - marginX, y - 1.2);
    y += 1.5;
  });
  y += 1.5;

  // --- KEY PROJECTS ---
  drawSectionHeading('Key Projects');
  PROJECTS.forEach((proj) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    const descText = cleanText(proj.shortDesc);
    const descLines = doc.splitTextToSize(descText, contentW);
    ensureSpace(5 + descLines.length * lineH + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(proj.title), marginX, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(proj.period), pageW - marginX, y, { align: 'right' });
    y += 4.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(...COLORS.body);
    descLines.forEach((line) => {
      doc.text(line, marginX, y);
      y += lineH;
    });
    drawTechStack(proj.techStack || []);
    y += 1.2;
  });

  // --- EDUCATION ---
  drawSectionHeading('Education');
  EDUCATION.forEach((edu, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    const degreeLines = doc.splitTextToSize(cleanText(edu.degree), contentW - 34);
    const instText = cleanText(edu.institution);
    const scoreText = cleanText(`Score: ${edu.score}`);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const metaLines = doc.splitTextToSize(`${instText}  •  ${scoreText}`, contentW);

    ensureSpace(degreeLines.length * 4.2 + metaLines.length * 4 + 3);

    // Line 1: Degree + Period
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLORS.ink);
    degreeLines.forEach((line, i) => {
      doc.text(line, marginX, y + i * 4.2);
    });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(edu.period), pageW - marginX, y, { align: 'right' });
    y += degreeLines.length * 4.2 + 0.3;

    // Line 2: Institution + Highlighted Score
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    const instW = doc.getTextWidth(instText);
    const sepText = '  •  ';
    const sepW = doc.getTextWidth(sepText);
    doc.setFont('helvetica', 'bold');
    const scoreW = doc.getTextWidth(scoreText);

    if (instW + sepW + scoreW <= contentW) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.body);
      doc.text(instText, marginX, y);
      doc.setTextColor(...COLORS.subtle);
      doc.text(sepText, marginX + instW, y);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...COLORS.teal);
      doc.text(scoreText, marginX + instW + sepW, y);
      y += 4.3;
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.body);
      metaLines.forEach((line) => {
        doc.text(line, marginX, y);
        y += 4;
      });
    }

    if (idx < EDUCATION.length - 1) {
      doc.setDrawColor(...COLORS.rowBorder);
      doc.setLineWidth(0.2);
      doc.line(marginX, y - 0.8, pageW - marginX, y - 0.8);
      y += 2;
    } else {
      y += 1.2;
    }
  });

  // --- CERTIFICATIONS & LANGUAGES ---
  drawSectionHeading('Certifications & Languages');
  CERTIFICATIONS.forEach((cert) => {
    const text = cert.issuer ? `${cert.title} — ${cert.issuer}` : cert.title;
    drawBullet(text);
  });

  if (Array.isArray(PERSONAL_DETAILS.languages) && PERSONAL_DETAILS.languages.length > 0) {
    const langText = `Languages: ${PERSONAL_DETAILS.languages
      .map((l) => `${l.name} (${l.proficiency})`)
      .join('  |  ')}`;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    const langLines = doc.splitTextToSize(cleanText(langText), contentW);
    ensureSpace(langLines.length * lineH + 2);
    doc.setTextColor(...COLORS.body);
    langLines.forEach((line) => {
      doc.text(line, marginX, y);
      y += lineH;
    });
  }

  // --- PAGE FOOTERS ---
  const totalPages = doc.getNumberOfPages();
  const variantLabel = withPhoto ? 'Tailored Resume with Photo' : 'Tailored ATS Resume';
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    const footerY = pageH - 8.5;
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(marginX, footerY - 3, pageW - marginX, footerY - 3);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.subtle);
    doc.text(cleanText(`${PERSONAL_DETAILS.fullName} — ${activeRole.role}`), marginX, footerY);
    doc.text(
      cleanText(`${variantLabel}  •  Page ${p} of ${totalPages}`),
      pageW - marginX,
      footerY,
      { align: 'right' }
    );
  }

  return doc;
}

export async function downloadResumePdf(roleObj, withPhoto = false) {
  const doc = await buildResumePdf(roleObj, withPhoto);
  doc.save(getResumeFileName(roleObj, withPhoto));
}

export async function previewResumePdf(roleObj, withPhoto = false) {
  const doc = await buildResumePdf(roleObj, withPhoto);
  const blobUrl = doc.output('bloburl');
  window.open(blobUrl, '_blank', 'noopener,noreferrer');
}
