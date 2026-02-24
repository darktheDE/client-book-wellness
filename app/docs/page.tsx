"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import the PDF component with SSR disabled because react-pdf requires client-side window APIs
const PdfFlipbook = dynamic(() => import("@/components/pdf-flipbook"), {
    ssr: false,
    loading: () => <div className="min-h-[60vh] flex items-center justify-center text-sage-500 animate-pulse">Initializing serene reader...</div>
});

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-warm-white">
            {/* Header */}
            <header className="px-6 lg:px-12 py-6 flex items-center justify-between sticky top-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-sage-200/50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="text-forest-600 hover:text-sage-500 transition-colors p-2 hover:bg-sage-50 rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="h-6 w-px bg-sage-200"></div>
                    <div className="flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-sage-500" />
                        <span className="text-lg font-serif font-medium text-forest-900">
                            Wellness Library
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Content - Fullscreen Reader */}
            <main className="flex-1 w-full bg-warm-white flex flex-col justify-start pt-4">
                {/* PDF Reader wrapper */}
                <section className="animate-in fade-in zoom-in-95 duration-700 w-full">
                    {/* Note: Provide a real PDF in the public folder. For now, it assumes sample.pdf exists.  */}
                    {/* Alternatively, use a generic PDF URL for demonstration if public/sample.pdf is missing. */}
                    <PdfFlipbook fileUrl="/sach moi.pdf" />
                </section>
            </main>
        </div>
    );
}
