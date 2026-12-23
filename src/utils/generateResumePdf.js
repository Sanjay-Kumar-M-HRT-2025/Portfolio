import { jsPDF } from 'jspdf';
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
  if (typeof window === 'undefined' || typeof Image === 'undefined') {
    return null;
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), 2500);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      clearTimeout(timer);
      try {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          finish(null);
          return;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        // Crop cleanly around face, raised hand, and blazer shoulders
        const cropSize = Math.min(img.width * 0.52, img.height * 0.42);
        const sx = Math.max(0, img.width * 0.486 - cropSize / 2);
        const sy = Math.max(0, img.height * 0.048);
        ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);
        ctx.restore();

        // Crisp teal ring matching resume accent
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
        ctx.lineWidth = 6;
        ctx.strokeStyle = '#0f766e';
        ctx.stroke();

        finish(canvas.toDataURL('image/png'));
      } catch {
        finish(null);
      }
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(null);
    };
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
  const activeRole = roleObj || ROLE_RESUMES[0];
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const marginTop = 15;
  const marginBottom = 15;
  const contentW = pageW - marginX * 2;
  const lineH = 4.65;

  let y = marginTop;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > pageH - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(16);
    y += 3.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(title.toUpperCase()), marginX, y);
    y += 2;
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageW - marginX, y);
    y += 5.5;
  };

  const drawBullet = (text) => {
    const bulletIndent = 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.1);
    doc.setTextColor(...COLORS.body);
    const lines = doc.splitTextToSize(cleanText(text), contentW - bulletIndent);
    ensureSpace(lines.length * lineH + 2);
    doc.circle(marginX + 1.5, y - 1.1, 0.55, 'F');
    lines.forEach((line, idx) => {
      doc.text(line, marginX + bulletIndent, y + idx * lineH);
    });
    y += lines.length * lineH + 1.8;
  };

  const drawTechStack = (items, indentMm = 0) => {
    if (!Array.isArray(items) || items.length === 0) return;
    const label = 'Tech Stack: ';
    const startX = marginX + indentMm;
    const availW = contentW - indentMm;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    const labelW = doc.getTextWidth(label);
    const stackText = cleanText(items.join(', '));

    doc.setFont('helvetica', 'normal');
    const firstLineMaxW = Math.max(20, availW - labelW);
    const firstSplit = doc.splitTextToSize(stackText, firstLineMaxW);
    const firstLine = firstSplit[0] || '';
    const remainder = stackText.slice(firstLine.length).trimStart();
    const extraLines = remainder ? doc.splitTextToSize(remainder, availW) : [];
    const totalLines = 1 + extraLines.length;
    const stackLineH = 4.3;

    ensureSpace(totalLines * stackLineH + 3.5);
    y += 0.8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(...COLORS.ink);
    doc.text(label, startX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...COLORS.teal);
    doc.text(firstLine, startX + labelW, y);

    extraLines.forEach((line, idx) => {
      doc.text(line, startX, y + (idx + 1) * stackLineH);
    });

    y += totalLines * stackLineH + 2.6;
  };

  // --- HEADER ---
  const photoSize = 22.5;
  const headerTextW = withPhoto ? contentW - photoSize - 8 : contentW;

  if (withPhoto) {
    const photoDataUrl = await loadCircularPhotoDataUrl('/images/resume-profile.png');
    if (photoDataUrl) {
      doc.addImage(photoDataUrl, 'PNG', pageW - marginX - photoSize, y, photoSize, photoSize);
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...COLORS.ink);
  const fullNameText = cleanText(PERSONAL_DETAILS.fullName);
  doc.text(fullNameText, marginX, y + 5.2);
  const nameW = doc.getTextWidth(fullNameText);

  // --- HEADER ICONS (Next to name with clean gap; LinkedIn in official #0A66C2) ---
  const iconSize = 5.8;
  const iconGap = 2.6;
  const iconY = y + 0.1;
  let iconX = marginX + nameW + 6;

  const drawLinkedInIcon = (x, iy, url) => {
    if (!url) return;
    doc.setFillColor(10, 102, 194);
    doc.roundedRect(x, iy, iconSize, iconSize, 1.3, 1.3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(255, 255, 255);
    doc.text('in', x + iconSize / 2, iy + iconSize / 2 + 1.05, { align: 'center' });
    doc.link(x, iy, iconSize, iconSize, { url });
  };

  const drawGitHubIcon = (x, iy, url) => {
    if (!url) return;
    doc.setFillColor(...COLORS.ink);
    doc.roundedRect(x, iy, iconSize, iconSize, 1.3, 1.3, 'F');
    const cx = x + iconSize / 2;
    const cy = iy + iconSize / 2;
    doc.setFillColor(255, 255, 255);
    doc.ellipse(cx, cy - 0.15, 1.65, 1.4, 'F');
    doc.triangle(cx - 1.4, cy - 0.8, cx - 1.3, cy - 1.95, cx - 0.5, cy - 1.3, 'F');
    doc.triangle(cx + 1.4, cy - 0.8, cx + 1.3, cy - 1.95, cx + 0.5, cy - 1.3, 'F');
    doc.roundedRect(cx - 1.05, cy + 0.9, 2.1, 1.7, 0.65, 0.65, 'F');
    doc.setFillColor(...COLORS.ink);
    doc.circle(cx - 0.58, cy - 0.1, 0.25, 'F');
    doc.circle(cx + 0.58, cy - 0.1, 0.25, 'F');
    doc.link(x, iy, iconSize, iconSize, { url });
  };

  const drawPortfolioIcon = (x, iy, url) => {
    if (!url) return;
    doc.setFillColor(...COLORS.teal);
    doc.roundedRect(x, iy, iconSize, iconSize, 1.3, 1.3, 'F');
    const cx = x + iconSize / 2;
    const cy = iy + iconSize / 2;
    const r = 1.8;
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.32);
    doc.circle(cx, cy, r, 'S');
    doc.ellipse(cx, cy, 0.85, r, 'S');
    doc.line(cx - r, cy, cx + r, cy);
    doc.link(x, iy, iconSize, iconSize, { url });
  };

  if (PERSONAL_DETAILS.linkedin) {
    drawLinkedInIcon(iconX, iconY, PERSONAL_DETAILS.linkedin);
    iconX += iconSize + iconGap;
  }
  if (PERSONAL_DETAILS.github) {
    drawGitHubIcon(iconX, iconY, PERSONAL_DETAILS.github);
    iconX += iconSize + iconGap;
  }
  if (PERSONAL_DETAILS.portfolio) {
    drawPortfolioIcon(iconX, iconY, PERSONAL_DETAILS.portfolio);
  }

  y += 11.4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.2);
  doc.setTextColor(...COLORS.teal);
  const subtitleText = cleanText(activeRole.role);
  const subtitleLines = doc.splitTextToSize(subtitleText, headerTextW);
  subtitleLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += 6.2;
  });

  y += 1;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.muted);
  const contactText = cleanText(
    `${PERSONAL_DETAILS.phone}   •   ${PERSONAL_DETAILS.email}   •   ${PERSONAL_DETAILS.location}`
  );
  const contactLines = doc.splitTextToSize(contactText, headerTextW);
  contactLines.forEach((line, idx) => {
    doc.text(line, marginX, y);
    y += idx < contactLines.length - 1 ? 4.8 : 2.8;
  });

  if (withPhoto) {
    y = Math.max(y, marginTop + photoSize + 0.5);
  }

  doc.setDrawColor(...COLORS.teal);
  doc.setLineWidth(0.75);
  doc.line(marginX, y, pageW - marginX, y);
  y += 6.5;

  // --- PROFESSIONAL SUMMARY ---
  drawSectionHeading('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLORS.body);
  const summaryLines = doc.splitTextToSize(cleanText(activeRole.summary), contentW);
  ensureSpace(summaryLines.length * lineH + 3);
  summaryLines.forEach((line) => {
    doc.text(line, marginX, y);
    y += lineH;
  });
  y += 2;

  // --- WORK EXPERIENCE ---
  drawSectionHeading('Work Experience');
  ensureSpace(12);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.6);
  doc.setTextColor(...COLORS.ink);
  doc.text(cleanText(`${EXPERIENCE_DATA.role} — ${EXPERIENCE_DATA.company}`), marginX, y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.teal);
  doc.text(cleanText(EXPERIENCE_DATA.period), pageW - marginX, y, { align: 'right' });
  y += 6;

  EXPERIENCE_DATA.products.forEach((product) => {
    const bullets =
      product.id === 'goldis' && Array.isArray(activeRole.goldisHighlights)
        ? activeRole.goldisHighlights
        : product.highlights || [];
    const stackItems = product.techStack || product.tags || [];

    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(`${product.name} — ${product.subtitle}`), marginX, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(`(${product.period})`), pageW - marginX, y, { align: 'right' });
    y += 5.2;

    bullets.forEach((item) => drawBullet(item));
    drawTechStack(stackItems, 4.5);
    y += 2.2;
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

  const catColW = 45;
  const valColW = contentW - catColW - 4;
  const skillLineH = 4.5;

  skillRows.forEach((row, idx) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    const valLines = doc.splitTextToSize(cleanText(row.values), valColW);
    const catLines = doc.splitTextToSize(cleanText(row.label), catColW - 4);
    const rowLines = Math.max(valLines.length, catLines.length);
    const rowH = rowLines * skillLineH + 4;

    ensureSpace(rowH);

    if (idx % 2 === 1) {
      doc.setFillColor(...COLORS.rowAlt);
      doc.rect(marginX, y - 3.6, contentW, rowH, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.9);
    doc.setTextColor(...COLORS.ink);
    catLines.forEach((line, i) => {
      doc.text(line, marginX + 2, y + i * skillLineH);
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(...COLORS.body);
    valLines.forEach((line, i) => {
      doc.text(line, marginX + catColW, y + i * skillLineH);
    });

    y += rowH - 1.2;
    doc.setDrawColor(...COLORS.rowBorder);
    doc.setLineWidth(0.2);
    doc.line(marginX, y - 1.6, pageW - marginX, y - 1.6);
    y += 1.6;
  });
  y += 2;

  // --- KEY PROJECTS (Personal / Academic builds, excluding Work Experience products) ---
  const experienceNames = new Set(
    EXPERIENCE_DATA.products.map((p) => p.name.toLowerCase())
  );
  const keyProjects = PROJECTS.filter(
    (proj) =>
      !['goldis-platform', 'bookwedgo-crm'].includes(proj.id) &&
      !experienceNames.has(proj.title.toLowerCase())
  );
  drawSectionHeading('Key Projects');
  keyProjects.forEach((proj) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const descText = cleanText(proj.shortDesc);
    const descLines = doc.splitTextToSize(descText, contentW);
    ensureSpace(7 + descLines.length * lineH + 7);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(...COLORS.ink);
    doc.text(cleanText(proj.title), marginX, y);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(`(${proj.period})`), pageW - marginX, y, { align: 'right' });
    y += 4.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.body);
    descLines.forEach((line) => {
      doc.text(line, marginX, y);
      y += lineH;
    });
    drawTechStack(proj.techStack || []);
    y += 2.2;
  });

  // --- EDUCATION ---
  drawSectionHeading('Education');
  EDUCATION.forEach((edu, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    const degreeLines = doc.splitTextToSize(cleanText(edu.degree), contentW - 44);
    const instText = cleanText(edu.institution);
    const scoreText = cleanText(`Score: ${edu.score}`);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    const metaLines = doc.splitTextToSize(`${instText}  •  ${scoreText}`, contentW);

    ensureSpace(degreeLines.length * 4.5 + metaLines.length * 4.3 + 4);

    // Line 1: Degree + Period
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(...COLORS.ink);
    degreeLines.forEach((line, i) => {
      doc.text(line, marginX, y + i * 4.5);
    });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.teal);
    doc.text(cleanText(`(${edu.period})`), pageW - marginX, y, { align: 'right' });
    y += degreeLines.length * 4.5 + 0.5;

    // Line 2: Institution + Highlighted Score
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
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
      y += 5;
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.body);
      metaLines.forEach((line) => {
        doc.text(line, marginX, y);
        y += 4.4;
      });
    }

    if (idx < EDUCATION.length - 1) {
      doc.setDrawColor(...COLORS.rowBorder);
      doc.setLineWidth(0.2);
      doc.line(marginX, y - 1, pageW - marginX, y - 1);
      y += 2.6;
    } else {
      y += 2;
    }
  });

  // --- CERTIFICATIONS ---
  drawSectionHeading('Certifications');
  CERTIFICATIONS.forEach((cert) => {
    const text = cert.issuer ? `${cert.title} — ${cert.issuer}` : cert.title;
    drawBullet(text);
  });

  // --- LANGUAGES ---
  if (Array.isArray(PERSONAL_DETAILS.languages) && PERSONAL_DETAILS.languages.length > 0) {
    drawSectionHeading('Languages');
    PERSONAL_DETAILS.languages.forEach((lang) => {
      drawBullet(`${lang.name} — ${lang.proficiency}`);
    });
  }

  // --- LINKS (Dedicated bottom section with labeled clickable URLs) ---
  const profileLinks = [
    { label: 'LinkedIn', url: PERSONAL_DETAILS.linkedin },
    { label: 'GitHub', url: PERSONAL_DETAILS.github },
    { label: 'Portfolio', url: PERSONAL_DETAILS.portfolio },
  ].filter((item) => Boolean(item.url));

  if (profileLinks.length > 0) {
    drawSectionHeading('Links');
    profileLinks.forEach((item) => {
      const prefix = `${item.label}: `;
      const urlText = cleanText(item.url);
      ensureSpace(lineH + 2);
      doc.setFillColor(...COLORS.ink);
      doc.circle(marginX + 1.5, y - 1.1, 0.55, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.1);
      doc.setTextColor(...COLORS.ink);
      doc.text(prefix, marginX + 4.5, y);
      const prefixW = doc.getTextWidth(prefix);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...COLORS.teal);
      doc.textWithLink(urlText, marginX + 4.5 + prefixW, y, { url: item.url });
      y += lineH + 1.8;
    });
  }

  return doc;
}

export async function downloadResumePdf(roleObj, withPhoto = false) {
  const doc = await buildResumePdf(roleObj, withPhoto);
  const fileName = getResumeFileName(roleObj, withPhoto);
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}

export async function previewResumePdf(roleObj, withPhoto = false) {
  const previewTab = window.open('', '_blank');
  const doc = await buildResumePdf(roleObj, withPhoto);
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  if (previewTab && !previewTab.closed) {
    previewTab.location.href = blobUrl;
  } else {
    window.open(blobUrl, '_blank', 'noopener,noreferrer');
  }
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}
