import {Clock, RotateCcw, Shield} from 'lucide-react'

const Features = () => {
    const features = [
        {
            icon: Clock,
            title: 'شحن سريع',
            description: 'توصيل خلال 2-3 أيام '
        },
        {
            icon: RotateCcw,
            title: 'إرجاع لمدة 3 يوم',
            description: 'سياسة إرجاع مرنة'
        },
        {
            icon: Shield,
            title: 'دفع آمن',
            description: 'دفع عند الاستلام'
        }
    ];

    return (
        <section className="bg-[#0a0a0a] py-16">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-800 hover:border-blue-500 transition-all group"
                            dir="rtl"
                        >
                            <div className="bg-blue-500/10 p-4 rounded-full mb-4 group-hover:bg-blue-500/20 transition-colors">
                                <feature.icon className="text-blue-400" size={32} />
                            </div>
                            <h3 className="text-white font-bold text-xl mb-2">{feature.title}</h3>
                            <p className="text-gray-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;