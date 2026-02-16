import { useState, useEffect } from "react";

const LimitedReward = () => {

  const END_TIME = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const calculateTimeLeft = () => {
    const difference = END_TIME - new Date();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#0a0a0a] py-4 sm:py-8">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700" dir="rtl">
          <div className="flex flex-col gap-4">
            {/* Header Section */}
            <div className="text-center md:text-right">
              <h3 className="text-white font-bold text-lg sm:text-xl mb-1 sm:mb-2">مكافأة الإطلاق المحدود</h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                احصل على خصم 20% على طلبك الأول باستخدام الكود: RUNIX20
              </p>
            </div>

            {/* Timer and Button Section */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-between gap-4">
              {/* Timer */}
              <div className="flex gap-1.5 sm:gap-2">
                {timeLeft.days > 0 && (
                  <div className="bg-gray-800 rounded-md sm:rounded-lg p-2 sm:p-3 min-w-[2.5rem] sm:min-w-[3.5rem] text-center">
                    <div className="text-white font-bold text-lg sm:text-2xl">{timeLeft.days}</div>
                    <div className="text-gray-500 text-[10px] sm:text-xs">يوم</div>
                  </div>
                )}
                <div className="bg-gray-800 rounded-md sm:rounded-lg p-2 sm:p-3 min-w-[2.5rem] sm:min-w-[3.5rem] text-center">
                  <div className="text-white font-bold text-lg sm:text-2xl">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-gray-500 text-[10px] sm:text-xs">ساعة</div>
                </div>
                <div className="bg-gray-800 rounded-md sm:rounded-lg p-2 sm:p-3 min-w-[2.5rem] sm:min-w-[3.5rem] text-center">
                  <div className="text-white font-bold text-lg sm:text-2xl">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-gray-500 text-[10px] sm:text-xs">دقيقة</div>
                </div>
                <div className="bg-gray-800 rounded-md sm:rounded-lg p-2 sm:p-3 min-w-[2.5rem] sm:min-w-[3.5rem] text-center">
                  <div className="text-blue-400 font-bold text-lg sm:text-2xl">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-gray-500 text-[10px] sm:text-xs">ثانية</div>
                </div>
              </div>

              {/* Button */}
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition-colors whitespace-nowrap text-sm sm:text-base w-full sm:w-auto">
                استخدم الآن
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LimitedReward;