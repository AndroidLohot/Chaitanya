/**
 * Pure client-side offline image resizing (20 KB – 50 KB passport photos)
 * and PDF inspection / compression / image-to-PDF utilities.
 * Zero backend uploads — everything runs in memory inside Google Chrome.
 */

export interface PhotoPreset {
  id: string;
  width: number;
  height: number;
  label: { en: string; mr: string; hi: string };
}

export const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: 'passport',
    width: 275,
    height: 354,
    label: {
      en: 'Passport 3.5 × 4.5 cm (275 × 354 px)',
      mr: 'पासपोर्ट 3.5 × 4.5 सेमी (275 × 354 px)',
      hi: 'पासपोर्ट 3.5 × 4.5 सेमी (275 × 354 px)',
    },
  },
  {
    id: 'square',
    width: 300,
    height: 300,
    label: {
      en: 'Square UDID (300 × 300 px)',
      mr: 'चौकोनी UDID (300 × 300 px)',
      hi: 'वर्गाकार UDID (300 × 300 px)',
    },
  },
  {
    id: 'signature',
    width: 300,
    height: 100,
    label: {
      en: 'Signature Strip (300 × 100 px)',
      mr: 'सही पट्टी (300 × 100 px)',
      hi: 'हस्ताक्षर पट्टी (300 × 100 px)',
    },
  },
];

export interface TargetRange {
  id: string;
  minKB: number;
  maxKB: number;
  label: { en: string; mr: string; hi: string };
}

export const PHOTO_TARGET_RANGES: TargetRange[] = [
  {
    id: '20-50',
    minKB: 20,
    maxKB: 50,
    label: {
      en: '20 KB – 50 KB (UDID / Govt Standard)',
      mr: '20 KB – 50 KB (UDID / सरकारी मानक)',
      hi: '20 KB – 50 KB (UDID / सरकारी मानक)',
    },
  },
  {
    id: '10-20',
    minKB: 10,
    maxKB: 20,
    label: {
      en: '10 KB – 20 KB (Signature / Thumb)',
      mr: '10 KB – 20 KB (सही / अंगठा)',
      hi: '10 KB – 20 KB (हस्ताक्षर / अंगूठा)',
    },
  },
  {
    id: '50-100',
    minKB: 50,
    maxKB: 100,
    label: {
      en: '50 KB – 100 KB (High-Detail Form)',
      mr: '50 KB – 100 KB (उच्च स्पष्टता)',
      hi: '50 KB – 100 KB (उच्च स्पष्टता)',
    },
  },
];

export interface ResizePhotoResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  sizeKB: number;
  quality: number;
  inRange: boolean;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image'));
    img.src = src;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas export failed'));
      },
      'image/jpeg',
      quality
    );
  });
}

