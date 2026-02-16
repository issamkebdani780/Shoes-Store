const FeaturedProducts = () => {
    const products = [
        { name: 'نايك زووم 11', price: '199', badge: 'جديد', color: 'text-red-500' },
        { name: 'نايك رونر', price: '159', badge: '', color: 'text-green-500' },
        { name: 'أديداس كلاسيك', price: '179', badge: '', color: 'text-orange-500' },
        { name: 'وايت رنر', price: '149', badge: '', color: 'text-gray-300' },
    ];

    return (
        <section className="bg-[#0a0a0a] py-16">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="flex items-center justify-between mb-12" dir="rtl">
                    <div>
                        <h2 className="text-white text-3xl lg:text-4xl font-bold mb-2">
                            المنتجات المميزة
                        </h2>
                        <p className="text-gray-400">
                            اكتشف أحدث الإصدارات والعروض الحصرية
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-lg transition-colors">
                            <ChevronRight size={20} />
                        </button>
                        <button className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-lg transition-colors">
                            <ChevronLeft size={20} />
                        </button>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <ProductCard key={index} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;