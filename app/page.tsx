import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, BrainCircuit, HeartPulse, Sparkles, MessageSquareHeart, BatteryCharging, ArrowRight, BookMarked, Brain, ShieldAlert, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { FadeIn } from "@/components/fade-in";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header / Nav */}
            <header className="px-6 lg:px-12 py-4 md:py-6 flex items-center justify-between sticky top-0 z-40 bg-warm-white/80 backdrop-blur-md border-b border-sage-200/50">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <BrainCircuit className="h-6 w-6 md:h-8 md:w-8 text-sage-500" />
                    <span className="text-lg md:text-xl font-serif font-semibold text-forest-900 tracking-tight">
                        PSYBOOK AI
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 items-center">
                    <Link href="#theory" className="text-forest-600 hover:text-sage-500 transition-colors duration-300 font-medium">Lý Thuyết Não Bộ</Link>
                    <Link href="#phenomena" className="text-forest-600 hover:text-sage-500 transition-colors duration-300 font-medium">Hiện Tượng Tâm Lý</Link>
                    <Link href="#methods" className="text-forest-600 hover:text-sage-500 transition-colors duration-300 font-medium">Thực Hành</Link>
                    <Link href="/chat" className="text-forest-600 hover:text-sage-500 transition-colors duration-300 font-medium text-sage-500 flex items-center gap-1"><Sparkles className="h-4 w-4" /> Bạn Đồng Hành AI</Link>

                    <div className="w-px h-6 bg-sage-200 ml-2"></div>

                    <Link href="/docs">
                        <Button className="rounded-full bg-primary hover:bg-sage-600 text-primary-foreground shadow-soft px-6">
                            Đọc Sách Ngay
                        </Button>
                    </Link>
                </nav>

                {/* Mobile Nav */}
                <div className="md:hidden flex items-center gap-4">
                    <Link href="/docs">
                        <Button size="sm" className="rounded-full bg-primary hover:bg-sage-600 text-primary-foreground shadow-soft px-4">
                            Đọc Sách
                        </Button>
                    </Link>
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-forest-900 -mr-2">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle mobile menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="bg-warm-white border-sage-200/50 flex flex-col pt-12">
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <SheetDescription className="sr-only">Nơi chứa các đường dẫn trang web PSYBOOK AI.</SheetDescription>
                            <nav className="flex flex-col gap-6 text-lg font-serif">
                                <Link href="#theory" className="text-forest-900 hover:text-sage-500 transition-colors duration-300 font-medium border-b border-sage-200/50 pb-2">Lý Thuyết Não Bộ</Link>
                                <Link href="#phenomena" className="text-forest-900 hover:text-sage-500 transition-colors duration-300 font-medium border-b border-sage-200/50 pb-2">Hiện Tượng Tâm Lý</Link>
                                <Link href="#methods" className="text-forest-900 hover:text-sage-500 transition-colors duration-300 font-medium border-b border-sage-200/50 pb-2">Thực Hành</Link>
                                <Link href="/chat" className="text-sage-500 hover:text-sage-600 transition-colors duration-300 font-medium flex items-center gap-2 border-b border-sage-200/50 pb-2"><Sparkles className="h-5 w-5" /> Bạn Đồng Hành AI</Link>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </header>

            <main className="flex-1 w-full bg-warm-white flex flex-col justify-start">
                {/* Hero Section */}
                <section className="relative px-6 lg:px-12 py-24 md:py-32 overflow-hidden flex flex-col items-center text-center">
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-soft-blue/20 via-warm-white to-warm-white"></div>

                    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sage-100 text-forest-900 border border-sage-200 text-sm font-medium shadow-sm">
                            <BookMarked className="h-4 w-4 text-sage-600" /> Sổ Tay Tâm Lý Thế Hệ Mới
                        </div>

                        <h1 className="text-5xl md:text-7xl font-serif text-forest-900 leading-[1.1] tracking-tight">
                            Làm Chủ Tâm Trí Trong Kỷ Nguyên Số.
                        </h1>

                        <p className="text-xl md:text-2xl text-forest-600 max-w-2xl mx-auto leading-relaxed">
                            Giải mã não bộ, xoa dịu áp lực ảo và tìm lại sự bình yên nội tại. Giờ đây với sự đồng hành của AI.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                            <Link href="/docs">
                                <Button className="rounded-full bg-forest-900 hover:bg-forest-600 text-warm-white shadow-organic h-14 px-8 text-lg">
                                    <BookOpen className="mr-2 h-5 w-5" /> Đọc Sách
                                </Button>
                            </Link>
                            <Link href="/chat">
                                <Button variant="outline" className="rounded-full border-sage-300 text-forest-900 hover:bg-sage-100 shadow-soft h-14 px-8 text-lg">
                                    <MessageSquareHeart className="mr-2 h-5 w-5" /> Tương Tác AI
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Nền tảng Lý thuyết */}
                <section id="theory" className="py-24 px-6 lg:px-12 bg-white">
                    <FadeIn className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Nền Tảng Não Bộ & Hành Vi</h2>
                            <p className="text-forest-600 max-w-2xl mx-auto text-lg">Hệ thống hóa khoa học để hiểu rõ nguồn gốc cảm xúc và phản xạ của chính bạn.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <Card className="border-none shadow-soft bg-warm-white hover:-translate-y-1 transition-transform duration-300">
                                <CardHeader>
                                    <Brain className="h-10 w-10 text-sage-500 mb-4" />
                                    <CardTitle className="font-serif text-2xl">Bản Đồ Não Bộ</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-forest-600">Khám phá cấu trúc của "cỗ máy" tư duy. Hiểu rõ cách Amygdala cảnh báo nguy hiểm và Prefrontal Cortex duy trì sự lý trí.</p>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-soft bg-warm-white hover:-translate-y-1 transition-transform duration-300">
                                <CardHeader>
                                    <BatteryCharging className="h-10 w-10 text-sage-500 mb-4" />
                                    <CardTitle className="font-serif text-2xl">Cơ Chế Dopamine</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-forest-600">Tái định hình cách bạn tiêu thụ thông tin. Nhận diện "dopamine rẻ tiền" từ mạng xã hội và cách Detox để lấy lại sự tập trung.</p>
                                </CardContent>
                            </Card>

                            <Card className="border-none shadow-soft bg-warm-white hover:-translate-y-1 transition-transform duration-300">
                                <CardHeader>
                                    <ShieldAlert className="h-10 w-10 text-sage-500 mb-4" />
                                    <CardTitle className="font-serif text-2xl">Thuyết Rắn & Dây Thừng</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-forest-600">Nghệ thuật phân biệt giữa mối đe dọa thực sự và những ảo ảnh lo âu do chính bộ não thêu dệt nên trong cuộc sống hiện đại.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </FadeIn>
                </section>

                {/* Các hiện tượng tâm lý (Phenomena) */}
                <section id="phenomena" className="py-24 px-6 lg:px-12 bg-sage-500/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-sage-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <FadeIn className="max-w-6xl mx-auto space-y-16">
                        <div className="text-center">
                            <h2 className="text-3xl md:text-4xl font-serif font-medium">Hiện Tượng Tâm Lý Trong Kỷ Nguyên Số</h2>
                            <p className="text-forest-600 mt-4 text-lg">Từ những áp lực kinh điển đến 3 khái niệm hoàn toàn mới do nhóm biên soạn đề xuất.</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Hội chứng điển hình */}
                            <div className="space-y-6 md:space-y-8">
                                <h3 className="text-xl md:text-2xl font-serif font-medium text-forest-900 border-b border-sage-200/50 pb-4">Những "Bóng Ma" Quen Thuộc</h3>

                                <div className="bg-white p-6 rounded-3xl shadow-soft hover:shadow-organic transition-shadow duration-300">
                                    <h4 className="font-bold text-lg text-sage-500 mb-2">FOMO (Nỗi sợ bị bỏ lỡ)</h4>
                                    <p className="text-forest-600">Trạng thái lo âu triền miên khi nghĩ người khác đang trải nghiệm niềm vui mà bạn không có. Vấn đề cốt lõi sinh ra từ so sánh xã hội.</p>
                                </div>

                                <div className="bg-white p-6 rounded-3xl shadow-soft hover:shadow-organic transition-shadow duration-300">
                                    <h4 className="font-bold text-lg text-sage-500 mb-2">Burnout (Kiệt sức)</h4>
                                    <p className="text-forest-600">Kiệt quệ cả về cảm xúc lẫn động lực, hệ quả của áp lực dồn nén dai dẳng mà không được não bộ xử lý và phục hồi hợp lý.</p>
                                </div>
                            </div>

                            {/* Hiện tượng đề xuất mới */}
                            <div className="space-y-6 md:space-y-8">
                                <h3 className="text-xl md:text-2xl font-serif font-medium text-forest-900 border-b border-sage-200/50 pb-4 flex items-center gap-2">
                                    <Sparkles className="h-5 w-5 text-soft-blue" /> Khái Niệm Mới Từ PSYBOOK AI
                                </h3>

                                <div className="bg-warm-white p-6 rounded-3xl border border-soft-blue/30 shadow-organic hover:-translate-y-1 transition-transform duration-300">
                                    <h4 className="font-bold text-lg text-soft-blue mb-2">Moodleak (Rò rỉ cảm xúc thụ động)</h4>
                                    <p className="text-forest-600">Việc tiêu hao năng lượng quá nhiều trong vùng "mong đợi" (xem quá nhiều review, tưởng tượng) dẫn đến giảm sút hứng thú khi trải nghiệm thật diễn ra.</p>
                                </div>

                                <div className="bg-warm-white p-6 rounded-3xl border border-soft-blue/30 shadow-organic hover:-translate-y-1 transition-transform duration-300">
                                    <h4 className="font-bold text-lg text-soft-blue mb-2">Brainburst ("Nổ rồi tắt")</h4>
                                    <p className="text-forest-600">Buộc năng lực tư duy bùng nổ vượt ngưỡng trong ngắn hạn, đổi lại là sự sụt giảm sinh lực tinh thần vô cùng nghiêm trọng ngay sau đó.</p>
                                </div>

                                <div className="bg-warm-white p-6 rounded-3xl border border-soft-blue/30 shadow-organic hover:-translate-y-1 transition-transform duration-300">
                                    <h4 className="font-bold text-lg text-soft-blue mb-2">Adaptive Withdrawal (Rút lui thích ứng)</h4>
                                    <p className="text-forest-600">Không phải trốn chạy, đây là cơ chế phòng vệ sinh học: Não bộ chủ động thu mình lại, ngắt kết nối tạm thời để hệ thần kinh có không gian tự chữa lành.</p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* Methods */}
                <section id="methods" className="py-24 px-6 lg:px-12 bg-white">
                    <FadeIn className="max-w-6xl mx-auto text-center space-y-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-medium">Bản Đồ Chăm Sóc Bản Thân</h2>
                        <div className="grid md:grid-cols-3 gap-8 text-left">
                            <div className="p-8 rounded-3xl bg-sage-50 border border-sage-100/50 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/60 rounded-full blur-xl"></div>
                                <h3 className="font-serif text-2xl mb-4 text-forest-900">EmoCare Kit</h3>
                                <ul className="space-y-3 text-forest-600">
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Nghe nhạc tỉnh thức</li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Vẽ tự do theo cảm giác</li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Ghép hình ảnh truyền động lực (Collage)</li>
                                </ul>
                            </div>

                            <div className="p-8 rounded-3xl bg-soft-blue/10 border border-soft-blue/20 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/60 rounded-full blur-xl"></div>
                                <h3 className="font-serif text-2xl mb-4 text-forest-900">Emotion Reset Trio</h3>
                                <ul className="space-y-3 text-forest-600">
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-soft-blue" /> Viết tự do (Free Writing)</li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-soft-blue" /> Kỹ thuật tiếp đất (Grounding 5-4-3-2-1)</li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-soft-blue" /> Nghe nhạc tần số sâu </li>
                                </ul>
                            </div>

                            <div className="p-8 rounded-3xl bg-sage-50 border border-sage-100/50 transition-all hover:-translate-y-2 duration-300 relative overflow-hidden">
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/60 rounded-full blur-xl"></div>
                                <h3 className="font-serif text-2xl mb-4 text-forest-900">Focus Inward Trio</h3>
                                <ul className="space-y-3 text-forest-600">
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Viết 3 điều hạnh phúc nhỏ </li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Quét sự biết ơn (Gratitude Scan) </li>
                                    <li className="flex items-start gap-2"><ArrowRight className="h-5 w-5 shrink-0 text-sage-400" /> Nhật ký theo dõi (Emotion Journal) </li>
                                </ul>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* AI Showcase */}
                <section id="ai" className="py-24 px-6 lg:px-12 bg-forest-900 relative">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                        <div className="absolute -top-1/2 -left-1/4 w-[1000px] h-[1000px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-soft-blue to-transparent blur-3xl rounded-full"></div>
                    </div>

                    <FadeIn className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="md:w-1/2 space-y-6 text-warm-white">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sage-200 border border-sage-200/20 text-sm">
                                <Sparkles className="h-4 w-4" /> Bản cập nhật Kỷ nguyên số
                            </div>
                            <h2 className="text-3xl md:text-5xl font-serif text-white">Bạn Đồng Hành <br />Tâm Tâm Trí Tuệ.</h2>
                            <p className="text-sage-100 text-lg leading-relaxed opacity-90">
                                Lần đầu tiên, một cuốn sách không chỉ để đọc. Gặp gỡ AI Assistant đã "đọc thuộc" toàn bộ <span className="font-bold text-white">PSYBOOK AI</span>, sẵn sàng đóng vai trò phản biện, lắng nghe và hướng dẫn bạn áp dụng các Framework cảm xúc mọi lúc.
                            </p>
                            <div className="pt-4">
                                <Link href="/chat">
                                    <Button className="rounded-full bg-warm-white text-forest-900 hover:bg-sage-200 shadow-organic h-12 px-6">
                                        <MessageSquareHeart className="mr-2 h-5 w-5" /> Bắt Đầu Trò Chuyện
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="md:w-1/2 w-full max-w-sm rounded-[2.5rem] bg-white p-2 shadow-organic rotate-2 hover:rotate-0 transition-transform duration-500 border border-sage-200/50">
                            <div className="rounded-[2rem] bg-warm-white h-auto p-6 flex flex-col gap-4">
                                <div className="flex justify-between items-center border-b border-sage-200/50 pb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-10 h-10 rounded-full bg-soft-blue flex justify-center items-center"><BrainCircuit className="text-forest-900 h-5 w-5" /></div>
                                        <div>
                                            <div className="font-semibold text-forest-900 text-sm">PsyBot</div>
                                            <div className="text-xs text-sage-500">Đang online</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-sage-200/30 text-sm text-forest-900 shadow-sm">
                                        Xin chào! Bạn đang cảm thấy cạn kiệt năng lượng phải không? Có thể bạn đang gặp hiện tượng Brainburst đấy. Mình có thể giúp bạn làm bài tập Grounding 5-4-3-2-1 nhé?
                                    </div>
                                    <div className="bg-sage-500 text-white p-3 rounded-2xl rounded-tr-none text-sm self-end ml-8 shadow-sm">
                                        Mình đang cảm thấy hơi choáng ngợp với thông báo liên tục.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-sage-100/50 text-forest-900 py-20 px-6 lg:px-12 mt-12 rounded-t-[40px]">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <HeartPulse className="h-12 w-12 mx-auto text-sage-500" />
                    <h2 className="text-2xl md:text-4xl font-serif text-forest-900 max-w-2xl mx-auto leading-relaxed">
                        "Thu mình không phải là trốn chạy, đó là cách bạn sạc lại chính mình."
                    </h2>
                    <div className="w-16 h-px bg-sage-300 mx-auto"></div>
                    <div className="grid md:grid-cols-2 gap-8 text-left text-sm max-w-xl mx-auto pt-8">
                        <div className="bg-white p-6 rounded-3xl shadow-soft">
                            <h4 className="font-bold text-sage-600 mb-2">Thông Tin Dự Án</h4>
                            <p className="text-forest-600 mb-1"><span className="font-medium">Nội Dung & Thiết Kế:</span> Bảo Ngọc, Thục Quyên</p>
                            <p className="text-forest-600"><span className="font-medium">Phát Triển Web & Trí Tuệ Nhân Tạo:</span> Việt Anh</p>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-soft flex flex-col justify-center">
                            <h4 className="font-bold text-sage-600 mb-2">Liên Kết</h4>
                            <Link href="/docs" className="text-forest-600 hover:text-primary transition-colors inline-flex items-center gap-1"><BookOpen className="h-4 w-4" /> Mở sách PSYBOOK AI</Link>
                        </div>
                    </div>
                </div>
                <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-sage-200 text-xs text-center opacity-70">
                    © {new Date().getFullYear()} PSYBOOK AI - Sổ tay Tâm lý Thông minh. Mọi bản quyền đều được tôn trọng và bảo vệ.
                </div>
            </footer>
        </div>
    );
}
