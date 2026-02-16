import Hero from "./componenet/Hero";
import Header from "./componenet/Header";
import ProductCard from "./componenet/ProductCard "
import LimitedReward from "./componenet/LimitedReward";
import Features from "./componenet/Features";
import Footer from "./componenet/Footer";
import CallToAction from "./componenet/CallToAction";
const App = () => {
  const products = [
    { name: "نايك زووم 11", price: 2900, color: "text-red-500", badge: "جديد" },
    { name: "أديداس رنر", price: 1700, color: "text-green-500" },
    { name: "بوما سبيد", price: 3900, color: "text-orange-500", badge: "مميز" },
    { name: "نيو بالانس", price: 2400, color: "text-purple-500" },
  ];

  return (
    <div className="App bg-[#0a0a0a] min-h-screen">
      <Header />
      <Hero />
      <LimitedReward />
      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-right mb-8 sm:mb-12" dir="rtl">
            <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
              المنتجات المميزة
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              اكتشف أحدث الإصدارات والعروض الحصرية
            </p>
          </div>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                name={product.name}
                price={product.price}
                color={product.color}
                badge={product.badge}
              />
            ))}
          </div>
        </div>
      </section>
      <Features />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default App;