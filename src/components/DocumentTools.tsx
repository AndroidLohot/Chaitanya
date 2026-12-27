import { useEffect, useRef, useState } from 'react';
import {
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  Square,
  FileImage,
  FileText,
} from 'lucide-react';
import type { Lang, UIStrings } from '../data/content';
import {
  PHOTO_PRESETS,
  PHOTO_TARGET_RANGES,
  resizePhotoToTarget,
  inspectPdfBytes,
  compressScannedPdf,
  convertImagesToTargetPdf,
  formatKB,
  type PdfInspection,
  type ResizePhotoResult,
} from '../utils/docTools';

interface DocumentToolsProps {
  lang: Lang;
  t: UIStrings;
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
}

export function DocumentTools({ lang, t, speakingId, onToggleSpeak }: DocumentToolsProps) {
  const [activeTool, setActiveTool] = useState<'photo' | 'pdf'>('photo');
  // --- Photo Resizer State ---
  const [presetId, setPresetId] = useState(PHOTO_PRESETS[0].id);
  const [rangeId, setRangeId] = useState(PHOTO_TARGET_RANGES[0].id);
  const [cropAlign, setCropAlign] = useState<'top' | 'center' | 'bottom'>('top');
  const [cleanSignature, setCleanSignature] = useState(false);
  const [origPhotoUrl, setOrigPhotoUrl] = useState<string | null>(null);
  const [origPhotoName, setOrigPhotoName] = useState<string>('');
  const [origPhotoSizeKB, setOrigPhotoSizeKB] = useState<number>(0);
  const [resized, setResized] = useState<ResizePhotoResult | null>(null);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const prevResizedUrl = useRef<string | null>(null);

  // --- PDF Checker & Compressor State ---
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfInfo, setPdfInfo] = useState<PdfInspection | null>(null);
  const [pdfTargetKB, setPdfTargetKB] = useState<number>(200);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [compressedPdf, setCompressedPdf] = useState<{
    url: string;
    fileName: string;
    sizeKB: number;
    savedKB: number;
  } | null>(null);
  const [pdfNoJpeg, setPdfNoJpeg] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const prevPdfUrl = useRef<string | null>(null);

  // Re-run photo resize whenever preset / range / crop changes
  useEffect(() => {
    if (!origPhotoUrl) return;
    let active = true;
    const preset = PHOTO_PRESETS.find((p) => p.id === presetId) ?? PHOTO_PRESETS[0];
    const range = PHOTO_TARGET_RANGES.find((r) => r.id === rangeId) ?? PHOTO_TARGET_RANGES[0];

    setPhotoBusy(true);
    setPhotoError(null);
    resizePhotoToTarget(
      origPhotoUrl,
      preset.width,
      preset.height,
      range.minKB,
      range.maxKB,
      cropAlign,
      cleanSignature
    )
      .then((res) => {
        if (!active) {
          URL.revokeObjectURL(res.dataUrl);
          return;
        }
        if (prevResizedUrl.current) URL.revokeObjectURL(prevResizedUrl.current);
        prevResizedUrl.current = res.dataUrl;
        setResized(res);
      })
      .catch(() => {
        if (active) setPhotoError('Could not process this image file. Please try a JPG or PNG.');
      })
      .finally(() => {
        if (active) setPhotoBusy(false);
      });

    return () => {
      active = false;
    };
  }, [origPhotoUrl, presetId, rangeId, cropAlign, cleanSignature]);

  useEffect(() => {
    return () => {
      if (prevResizedUrl.current) URL.revokeObjectURL(prevResizedUrl.current);
      if (prevPdfUrl.current) URL.revokeObjectURL(prevPdfUrl.current);
    };
  }, []);

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file) return;
    setPhotoError(null);
    setOrigPhotoName(file.name.replace(/\.[^.]+$/, ''));
    setOrigPhotoSizeKB(file.size / 1024);
    const reader = new FileReader();
    reader.onload = () => {
      setOrigPhotoUrl(String(reader.result));
    };
    reader.onerror = () => setPhotoError('Could not read the selected image.');
    reader.readAsDataURL(file);
  };

  const handlePdfUpload = async (file: File | undefined) => {
    if (!file) return;
    setPdfError(null);
    setPdfNoJpeg(false);
    setCompressedPdf(null);
    try {
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      setPdfBytes(bytes);
      setPdfInfo(inspectPdfBytes(file.name, bytes));
    } catch {
      setPdfError('Could not read the PDF file.');
    }
  };

  const handleCompressPdf = async () => {
    if (!pdfBytes || !pdfInfo) return;
    setPdfBusy(true);
    setPdfError(null);
    setPdfNoJpeg(false);
    try {
      const result = await compressScannedPdf(pdfBytes, pdfTargetKB);
      if (!result || result.replacedCount === 0) {
        setPdfNoJpeg(true);
        return;
      }
      const blob = new Blob([result.bytes as unknown as BlobPart], { type: 'application/pdf' });
      if (prevPdfUrl.current) URL.revokeObjectURL(prevPdfUrl.current);
      const url = URL.createObjectURL(blob);
      prevPdfUrl.current = url;
      setCompressedPdf({
        url,
        fileName: pdfInfo.fileName.replace(/\.pdf$/i, '') + '-compressed.pdf',
        sizeKB: result.bytes.byteLength / 1024,
        savedKB: result.savedBytes / 1024,
      });
    } catch {
      setPdfNoJpeg(true);
    } finally {
      setPdfBusy(false);
    }
  };

  const handleImagesToPdf = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList).slice(0, 5);
    setPdfBusy(true);
    setPdfError(null);
    setPdfNoJpeg(false);
    try {
      const result = await convertImagesToTargetPdf(files, pdfTargetKB);
      if (prevPdfUrl.current) URL.revokeObjectURL(prevPdfUrl.current);
      const url = URL.createObjectURL(result.blob);
      prevPdfUrl.current = url;
      const syntheticBytes = new Uint8Array(await result.blob.arrayBuffer());
      setPdfInfo(inspectPdfBytes('document-combined.pdf', syntheticBytes));
      setPdfBytes(syntheticBytes);
      setCompressedPdf({
        url,
        fileName: 'chaitanya-document.pdf',
        sizeKB: result.sizeKB,
        savedKB: Math.max(
          0,
          files.reduce((sum, f) => sum + f.size, 0) / 1024 - result.sizeKB
        ),
      });
    } catch {
      setPdfError('Could not create PDF from the selected photos.');
    } finally {
      setPdfBusy(false);
    }
  };

  const toolsSpeakId = 'tools-section';
  const isSpeaking = speakingId === toolsSpeakId;

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="py-8 sm:py-10"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="max-w-xl">
            <h2 id="tools-heading" className="text-3xl font-bold tracking-tight mb-2">
              {t.toolsTitle}
            </h2>
            <p className="text-base sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
              {t.toolsDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onToggleSpeak(
                toolsSpeakId,
                `${t.toolsTitle}. ${t.toolsDesc} ${
                  activeTool === 'photo'
                    ? `${t.photoToolTitle}. ${t.photoToolDesc}`
                    : `${t.pdfToolTitle}. ${t.pdfToolDesc}`
                }`
              )
            }
            className="hc-border min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              backgroundColor: isSpeaking ? 'var(--accent)' : 'var(--surface)',
              color: isSpeaking ? 'var(--accent-ink)' : 'var(--ink)',
              borderColor: isSpeaking ? 'var(--accent)' : 'var(--border)',
            }}
          >
            {isSpeaking ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSpeaking ? t.stopAloud : t.readAloud}</span>
          </button>
        </div>

        {/* Clean 2-tab switcher so users see ONE simple tool at a time */}
        <div
          role="tablist"
          aria-label={t.toolsTitle}
          className="hc-border grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl border mb-6"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTool === 'photo'}
            onClick={() => setActiveTool('photo')}
            className="min-h-[50px] px-4 py-2.5 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            style={{
              backgroundColor: activeTool === 'photo' ? 'var(--surface)' : 'transparent',
              color: activeTool === 'photo' ? 'var(--ink)' : 'var(--ink-muted)',
              boxShadow: activeTool === 'photo' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <FileImage className="w-5 h-5 shrink-0" style={{ color: activeTool === 'photo' ? 'var(--accent)' : 'currentColor' }} />
            <span className="truncate">{t.photoToolTitle}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTool === 'pdf'}
            onClick={() => setActiveTool('pdf')}
            className="min-h-[50px] px-4 py-2.5 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            style={{
              backgroundColor: activeTool === 'pdf' ? 'var(--surface)' : 'transparent',
              color: activeTool === 'pdf' ? 'var(--ink)' : 'var(--ink-muted)',
              boxShadow: activeTool === 'pdf' ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            <FileText className="w-5 h-5 shrink-0" style={{ color: activeTool === 'pdf' ? 'var(--accent)' : 'currentColor' }} />
            <span className="truncate">{t.pdfToolTitle}</span>
          </button>
        </div>

        <div>
          {/* TOOL 1: 20 KB – 50 KB Photo Resizer */}
          <div
            className={`hc-border rounded-2xl border p-6 sm:p-8 ${activeTool === 'photo' ? 'block' : 'hidden'}`}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2.5">
                <FileImage className="w-6 h-6 shrink-0" style={{ color: 'var(--accent)' }} />
                <h3 className="text-2xl font-bold leading-snug">{t.photoToolTitle}</h3>
              </div>
            </div>
            <p className="text-base mb-5" style={{ color: 'var(--ink-muted)' }}>
              {t.photoToolDesc}
            </p>

            {/* Upload Button */}
            <label
              className="w-full min-h-[54px] px-5 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer mb-5"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Upload className="w-5 h-5 shrink-0" />
              <span>{t.photoUploadBtn}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
              />
            </label>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="photo-preset"
                  className="block text-sm font-semibold mb-1.5"
                >
                  {t.photoPresetLabel}
                </label>
                <select
                  id="photo-preset"
                  value={presetId}
                  onChange={(e) => setPresetId(e.target.value)}
                  className="hc-border w-full min-h-[46px] px-3 py-2 rounded-lg border text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--canvas)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {PHOTO_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="photo-target"
                  className="block text-sm font-semibold mb-1.5"
                >
                  {t.photoTargetLabel}
                </label>
                <select
                  id="photo-target"
                  value={rangeId}
                  onChange={(e) => setRangeId(e.target.value)}
                  className="hc-border w-full min-h-[46px] px-3 py-2 rounded-lg border text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--canvas)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {PHOTO_TARGET_RANGES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Crop Alignment segmented toggle */}
            <div className="mb-5">
              <span className="block text-sm font-semibold mb-1.5">{t.photoCropLabel}</span>
              <div
                className="inline-flex flex-wrap gap-1 p-1 rounded-lg"
                style={{ backgroundColor: 'var(--surface-subtle)' }}
              >
                {([
                  { id: 'top', label: t.cropTop },
                  { id: 'center', label: t.cropCenter },
                  { id: 'bottom', label: t.cropBottom },
                ] as const).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCropAlign(opt.id)}
                    aria-pressed={cropAlign === opt.id}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: cropAlign === opt.id ? 'var(--surface)' : 'transparent',
                      color: cropAlign === opt.id ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Signature / Thumb Background Cleaner */}
            <label
              htmlFor="clean-signature-toggle"
              className="hc-border flex items-start gap-3 p-3.5 rounded-xl border mb-5 cursor-pointer"
              style={{
                backgroundColor: cleanSignature ? 'var(--accent-soft)' : 'var(--canvas)',
                borderColor: cleanSignature ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <input
                id="clean-signature-toggle"
                type="checkbox"
                checked={cleanSignature}
                onChange={(e) => setCleanSignature(e.target.checked)}
                className="w-5 h-5 mt-0.5 shrink-0 cursor-pointer accent-emerald-700"
              />
              <span className="text-sm leading-snug">
                <strong className="block font-semibold" style={{ color: cleanSignature ? 'var(--accent-soft-ink)' : 'var(--ink)' }}>
                  {t.cleanSignatureLabel}
                </strong>
                <span className="block mt-0.5" style={{ color: cleanSignature ? 'var(--accent-soft-ink)' : 'var(--ink-muted)' }}>
                  {t.cleanSignatureHint}
                </span>
              </span>
            </label>

            {photoError && (
              <p
                className="rounded-lg border px-4 py-3 text-sm font-medium mb-4"
                style={{
                  backgroundColor: 'var(--danger-bg)',
                  color: 'var(--danger-ink)',
                  borderColor: 'var(--danger-border)',
                }}
              >
                {photoError}
              </p>
            )}

            {/* Preview Output */}
            {origPhotoUrl && (
              <div
                className="pt-5 border-t"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-semibold mb-2">
                      {t.originalLabel}
                      <span className="ml-2 font-normal tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        {formatKB(origPhotoSizeKB)}
                      </span>
                    </p>
                    <div
                      className="rounded-lg overflow-hidden border aspect-[4/5] flex items-center justify-center"
                      style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
                    >
                      <img
                        src={origPhotoUrl}
                        alt="Original uploaded photo preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">
                      {t.resizedLabel}
                      {resized && (
                        <span className="ml-2 font-normal tabular-nums" style={{ color: 'var(--accent)' }}>
                          {formatKB(resized.sizeKB)}
                        </span>
                      )}
                    </p>
                    <div
                      className="rounded-lg overflow-hidden border aspect-[4/5] flex items-center justify-center"
                      style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
                    >
                      {photoBusy ? (
                        <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>…</span>
                      ) : resized ? (
                        <img
                          src={resized.dataUrl}
                          alt="Resized passport photo ready for government form upload"
                          className="w-full h-full object-contain"
                        />
                      ) : null}
                    </div>
                  </div>
                </div>

                {resized && (
                  <>
                    <div
                      className="rounded-lg px-4 py-3 mb-4 flex items-start gap-2.5 text-sm font-semibold"
                      style={{
                        backgroundColor: resized.inRange ? 'var(--accent-soft)' : 'var(--danger-bg)',
                        color: resized.inRange ? 'var(--accent-soft-ink)' : 'var(--danger-ink)',
                      }}
                    >
                      {resized.inRange ? (
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p>{resized.inRange ? t.photoReadyMsg : t.photoWarnMsg}</p>
                        <p className="font-normal tabular-nums mt-0.5">
                          {formatKB(resized.sizeKB)} · {resized.width} × {resized.height} px · JPG ({resized.quality}%)
                        </p>
                      </div>
                    </div>

                    <a
                      href={resized.dataUrl}
                      download={`${origPhotoName || 'passport'}-${Math.round(resized.sizeKB)}kb.jpg`}
                      className="w-full min-h-[50px] px-5 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center gap-2"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <Download className="w-5 h-5 shrink-0" />
                      <span>{t.downloadPhotoBtn}</span>
                    </a>
                  </>
                )}
              </div>
            )}
          </div>

          {/* TOOL 2: PDF Size Checker & Offline Compressor */}
          <div
            className={`hc-border rounded-2xl border p-6 sm:p-8 ${activeTool === 'pdf' ? 'block' : 'hidden'}`}
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center gap-2.5 mb-2">
              <FileText className="w-6 h-6 shrink-0" style={{ color: 'var(--accent)' }} />
              <h3 className="text-2xl font-bold leading-snug">{t.pdfToolTitle}</h3>
            </div>
            <p className="text-base mb-5" style={{ color: 'var(--ink-muted)' }}>
              {t.pdfToolDesc}
            </p>

            {/* Target PDF limit dropdown */}
            <div className="mb-4">
              <label htmlFor="pdf-target-kb" className="block text-sm font-semibold mb-1.5">
                {t.pdfTargetSizeLabel}
              </label>
              <select
                id="pdf-target-kb"
                value={pdfTargetKB}
                onChange={(e) => setPdfTargetKB(Number(e.target.value))}
                className="hc-border w-full min-h-[46px] px-3 py-2 rounded-lg border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <option value={100}>100 KB (UDID / Certificate)</option>
                <option value={200}>200 KB (Scholarship / NSP)</option>
                <option value={500}>500 KB (State Portals / Aaple Sarkar)</option>
                <option value={1024}>1 MB (Standard Portal Limit)</option>
              </select>
            </div>

            {/* PDF Upload Button */}
            <label
              className="w-full min-h-[54px] px-5 py-3 rounded-lg text-base font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer mb-5"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Upload className="w-5 h-5 shrink-0" />
              <span>{t.pdfUploadBtn}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                onChange={(e) => handlePdfUpload(e.target.files?.[0])}
              />
            </label>

            {pdfError && (
              <p
                className="rounded-lg border px-4 py-3 text-sm font-medium mb-4"
                style={{
                  backgroundColor: 'var(--danger-bg)',
                  color: 'var(--danger-ink)',
                  borderColor: 'var(--danger-border)',
                }}
              >
                {pdfError}
              </p>
            )}

            {/* PDF Analysis Result */}
            {pdfInfo && (
              <div
                className="pb-5 mb-5 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <p className="text-base font-bold truncate max-w-full">{pdfInfo.fileName}</p>
                  <p className="text-sm font-semibold tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                    {formatKB(pdfInfo.sizeKB)} · {t.pdfPagesLabel}: {pdfInfo.estimatedPages}
                  </p>
                </div>

                <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--ink-muted)' }}>
                  {t.pdfLimitHeading}
                </h4>

                <ul className="space-y-2 mb-4">
                  {pdfInfo.limits.map((lim) => (
                    <li
                      key={lim.id}
                      className="flex items-center justify-between gap-3 py-2 border-b text-sm"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <span>{lim.label}</span>
                      <span
                        className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap shrink-0"
                        style={{ color: lim.passes ? 'var(--accent)' : 'var(--danger-ink)' }}
                      >
                        {lim.passes ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                        )}
                        <span>{lim.passes ? t.pdfPass : t.pdfTooLarge}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  disabled={pdfBusy}
                  onClick={handleCompressPdf}
                  className="hc-border w-full min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-bold cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    color: 'var(--ink)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {pdfBusy ? t.pdfCompressing : t.pdfCompressBtn}
                </button>

                {pdfNoJpeg && (
                  <p
                    className="mt-3 text-sm leading-relaxed rounded-lg p-3.5"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink)',
                    }}
                  >
                    {t.pdfNoJpegNote}
                  </p>
                )}
              </div>
            )}

            {/* Compressed / Created PDF Download */}
            {compressedPdf && (
              <div
                className="rounded-lg p-4 mb-5"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-soft-ink)',
                }}
              >
                <p className="text-sm font-bold mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="tabular-nums">
                    {compressedPdf.fileName} — {formatKB(compressedPdf.sizeKB)}
                    {compressedPdf.savedKB > 1 ? ` (−${formatKB(compressedPdf.savedKB)})` : ''}
                  </span>
                </p>
                <a
                  href={compressedPdf.url}
                  download={compressedPdf.fileName}
                  className="mt-2.5 w-full min-h-[48px] px-4 py-2.5 rounded-lg text-sm font-bold inline-flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t.pdfDownloadBtn}</span>
                </a>
              </div>
            )}

            {/* Photos -> Single Compact PDF Converter */}
            <div
              className="pt-4 border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              <h4 className="text-base font-bold mb-1">{t.pdfImgConvertTitle}</h4>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
                {t.pdfImgConvertDesc}
              </p>
              <label
                className="hc-border w-full min-h-[48px] px-4 py-2.5 rounded-lg border text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: 'var(--canvas)',
                  color: 'var(--ink)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <Upload className="w-4 h-4 shrink-0" />
                <span>{t.pdfImgUploadBtn}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={(e) => handleImagesToPdf(e.target.files)}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
