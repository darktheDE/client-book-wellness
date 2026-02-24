"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, BrainCircuit, Sparkles, Send, PlayCircle, Loader2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

type Message = {
    id: string;
    role: "user" | "ai";
    content: string;
};

const INITIAL_MESSAGES: Message[] = [
    {
        id: "1",
        role: "ai",
        content: "Chào bạn! Mình là PsyBot - trợ lý AI đồng hành cùng cuốn PSYBOOK AI. Bạn đang cảm thấy thế nào hôm nay? Có điều gì phiền muộn muốn chia sẻ hay bạn cần mình hướng dẫn một bài tập cảm xúc cụ thể không?",
    }
];

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isTyping]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), role: "user", content: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        // Mock AI response
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "ai",
                content: "Cảm ơn bạn đã chia sẻ. Thấu hiểu những lúc cạn kiệt năng lượng giữa nhiều bộn bề là bước đầu tiên để sạc lại chính mình. Theo PSYBOOK AI, bạn có muốn thử phương pháp 'Emotion Reset Trio' để làm dịu cảm giác choáng ngợp lúc này không?",
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-screen bg-warm-white bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-soft-blue/10 via-warm-white to-warm-white overflow-hidden">
            {/* Header */}
            <header className="px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-sage-200/50 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href="/" className="text-forest-600 hover:text-sage-500 transition-colors p-2 hover:bg-sage-50 rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-soft-blue/20 flex items-center justify-center">
                            <BrainCircuit className="text-sage-600 h-5 w-5" />
                        </div>
                        <div>
                            <h1 className="text-lg font-serif font-semibold text-forest-900 leading-tight">PsyBot AI</h1>
                            <p className="text-xs text-sage-500 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span> Sẵn sàng lắng nghe
                            </p>
                        </div>
                    </div>
                </div>
                <Link href="/docs" className="hidden sm:flex text-sm text-sage-600 hover:text-sage-800 font-medium items-center gap-1 transition-colors">
                    <BookOpen className="h-4 w-4" /> Tra cứu Sổ tay
                </Link>
            </header>

            {/* Chat Area */}
            <ScrollArea className="flex-1 w-full p-2 md:p-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
                <div className="max-w-3xl mx-auto space-y-4 md:space-y-6 pb-20 pt-2 md:pt-4">

                    <div className="text-center mb-6 md:mb-8">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white border border-sage-200 shadow-soft text-xs text-forest-600">
                            <Sparkles className="h-3 w-3 text-soft-blue" />
                            PsyBot được huấn luyện 100% dựa trên nội dung tác phẩm PSYBOOK AI.
                        </div>
                    </div>

                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                            {/* Avatar */}
                            <Avatar className={`w-10 h-10 border shadow-sm ${msg.role === "user" ? "border-sage-200" : "border-soft-blue/30 bg-white"}`}>
                                <AvatarImage src={msg.role === "user" ? "" : "/bot-avatar.png"} />
                                <AvatarFallback className={msg.role === "user" ? "bg-sage-100 text-sage-600" : "bg-soft-blue/20 text-soft-blue"}>
                                    {msg.role === "user" ? "Bạn" : <BrainCircuit className="h-5 w-5" />}
                                </AvatarFallback>
                            </Avatar>

                            {/* Message Bubble */}
                            <div
                                className={`flex flex-col max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"
                                    }`}
                            >
                                <div
                                    className={`p-4 rounded-2xl shadow-sm text-[15px] leading-relaxed ${msg.role === "user"
                                        ? "bg-sage-500 text-white rounded-tr-sm"
                                        : "bg-white text-forest-900 border border-sage-200/50 rounded-tl-sm"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                                <div className="text-[11px] text-forest-600/50 mt-1.5 px-1">
                                    {msg.role === "user" ? "Bạn" : "PsyBot"}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex gap-4">
                            <Avatar className="w-10 h-10 border border-soft-blue/30 bg-white shadow-sm">
                                <AvatarFallback className="bg-soft-blue/20 text-soft-blue">
                                    <BrainCircuit className="h-5 w-5" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="bg-white px-5 py-4 rounded-2xl rounded-tl-sm border border-sage-200/50 shadow-sm flex items-center gap-1.5 h-12">
                                <div className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    )}

                    {/* Dummy div to scroll to */}
                    <div ref={scrollRef} aria-hidden="true" className="h-1" />
                </div>
            </ScrollArea>

            {/* Input Footer */}
            <footer className="bg-white/95 backdrop-blur-md border-t border-sage-200/50 p-3 md:p-4 shrink-0 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
                <form
                    onSubmit={handleSendMessage}
                    className="max-w-3xl mx-auto relative flex items-end gap-2"
                >
                    <div className="relative flex-1">
                        <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Chia sẻ với PsyBot..."
                            className="w-full bg-warm-white border-sage-200 focus-visible:ring-sage-400 rounded-2xl h-14 pl-5 pr-12 shadow-soft text-forest-900 text-base placeholder:text-forest-600/40"
                            autoFocus
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={!inputValue.trim() || isTyping}
                        size="icon"
                        className="h-14 w-14 rounded-2xl bg-sage-500 hover:bg-sage-600 shadow-organic text-white shrink-0 transition-transform active:scale-95 disabled:opacity-50"
                    >
                        {isTyping ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6 ml-1" />}
                    </Button>
                </form>
                <div className="text-center mt-3 text-[11px] text-forest-600/40 max-w-2xl mx-auto">
                    PsyBot AI có thể đưa ra lời khuyên mang tính tham khảo dựa trên sách PSYBOOK AI. Trong trường hợp khẩn cấp, vui lòng liên hệ hotline y tế chuyên khoa.
                </div>
            </footer>
        </div>
    );
}
