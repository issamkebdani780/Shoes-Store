
const Hero = () => {
    return (
        <section className="bg-[#0a0a0a] relative overflow-hidden">
            <div className="container mx-auto py-16 lg:py-24">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Shoe Image */}
                    <div className="relative order-2 lg:order-1">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 border border-gray-700">
                            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 transform hover:rotate-1 transition-transform duration-300">
                                {/* Shoe placeholder - in real implementation, use actual image */}
                                <div className="aspect-square flex items-center justify-center">
                                    <div className="text-gray-600 text-center">
                                        <svg className="w-48 h-48 mx-auto" viewBox="0 0 200 200" fill="currentColor">
                                            <ellipse cx="100" cy="120" rx="80" ry="30" fill="currentColor" opacity="0.3" />
                                            <path d="M40,100 Q60,60 100,60 Q140,60 160,100 L160,120 Q160,140 140,140 L60,140 Q40,140 40,120 Z" fill="currentColor" />
                                        </svg>
                                        <p className="text-sm mt-4">صورة الحذاء</p>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-6 left-6 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                $490.00
                            </div>
                        </div>
                    </div>
                    {/* Text Content */}
                    <div className="text-right order-1 lg:order-2" dir="rtl">
                        <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wider">
                            مجموعة جديدة 2026
                        </p>
                        <h1 className="text-white text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                            انطلق نحو
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-blue-600">
                                المستقبل
                            </span>
                        </h1>
                        <p className="text-gray-400 text-lg mb-8 max-w-lg">
                            اكتشف قمة الأداء والراحة مع أحدث مجموعة من الأحذية المصممة بتقنيات مبتكرة
                        </p>
                        <div className="flex gap-4 justify-start">
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 cursor-pointer">
                                تسوق الآن
                            </button>
                            <button className="border border-gray-700 hover:border-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-all cursor-pointer">
                                اعرف المزيد
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
