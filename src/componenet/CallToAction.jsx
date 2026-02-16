import React from 'react';
import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';


const CallToAction = () => {
  const features = [
    { text: 'توصيل لجميع الولايات' },
    { text: 'إرجاع لمدة 3 يوم'},
    { text: 'دفع عند الاستلام' }
  ];

  return (
    <section className="bg-gradient-to-b from-gray-900 to-[#0a0a0a] py-20 px-4 rounded-2xl">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-8" dir="rtl">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-full px-6 py-3">
            <CheckCircle2 className="text-emerald-400" size={20} />
            <span className="text-emerald-400 font-semibold text-sm">
              منتجات أصلية ومضمونة
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-center mb-6 leading-tight" dir="rtl">
          <span className="text-white text-4xl md:text-5xl lg:text-6xl font-bold block mb-2">
            جاهز لتجربة
          </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 via-blue-500 to-blue-600 text-4xl md:text-5xl lg:text-6xl font-bold block">
            أفضل أحذية ؟
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12" dir="rtl">
          انضم إلى آلاف الذين اختاروا رونكس واستمتع بتجربة فريدة من الراحة والأداء العالي
        </p>

        {/* Features Grid */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 bg-gray-800/50 border border-gray-700 rounded-2xl px-6 py-4 hover:border-blue-500/50 transition-all group"
              dir="rtl"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CheckCircle2 className="text-white" size={16} />
              </div>
              <span className="text-gray-300 font-medium whitespace-nowrap">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Primary Button - Gradient */}
          <button className="group relative bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 flex items-center gap-3 overflow-hidden">
            <span className="relative z-10">ابدأ التسوق الآن</span>
            <ArrowLeft className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
          </button>

          {/* Secondary Button - Outlined */}
          <button className="group border-2 border-gray-700 hover:border-blue-500 bg-transparent text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:bg-gray-800/50 flex items-center gap-3">
            <Phone size={20} className="group-hover:rotate-12 transition-transform" />
            <span>تواصل معنا</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;