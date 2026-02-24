"use client";

import React, { useState, useRef, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import HTMLFlipBook from "react-pageflip";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Loader2, Maximize } from "lucide-react";

// Configure pdf.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// Create a forwarded ref component for pages required by HTMLFlipBook
const PageWrapper = React.forwardRef<HTMLDivElement, { pageNumber: number; width: number }>(
    ({ pageNumber, width }, ref) => {
        return (
            <div
                ref={ref}
                className="bg-white flex justify-center items-center overflow-hidden h-full shadow-sm border-r border-sage-200/50"
            >
                <Page
                    pageNumber={pageNumber}
                    width={width} // Forces react-pdf to render the canvas at exactly the flipbook page width, maintaining crispness
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    loading={<div className="h-full w-full flex items-center justify-center text-sage-300">...</div>}
                    className="flex justify-center items-center"
                />
            </div>
        );
    }
);
PageWrapper.displayName = "PageWrapper";

export default function PdfFlipbook({ fileUrl }: { fileUrl: string }) {
    const [numPages, setNumPages] = useState<number>(0);
    const [pdfAspectRatio, setPdfAspectRatio] = useState<number | null>(null);
    const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });
    const [zoom, setZoom] = useState(1);

    const bookRef = useRef<any>(null);

    useEffect(() => {
        // Initial size
        setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });

        // Handle resize
        const handleResize = () => {
            setWindowDimensions({ width: window.innerWidth, height: window.innerHeight });
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    function onDocumentLoadSuccess(pdf: any) {
        setNumPages(pdf.numPages);
        // Get the first page to securely calculate the PDF's intrinsic aspect ratio
        pdf.getPage(1).then((page: any) => {
            const viewport = page.getViewport({ scale: 1 });
            setPdfAspectRatio(viewport.width / viewport.height);
        });
    }

    const zoomIn = () => setZoom((z) => Math.min(z + 0.4, 3));
    const zoomOut = () => setZoom((z) => Math.max(z - 0.4, 0.5));
    const resetZoom = () => setZoom(1);

    const nextPage = () => {
        if (bookRef.current) bookRef.current.pageFlip().flipNext();
    };

    const prevPage = () => {
        if (bookRef.current) bookRef.current.pageFlip().flipPrev();
    };

    // Dimensions Calculation
    const isMobile = windowDimensions.width < 768;

    let baseBookWidth = 0;
    let baseBookHeight = 0;

    if (pdfAspectRatio && windowDimensions.width > 0) {
        // Determine available safe space for the flipbook container
        const horizontalPadding = isMobile ? 32 : 80; // Side margins
        const verticalPadding = isMobile ? 220 : 250; // Headers, Controls, footers

        const availableWidth = windowDimensions.width - horizontalPadding;
        const availableHeight = windowDimensions.height - verticalPadding;

        // A flipbook shows 2 pages side-by-side on desktop, 1 on mobile
        const availableWidthForOnePage = isMobile ? availableWidth : availableWidth / 2;

        // Start by fitting max width possible
        baseBookWidth = availableWidthForOnePage;
        baseBookHeight = baseBookWidth / pdfAspectRatio;

        // If height exceeds available viewport space, constrain by height instead
        if (baseBookHeight > availableHeight) {
            baseBookHeight = availableHeight;
            baseBookWidth = baseBookHeight * pdfAspectRatio;
        }

        // Safety boundaries to prevent crash on wildly squished viewports
        baseBookWidth = Math.max(baseBookWidth, 150);
        baseBookHeight = Math.max(baseBookHeight, 200);
    }

    const flipbookContainerWidth = isMobile ? baseBookWidth : baseBookWidth * 2;

    // Calculate the scaled layout space to trigger correct scrollbars without cutting the zoomed book
    const scaledLayoutWidth = flipbookContainerWidth * zoom;
    const scaledLayoutHeight = baseBookHeight * zoom;

    return (
        <div className="flex flex-col items-center w-full bg-warm-white pb-10">

            {/* Zoom / Read Controls - Floating Bottom Bar */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 md:gap-2 bg-white/80 backdrop-blur-md p-1.5 md:p-2 rounded-full shadow-organic border border-sage-200/50 transition-all hover:bg-white/95">
                <Button variant="outline" size="icon" onClick={prevPage} className="rounded-full border-transparent bg-transparent text-forest-600 hover:text-sage-600 hover:bg-sage-50" title="Trang trước">
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <span className="text-forest-600 font-medium text-xs md:text-sm px-1 md:px-2 w-12 md:w-16 text-center select-none">{Math.round(zoom * 100)}%</span>
                <Button variant="outline" size="icon" onClick={nextPage} className="rounded-full border-transparent bg-transparent text-forest-600 hover:text-sage-600 hover:bg-sage-50" title="Trang sau">
                    <ChevronRight className="h-5 w-5" />
                </Button>
                <div className="w-px h-5 md:h-6 bg-sage-300/50 mx-0.5 md:mx-1"></div>
                <Button variant="ghost" size="icon" onClick={zoomOut} className="rounded-full text-forest-600 hover:text-sage-600 hover:bg-sage-50 h-8 w-8 md:h-10 md:w-10" title="Thu nhỏ">
                    <ZoomOut className="h-4 w-4 md:h-5 md:w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={resetZoom} className="rounded-full text-forest-600 hover:text-sage-600 hover:bg-sage-50 h-8 w-8 md:h-10 md:w-10" title="Đặt lại">
                    <Maximize className="h-3 w-3 md:h-4 md:w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={zoomIn} className="rounded-full text-forest-600 hover:text-sage-600 hover:bg-sage-50 h-8 w-8 md:h-10 md:w-10" title="Phóng to">
                    <ZoomIn className="h-4 w-4 md:h-5 md:w-5" />
                </Button>
            </div>

            {/* PDF Document Loader & Book */}
            <div className="w-full flex-1 flex justify-center overflow-auto px-4 align-top">
                <Document
                    file={fileUrl}
                    onLoadSuccess={onDocumentLoadSuccess}
                    loading={
                        <div className="flex flex-col items-center justify-center p-20 text-sage-500 w-full min-h-[50vh]">
                            <Loader2 className="h-10 w-10 animate-spin mb-4" />
                            <p className="font-serif">Đang mở bài đọc...</p>
                        </div>
                    }
                    error={
                        <div className="p-10 text-destructive text-center font-medium bg-red-50 rounded-xl mt-10">
                            Không thể tải tài liệu PDF. Vui lòng kiểm tra lại đường dẫn file.
                        </div>
                    }
                >
                    {numPages > 0 && pdfAspectRatio && windowDimensions.width > 0 && (
                        <div
                            // 1. Invisible bounding box creating physically scrollable space for Chrome/Safari
                            style={{
                                width: scaledLayoutWidth,
                                height: scaledLayoutHeight,
                                display: "flex",
                                justifyContent: "center",
                                transition: "width 0.3s ease, height 0.3s ease"
                            }}
                            className="relative mx-auto mt-4"
                        >
                            {/* 2. Actual Flipbook container with CSS Zoom transform applied to it.
                     CSS Transform does NOT trigger heavy canvas re-renders in react-pdf, ensuring smooth UX 
                 */}
                            <div
                                className="shadow-2xl origin-top transition-transform duration-300 ease-out"
                                style={{
                                    width: flipbookContainerWidth,
                                    height: baseBookHeight,
                                    transform: `scale(${zoom})`
                                }}
                            >
                                {/* @ts-ignore - react-pageflip typings */}
                                <HTMLFlipBook
                                    key={`${baseBookWidth}-${baseBookHeight}`} // Force clean remount ONLY on window resize, fixing layout corruption
                                    width={baseBookWidth}
                                    height={baseBookHeight}
                                    size="fixed"
                                    minWidth={baseBookWidth}
                                    maxWidth={baseBookWidth}
                                    minHeight={baseBookHeight}
                                    maxHeight={baseBookHeight}
                                    maxShadowOpacity={0.4}
                                    showCover={true}
                                    mobileScrollSupport={true}
                                    className="pdf-flipbook mx-auto bg-[#F8F9FA] rounded-sm"
                                    ref={bookRef}
                                    flippingTime={800} // Smooth, relaxing page turn speed
                                    usePortrait={isMobile}
                                    drawShadow={true}
                                >
                                    {Array.from({ length: numPages }, (_, index) => (
                                        <PageWrapper
                                            key={`page_${index + 1}`}
                                            pageNumber={index + 1}
                                            width={baseBookWidth} // Exact fixed width passed down to react-pdf to render sharp
                                        />
                                    ))}
                                </HTMLFlipBook>
                            </div>
                        </div>
                    )}
                </Document>
            </div>

            <p className="mt-12 text-sm text-forest-600 text-center max-w-xl opacity-80 px-6">
                Bạn có thể vuốt hoặc click vào góc trang để lật. Sử dụng hộp công cụ để phóng to thu nhỏ mà không làm nhoè chữ.
            </p>
        </div>
    );
}
