const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800 py-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8" dir="rtl">
          {/* About */}
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-2 ml-2">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-white font-bold text-2xl" style={{ fontFamily: 'Cairo, sans-serif' }}>
                رونكس
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              وجهتك الأولى للأحذي عالية الجودة والأداء المتميز
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold mb-4">التسوق</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">رجالي</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">نسائي</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">أطفال</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">عروض خاصة</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">الدعم</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">اتصل بنا</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">الشحن والتوصيل</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">الإرجاع والاستبدال</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              © {currentYear} Runix. Built by{" "}
              <a
                href="https://www.linkedin.com/in/issam-kebdani-8b6154334"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:text-sky-300"
              >
                Issam Kebdani
              </a>
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-green-400">
                  Let's build something together
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;