export async function resizePhotoToTarget(
  dataUrl: string,
  targetWidth: number,
  targetHeight: number,
  minKB: number,
  maxKB: number,
  cropAlign: 'top' | 'center' | 'bottom',
  cleanSignature = false
): Promise<ResizePhotoResult> {
  const img = await loadImage(dataUrl);
  const targetRatio = targetWidth / targetHeight;
  const sourceRatio = img.naturalWidth / img.naturalHeight;

  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (sourceRatio > targetRatio) {
    sw = img.naturalHeight * targetRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / targetRatio;
    if (cropAlign === 'top') {
      sy = 0;
    } else if (cropAlign === 'bottom') {
      sy = img.naturalHeight - sh;
    } else {
      sy = (img.naturalHeight - sh) / 2;
    }
  }

  let scale = 1.0;
  let bestBlob: Blob | null = null;
  let bestQuality = 0.85;
  let bestW = targetWidth;
  let bestH = targetHeight;

  const drawCanvas = (w: number, h: number) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    if (cleanSignature) {
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      // Compute adaptive white-paper threshold from average brightness
      let sum = 0;
      const totalPx = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      }
      const avg = sum / Math.max(1, totalPx);
      const whiteCut = Math.min(220, Math.max(135, avg * 0.88));
      const blackCut = Math.max(25, whiteCut - 85);
      const span = Math.max(1, whiteCut - blackCut);
      for (let i = 0; i < data.length; i += 4) {
        const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        let v: number;
        if (lum >= whiteCut) {
          v = 255;
        } else if (lum <= blackCut) {
          v = Math.round(lum * 0.35);
        } else {
          const t = (lum - blackCut) / span;
          v = Math.round(blackCut * 0.35 + (255 - blackCut * 0.35) * Math.pow(t, 1.35));
        }
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
      }
      ctx.putImageData(imageData, 0, 0);
    }
    return c;
  };

  // Search quality at target dimensions; scale up gently if tiny solid photos fall below minKB
  for (let attempt = 0; attempt < 4; attempt++) {
    const w = Math.max(120, Math.round(targetWidth * scale));
    const h = Math.max(80, Math.round(targetHeight * scale));
    const canvas = drawCanvas(w, h);

    let low = 0.08;
    let high = 0.98;
    let foundInPass: { blob: Blob; q: number } | null = null;
    let smallestBlob: { blob: Blob; q: number } | null = null;
    let largestBlob: { blob: Blob; q: number } | null = null;

    for (let i = 0; i < 12; i++) {
      const mid = (low + high) / 2;
      const blob = await canvasToBlob(canvas, mid);
      const kb = blob.size / 1024;

      if (!smallestBlob || blob.size < smallestBlob.blob.size) {
        smallestBlob = { blob, q: mid };
      }
      if (!largestBlob || blob.size > largestBlob.blob.size) {
        largestBlob = { blob, q: mid };
      }

      if (kb >= minKB && kb <= maxKB) {
        foundInPass = { blob, q: mid };
        // Aim comfortably inside the upper-middle sweet spot for sharper quality
        if (kb < (minKB + maxKB) * 0.55) {
          low = mid;
        } else {
          high = mid;
        }
      } else if (kb > maxKB) {
        high = mid;
      } else {
        low = mid;
      }
    }

    if (foundInPass) {
      bestBlob = foundInPass.blob;
      bestQuality = foundInPass.q;
      bestW = w;
      bestH = h;
      break;
    }

    if (largestBlob && largestBlob.blob.size / 1024 < minKB) {
      bestBlob = largestBlob.blob;
      bestQuality = largestBlob.q;
      bestW = w;
      bestH = h;
      scale *= 1.35;
    } else if (smallestBlob && smallestBlob.blob.size / 1024 > maxKB) {
      bestBlob = smallestBlob.blob;
      bestQuality = smallestBlob.q;
      bestW = w;
      bestH = h;
      scale *= 0.78;
    } else {
      break;
    }
  }

  const finalBlob = bestBlob!;
  const outUrl = URL.createObjectURL(finalBlob);
  const sizeKB = finalBlob.size / 1024;

  return {
    blob: finalBlob,
    dataUrl: outUrl,
    width: bestW,
    height: bestH,
    sizeKB,
    quality: Math.round(bestQuality * 100),
    inRange: sizeKB >= minKB && sizeKB <= maxKB,
  };
}

export interface PdfInspection {
  fileName: string;
  sizeBytes: number;
  sizeKB: number;
  estimatedPages: number;
  embeddedJpegCount: number;
  limits: {
    id: string;
    label: string;
    maxKB: number;
    passes: boolean;
  }[];
}

function bytesToLatin1(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    parts.push(String.fromCharCode(...slice));
  }
  return parts.join('');
}

export function inspectPdfBytes(fileName: string, bytes: Uint8Array): PdfInspection {
  const sizeKB = bytes.byteLength / 1024;
  const text = bytesToLatin1(bytes);
  // Count actual /Type /Page objects (exclude /Pages)
  const pageMatches = text.match(/\/Type\s*\/Page\b(?!s)/g);
  const estimatedPages = Math.max(1, pageMatches ? pageMatches.length : 1);
  const jpegMatches = text.match(/\/DCTDecode\b/g);
  const embeddedJpegCount = jpegMatches ? jpegMatches.length : 0;

  return {
    fileName,
    sizeBytes: bytes.byteLength,
    sizeKB,
    estimatedPages,
    embeddedJpegCount,
    limits: [
      { id: '100', label: '100 KB (UDID / Income Cert)', maxKB: 100, passes: sizeKB <= 100 },
      { id: '200', label: '200 KB (NSP / Scholarship)', maxKB: 200, passes: sizeKB <= 200 },
      { id: '500', label: '500 KB (Aaple Sarkar / State)', maxKB: 500, passes: sizeKB <= 500 },
      { id: '1000', label: '1 MB (Standard Govt Portal)', maxKB: 1024, passes: sizeKB <= 1024 },
    ],
  };
}

