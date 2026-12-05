'use client';

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  Search,
  ChevronUp,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  Loader2,
  FileText,
  X,
  AlertCircle,
} from 'lucide-react';

interface PdfTextItem {
  str: string;
  transform: number[];
  width: number;
  height: number;
}

interface HighlightMatch {
  pageNumber: number;
  itemIndex: number;
  term: string;
}

export interface PdfViewerPanelProps {
  fileUrl?: string | null;
  fileName?: string;
  /** 1-based page number to scroll to (e.g. from clicking [Page X] in chat) */
  targetPage?: number | null;
  /** Key/counter to re-trigger scroll even if targetPage is the same */
  targetPageTrigger?: number;
}

export const PdfViewerPanel: React.FC<PdfViewerPanelProps> = ({
  fileUrl,
  fileName = 'Document.pdf',
  targetPage,
  targetPageTrigger = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const canvasRefs = useRef<Record<number, HTMLCanvasElement | null>>({});
  const pdfDocRef = useRef<any>(null);

  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1.0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(560);

  // Extracted text items per page (1-based)
  const [pageTexts, setPageTexts] = useState<Record<number, PdfTextItem[]>>({});
  // Page base viewports (at scale=1) for positioning highlights
  const [pageViewports, setPageViewports] = useState<Record<number, any>>({});

  // Manual search bar inside viewer
  const [manualQuery, setManualQuery] = useState<string>('');
  const [activeMatchIdx, setActiveMatchIdx] = useState<number>(0);

  // Measure container width for responsive PDF scaling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 100) {
        setContainerWidth(w - 32); // account for horizontal padding
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Use same-origin proxy for Cloudinary URLs so CORS / X-Frame-Options never block prod
  const resolvedPdfUrl = useMemo(() => {
    if (!fileUrl) return null;
    if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) {
      return `/pdf-proxy?url=${encodeURIComponent(fileUrl)}`;
    }
    return fileUrl;
  }, [fileUrl]);

  // Load PDF document via pdfjs-dist
  useEffect(() => {
    if (!resolvedPdfUrl) {
      setIsLoading(false);
      setLoadError('No document file URL available.');
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setLoadError(null);
    setNumPages(0);
    setPageTexts({});
    setPageViewports({});

    const loadPdf = async () => {
      try {
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

        const loadingTask = pdfjsLib.getDocument({
          url: resolvedPdfUrl,
          withCredentials: false,
        });

        const pdf = await loadingTask.promise;
        if (cancelled) return;

        pdfDocRef.current = pdf;
        setNumPages(pdf.numPages);
        setCurrentPage(1);

        // Extract text content for all pages so chat highlighting is instant
        const textsMap: Record<number, PdfTextItem[]> = {};
        for (let p = 1; p <= pdf.numPages; p++) {
          if (cancelled) return;
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          textsMap[p] = (content.items as any[])
            .filter((item) => typeof item.str === 'string' && item.str.trim().length > 0)
            .map((item) => ({
              str: item.str,
              transform: item.transform,
              width: item.width,
              height: item.height || Math.abs(item.transform?.[3] || 12),
            }));
        }

        if (!cancelled) {
          setPageTexts(textsMap);
          setIsLoading(false);
        }
      } catch (err: any) {
        console.error('PDF.js load error:', err);
        if (!cancelled) {
          setLoadError(err?.message || 'Unable to render PDF inline.');
          setIsLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
    };
  }, [resolvedPdfUrl]);

  // Render pages onto canvases whenever pdf, containerWidth, or zoom changes
  useEffect(() => {
    const pdf = pdfDocRef.current;
    if (!pdf || numPages === 0 || isLoading) return;

    let cancelled = false;

    const renderPages = async () => {
      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const newViewports: Record<number, any> = {};

      for (let p = 1; p <= numPages; p++) {
        if (cancelled) return;
        const canvas = canvasRefs.current[p];
        if (!canvas) continue;

        const page = await pdf.getPage(p);
        const unscaledViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.max(0.4, (containerWidth / unscaledViewport.width) * zoom);
        const viewport = page.getViewport({ scale: fitScale });
        newViewports[p] = { viewport, scale: fitScale, unscaledViewport };

        const context = canvas.getContext('2d');
        if (!context) continue;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        await page.render({ canvasContext: context, viewport }).promise;
      }

      if (!cancelled) {
        setPageViewports(newViewports);
      }
    };

    renderPages();

    return () => {
      cancelled = true;
    };
  }, [numPages, containerWidth, zoom, isLoading]);

  // Determine effective terms to highlight (manual search only)
  const effectiveTerms = useMemo(() => {
    const trimmed = manualQuery.trim();
    if (trimmed.length >= 2) return [trimmed];
    return [];
  }, [manualQuery]);

  // Compute all matches across pages
  const matches = useMemo<HighlightMatch[]>(() => {
    if (effectiveTerms.length === 0 || numPages === 0) return [];

    const normalizedTerms = effectiveTerms.map((t) => t.toLowerCase().trim());
    const found: HighlightMatch[] = [];

    for (let p = 1; p <= numPages; p++) {
      const items = pageTexts[p] || [];
      items.forEach((item, idx) => {
        const lowerStr = item.str.toLowerCase();
        for (const term of normalizedTerms) {
          if (lowerStr.includes(term)) {
            found.push({ pageNumber: p, itemIndex: idx, term });
            break;
          }
        }
      });
    }

    return found;
  }, [effectiveTerms, numPages, pageTexts]);

  // Jump to page helper
  const scrollToPage = useCallback((pageNum: number) => {
    const clamped = Math.max(1, Math.min(numPages || 1, pageNum));
    const el = pageRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentPage(clamped);
    }
  }, [numPages]);

  // Jump to targetPage when requested (e.g. clicking [Page X] in chat)
  useEffect(() => {
    if (targetPage && targetPage > 0 && numPages > 0 && !isLoading) {
      scrollToPage(targetPage);
    }
  }, [targetPage, targetPageTrigger, numPages, isLoading, scrollToPage]);

  // When matches change, jump to the first match (preferring targetPage if set)
  useEffect(() => {
    if (matches.length === 0) {
      setActiveMatchIdx(0);
      return;
    }

    let initialIdx = 0;
    if (targetPage) {
      const onTargetIdx = matches.findIndex((m) => m.pageNumber === targetPage);
      if (onTargetIdx >= 0) initialIdx = onTargetIdx;
    }
    setActiveMatchIdx(initialIdx);

    const matchPage = matches[initialIdx].pageNumber;
    if (!targetPage || matchPage !== targetPage) {
      scrollToPage(matchPage);
    }
  }, [matches, targetPage, scrollToPage]);

  // Track current visible page on scroll
  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container || numPages === 0) return;

    const containerTop = container.getBoundingClientRect().top;
    let closestPage = 1;
    let minDistance = Infinity;

    for (let p = 1; p <= numPages; p++) {
      const el = pageRefs.current[p];
      if (!el) continue;
      const dist = Math.abs(el.getBoundingClientRect().top - containerTop - 20);
      if (dist < minDistance) {
        minDistance = dist;
        closestPage = p;
      }
    }
    setCurrentPage(closestPage);
  }, [numPages]);

  const goToMatch = (direction: 'prev' | 'next') => {
    if (matches.length === 0) return;
    const nextIdx =
      direction === 'next'
        ? (activeMatchIdx + 1) % matches.length
        : (activeMatchIdx - 1 + matches.length) % matches.length;
    setActiveMatchIdx(nextIdx);
    scrollToPage(matches[nextIdx].pageNumber);
  };

  // Compute bounding box for a PDF text item in rendered CSS pixels
  const getItemBox = (pageNum: number, item: PdfTextItem) => {
    const vpInfo = pageViewports[pageNum];
    if (!vpInfo) return null;
    const { viewport, scale } = vpInfo;

    const tx = item.transform;
    // Transform PDF coordinates (bottom-left origin) into viewport CSS coordinates (top-left origin)
    const [vx, vy] = viewport.convertToViewportPoint(tx[4], tx[5]);
    const fontHeight = Math.hypot(tx[2], tx[3]) * scale || 12 * scale;
    const boxWidth = Math.max(12, item.width * scale);
    const boxHeight = Math.max(10, fontHeight * 1.15);

    return {
      left: vx,
      top: vy - fontHeight * 0.9,
      width: boxWidth,
      height: boxHeight,
    };
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c] border-l border-[#1f1f23] select-none">
      {/* Single Compact Top Toolbar (File + Page + Search + Zoom + Open) */}
      <div className="px-3 py-2 border-b border-[#1f1f23] bg-[#0d0d0f] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 shrink">
          <FileText className="h-3.5 w-3.5 text-blue-400 shrink-0" />
          <span className="text-xs font-medium text-white truncate max-w-[130px] xl:max-w-[170px]" title={fileName}>
            {fileName}
          </span>
          {numPages > 0 && (
            <span className="text-[11px] text-gray-400 bg-[#16161b] px-1.5 py-0.5 rounded border border-[#24242b] shrink-0">
              {currentPage}/{numPages}
            </span>
          )}
        </div>

        {/* Inline Compact Find Input */}
        <div className="flex items-center gap-1.5 flex-1 max-w-[200px]">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-500" />
            <input
              type="text"
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              placeholder="Find..."
              className="w-full pl-6 pr-5 py-1 text-[11px] bg-[#16161c] border border-[#26262f] rounded text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500"
            />
            {manualQuery && (
              <button
                type="button"
                onClick={() => setManualQuery('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                title="Clear search"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
          {effectiveTerms.length > 0 && (
            <div className="flex items-center gap-0.5 shrink-0">
              <span className="text-[10px] text-amber-300 px-1">
                {matches.length > 0 ? `${activeMatchIdx + 1}/${matches.length}` : '0'}
              </span>
              <button
                type="button"
                onClick={() => goToMatch('prev')}
                disabled={matches.length === 0}
                className="p-0.5 rounded bg-[#16161c] border border-[#26262f] text-gray-300 hover:text-white disabled:opacity-40"
              >
                <ChevronUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => goToMatch('next')}
                disabled={matches.length === 0}
                className="p-0.5 rounded bg-[#16161c] border border-[#26262f] text-gray-300 hover:text-white disabled:opacity-40"
              >
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {/* Zoom + Open Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
            className="p-1 rounded bg-[#131316] hover:bg-[#1f1f25] border border-[#24242b] text-gray-300 hover:text-white transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="h-3 w-3" />
          </button>
          <span className="text-[10px] text-gray-400 w-8 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
            className="p-1 rounded bg-[#131316] hover:bg-[#1f1f25] border border-[#24242b] text-gray-300 hover:text-white transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="h-3 w-3" />
          </button>

          {fileUrl && (
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded bg-[#131316] hover:bg-[#1f1f25] border border-[#24242b] text-gray-300 hover:text-white transition-colors ml-0.5"
              title="Open PDF in new tab"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* PDF Pages Scroll Area */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#09090b]"
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full py-20 text-gray-400 gap-3">
            <Loader2 className="h-7 w-7 animate-spin text-blue-500" />
            <p className="text-xs">Loading document preview...</p>
          </div>
        ) : loadError ? (
          resolvedPdfUrl ? (
            <div className="flex flex-col h-full gap-2">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
                  Using embedded viewer
                </span>
                <a
                  href={fileUrl || resolvedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline shrink-0 ml-2"
                >
                  Open PDF
                </a>
              </div>
              <iframe
                src={resolvedPdfUrl}
                title={fileName}
                className="w-full flex-1 min-h-[500px] rounded-lg border border-[#1f1f23] bg-white"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-20 text-gray-400 gap-2">
              <AlertCircle className="h-7 w-7 text-gray-500" />
              <p className="text-xs">{loadError}</p>
            </div>
          )
        ) : (
          Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => {
            const pageMatches = matches.filter((m) => m.pageNumber === pageNum);
            const items = pageTexts[pageNum] || [];

            return (
              <div
                key={pageNum}
                ref={(el) => {
                  pageRefs.current[pageNum] = el;
                }}
                className="relative mx-auto w-fit rounded-lg overflow-hidden shadow-xl border border-[#22222a] bg-white"
              >
                <canvas
                  ref={(el) => {
                    canvasRefs.current[pageNum] = el;
                  }}
                  className="block"
                />

                {/* Highlight Overlays */}
                <div className="absolute inset-0 pointer-events-none">
                  {pageMatches.map((m, idx) => {
                    const item = items[m.itemIndex];
                    if (!item) return null;
                    const box = getItemBox(pageNum, item);
                    if (!box) return null;

                    const globalMatchIndex = matches.findIndex(
                      (gm) => gm.pageNumber === m.pageNumber && gm.itemIndex === m.itemIndex
                    );
                    const isFocused = globalMatchIndex === activeMatchIdx;

                    return (
                      <div
                        key={`${pageNum}-${m.itemIndex}-${idx}`}
                        style={{
                          left: `${box.left}px`,
                          top: `${box.top}px`,
                          width: `${box.width}px`,
                          height: `${box.height}px`,
                        }}
                        className={`absolute rounded-sm transition-all duration-200 ${
                          isFocused
                            ? 'bg-sky-400/45 border-2 border-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.65)]'
                            : 'bg-yellow-400/35 border border-yellow-300/70'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Page Number Pill */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-medium text-gray-200 pointer-events-none">
                  Page {pageNum}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
