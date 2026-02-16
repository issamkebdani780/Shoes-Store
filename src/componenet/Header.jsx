import { useState } from "react";
import { Menu, X, Search, User, ShoppingCart } from "lucide-react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-[#0a0a0a] border-b border-gray-800 sticky top-0 z-50 backdrop-blur-lg bg-opacity-95">
            <div className="container mx-auto">
                <div className="flex items-center justify-between h-16">
                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden text-white hover:text-blue-400 transition-colors"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-2 mr-1 ml-1">
                            <span className="text-white font-bold text-xl ">R</span>
                        </div>
                        <span className="text-white font-bold text-2xl mr-2" style={{ fontFamily: 'Cairo, sans-serif' }}>
                            رونكس
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8" dir="rtl">
                        <a href="#" className="text-white hover:text-blue-400 transition-colors font-medium">الرئيسية</a>
                        <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">المتجر</a>
                        <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">رجالي</a>
                        <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">نسائي</a>
                        <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors font-medium">أطفال</a>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        <button className="text-gray-300 hover:text-blue-400 transition-colors">
                            <User size={20} />
                        </button>
                        <button className="text-gray-300 hover:text-blue-400 transition-colors relative">
                            <ShoppingCart size={20} />
                            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                                3
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <nav className="lg:hidden py-4 border-t border-gray-800" dir="rtl">
                        <a href="#" className="block py-2 text-white hover:text-blue-400 transition-colors">الرئيسية</a>
                        <a href="#" className="block py-2 text-gray-300 hover:text-blue-400 transition-colors">المتجر</a>
                        <a href="#" className="block py-2 text-gray-300 hover:text-blue-400 transition-colors">رجالي</a>
                        <a href="#" className="block py-2 text-gray-300 hover:text-blue-400 transition-colors">نسائي</a>
                        <a href="#" className="block py-2 text-gray-300 hover:text-blue-400 transition-colors">أطفال</a>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;