const ProductCard = ({ name, price, image, badge, color = "text-blue-500" }) => {
    return (
        <div className="w-full h-full group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-800 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
            {/* Badge */}
            {badge && (
                <div className="absolute top-4 right-4 z-10">
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        {badge}
                    </span>
                </div>
            )}

            {/* Image Container */}
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 sm:p-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Shoe placeholder */}
                <div className="aspect-square flex items-center justify-center relative z-10">
                    <div className={`${color} transform group-hover:scale-110 transition-transform duration-300`}>
                        <svg className="w-24 h-24 sm:w-32 sm:h-32" viewBox="0 0 200 200" fill="currentColor">
                            <ellipse cx="100" cy="120" rx="60" ry="20" fill="currentColor" opacity="0.3" />
                            <path d="M40,90 Q60,60 100,60 Q140,60 160,90 L160,110 Q160,125 140,125 L60,125 Q40,125 40,110 Z" fill="currentColor" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4 sm:p-6" dir="rtl">
                <h3 className="text-white font-bold text-base sm:text-lg mb-2">{name}</h3>
                <div className="flex items-center justify-between">
                    <p className="text-blue-400 font-bold text-lg sm:text-xl">${price}</p>
                </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        </div>
    );
};


export default ProductCard; 