/**
 * Pure-JS PDF re-compressor for scanned PDFs containing embedded JPEG streams (/DCTDecode).
 * Extracts JPEG bytes safely, re-encodes them via Canvas at lower resolution/quality,
 * rebuilds the PDF structure with valid stream lengths and xref offsets.
 */
async function recompressJpegBytes(
  jpegBytes: Uint8Array,
  maxEdgePx: number,
  quality: number
): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  const blob = new Blob([jpegBytes as unknown as BlobPart], { type: 'image/jpeg' });
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const scale = Math.min(1, maxEdgePx / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(120, Math.round(img.naturalWidth * scale));
    const h = Math.max(120, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const outBlob = await canvasToBlob(canvas, quality);
    const buf = await outBlob.arrayBuffer();
    return { bytes: new Uint8Array(buf), width: w, height: h };
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function compressScannedPdf(
  sourceBytes: Uint8Array,
  targetKB: number
): Promise<{ bytes: Uint8Array; replacedCount: number; savedBytes: number } | null> {
  const text = bytesToLatin1(sourceBytes);
  // Find JPEG streams wrapped with `stream\r?\n ... \r?\nendstream`
  const objRegex = /(\d+)\s+(\d+)\s+obj\s*<<([\s\S]*?)>>\s*stream\r?\n/g;
  const candidates: {
    startHeader: number;
    dictStart: number;
    dictEnd: number;
    streamStart: number;
    streamEnd: number;
    dict: string;
  }[] = [];

  let match: RegExpExecArray | null;
  while ((match = objRegex.exec(text)) !== null) {
    const dict = match[3];
    if (!/\/DCTDecode\b/.test(dict) || /\/JPXDecode|\/FlateDecode/.test(dict)) continue;
    const streamStart = match.index + match[0].length;
    const endMarkerIdx = text.indexOf('endstream', streamStart);
    if (endMarkerIdx === -1) continue;
    let streamEnd = endMarkerIdx;
    if (sourceBytes[streamEnd - 1] === 0x0a) streamEnd--;
    if (sourceBytes[streamEnd - 1] === 0x0d) streamEnd--;
    // Verify JPEG SOI marker 0xFF 0xD8
    if (sourceBytes[streamStart] === 0xff && sourceBytes[streamStart + 1] === 0xd8) {
      candidates.push({
        startHeader: match.index,
        dictStart: match.index + match[0].indexOf('<<') + 2,
        dictEnd: match.index + match[0].indexOf('>>'),
        streamStart,
        streamEnd,
        dict,
      });
    }
  }

  if (candidates.length === 0) return null;

  const qualityLadder = targetKB <= 120 ? [0.42, 0.3] : targetKB <= 250 ? [0.55, 0.4] : [0.68, 0.5];
  const maxEdgeLadder = targetKB <= 120 ? [950, 760] : targetKB <= 250 ? [1200, 960] : [1400, 1150];

  // Fallback: extract and rebuild clean multi-page PDF with compressed JPEG pages (guarantees valid xref!)
  const extractedImages: { bytes: Uint8Array; width: number; height: number }[] = [];
  for (let pass = 0; pass < qualityLadder.length; pass++) {
    extractedImages.length = 0;
    for (const c of candidates) {
      const rawJpeg = sourceBytes.subarray(c.streamStart, c.streamEnd);
      const re = await recompressJpegBytes(rawJpeg, maxEdgeLadder[pass], qualityLadder[pass]);
      if (re) extractedImages.push(re);
    }
    if (extractedImages.length === 0) return null;
    const built = buildPdfFromJpegs(extractedImages);
    if (built.byteLength <= targetKB * 1024 || pass === qualityLadder.length - 1) {
      if (built.byteLength >= sourceBytes.byteLength) {
        return { bytes: sourceBytes, replacedCount: 0, savedBytes: 0 };
      }
      return {
        bytes: built,
        replacedCount: extractedImages.length,
        savedBytes: sourceBytes.byteLength - built.byteLength,
      };
    }
  }

  return null;
}

/**
 * Clean pure-JS PDF writer: packs 1 or more JPEG images onto A4 pages with exact xref offsets.
 */
export function buildPdfFromJpegs(
  images: { bytes: Uint8Array; width: number; height: number }[]
): Uint8Array {
  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // object 0 unused
  let cursor = 0;

  const pushStr = (s: string) => {
    const b = enc.encode(s);
    chunks.push(b);
    cursor += b.byteLength;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    cursor += b.byteLength;
  };

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  const n = images.length;
  // Obj 1: Catalog, Obj 2: Pages
  // For each page i (0..n-1):
  //   imageObj = 3 + i * 3
  //   contentObj = 4 + i * 3
  //   pageObj = 5 + i * 3
  const pageObjIds: number[] = [];
  for (let i = 0; i < n; i++) {
    pageObjIds.push(5 + i * 3);
  }

  offsets.push(cursor); // obj 1
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(cursor); // obj 2
  pushStr(`2 0 obj\n<< /Type /Pages /Count ${n} /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] >>\nendobj\n`);

  const pageW = 595.28; // A4 width pt
  const pageH = 841.89; // A4 height pt
  const margin = 18;

  for (let i = 0; i < n; i++) {
    const img = images[i];
    const imgId = 3 + i * 3;
    const contentId = 4 + i * 3;
    const pageId = 5 + i * 3;

    // Fit image inside A4 preserving aspect ratio
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;
    const ratio = img.width / img.height;
    let drawW = maxW;
    let drawH = drawW / ratio;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * ratio;
    }
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    offsets.push(cursor);
    pushStr(
      `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bytes.byteLength} >>\nstream\n`
    );
    pushBytes(img.bytes);
    pushStr('\nendstream\nendobj\n');

    const contentStream = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    offsets.push(cursor);
    pushStr(
      `${contentId} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
    );

    offsets.push(cursor);
    pushStr(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
  }

  const xrefOffset = cursor;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  const out = new Uint8Array(cursor);
  let pos = 0;
  for (const chunk of chunks) {
    out.set(chunk, pos);
    pos += chunk.byteLength;
  }
  return out;
}

export async function convertImagesToTargetPdf(
  files: File[],
  targetKB: number
): Promise<{ blob: Blob; sizeKB: number; pages: number }> {
  const maxPerPageKB = Math.max(25, (targetKB - 6) / Math.max(1, files.length));
  const dataUrls = await Promise.all(
    files.map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('File read failed'));
          reader.readAsDataURL(file);
        })
    )
  );

  const loadedImgs = await Promise.all(dataUrls.map((u) => loadImage(u)));

  // Iteratively adjust resolution + JPEG quality until PDF fits inside targetKB
  let maxEdge = 1240;
  let quality = 0.72;
  let finalBytes: Uint8Array = new Uint8Array();

  for (let attempt = 0; attempt < 5; attempt++) {
    const jpegs: { bytes: Uint8Array; width: number; height: number }[] = [];
    for (const img of loadedImgs) {
      const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(240, Math.round(img.naturalWidth * scale));
      const h = Math.max(240, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      const blob = await canvasToBlob(canvas, quality);
      jpegs.push({ bytes: new Uint8Array(await blob.arrayBuffer()), width: w, height: h });
    }
    finalBytes = buildPdfFromJpegs(jpegs);
    if (finalBytes.byteLength / 1024 <= targetKB) break;

    if (maxPerPageKB < 60) {
      maxEdge = Math.max(540, Math.round(maxEdge * 0.78));
      quality = Math.max(0.28, quality - 0.14);
    } else {
      maxEdge = Math.max(700, Math.round(maxEdge * 0.84));
      quality = Math.max(0.35, quality - 0.12);
    }
  }

  const blob = new Blob([finalBytes as unknown as BlobPart], { type: 'application/pdf' });
  return { blob, sizeKB: finalBytes.byteLength / 1024, pages: files.length };
}

export function formatKB(kb: number): string {
  if (kb >= 1024) return `${(kb / 1024).toFixed(2)} MB`;
  return `${kb.toFixed(1)} KB`;
}
