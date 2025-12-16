import React from "react";
import {
  Shield,
  Clock4,
  CreditCard,
  MapPin,
  Headphones,
  FileBadge,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    title: "بیمه کامل و جامع",
    description:
      "تمامی خودروهای ما دارای پوشش بیمه کامل هستند تا شما با آرامش خاطر رانندگی کنید.",
    icon: <Shield className="w-8 h-8" />,
  },
  {
    title: "پشتیبانی ۲۴/۷",
    description:
      "پشتیبانی تمام‌وقت مشتریان و امداد جاده‌ای، در هر لحظه که به ما نیاز داشته باشید.",
    icon: <Clock4 className="w-8 h-8" />,
  },
  {
    title: "پرداخت آسان و امن",
    description: "پرداخت آنلاین ایمن با درگاه‌های متنوع و تأیید فوری رزرو.",
    icon: <CreditCard className="w-8 h-8" />,
  },
  {
    title: "شعب متعدد در سراسر کشور",
    description:
      "خودروی خود را در هر یک از بیش از ۵۰ ایستگاه منتخب ما در سراسر کشور تحویل گرفته یا عودت دهید.",
    icon: <MapPin className="w-8 h-8" />,
  },
  {
    title: "مشاوره تخصصی",
    description:
      "تیم مجرب ما آماده است تا شما را در انتخاب ایده‌آل‌ترین خودرو متناسب با نیازتان همراهی کند.",
    icon: <Headphones className="w-8 h-8" />,
  },
  {
    title: "کیفیت تضمین شده",
    description:
      "تمامی خودروها به‌طور منظم سرویس شده و بالاترین استانداردهای کیفی ما را برآورده می‌کنند.",
    icon: <FileBadge className="w-8 h-8" />,
  },
  {
    title: "اعتمادِ هزاران مشتری",
    description:
      "به جمع بیش از ۱۰۰,۰۰۰ مشتری راضی بپیوندید که برای نیازهای جابه‌جایی خود به ما اعتماد کرده‌اند.",
    icon: <Users className="w-8 h-8" />,
  },
  {
    title: "رزرو آنی و سریع",
    description:
      "تنها با چند کلیک خودروی خود را رزرو کنید و تاییدیه آن را بلافاصله از طریق ایمیل دریافت نمایید.",
    icon: <Zap className="w-8 h-8" />,
  },
];

const Features = () => {
  return (
    <section className="py-16 bg-gray-100 px-4 sm:px-6 lg:px-28">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="sm:text-4xl text-3xl font-bold text-gray-800 mb-4 hero-reveal">
          چرا ما بهترین انتخاب هستیم؟
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg hero-reveal">
          ما متعهد هستیم تا با ارائه خدمات ممتاز و رویکردی مشتری‌مدار، بهترین
          تجربه اجاره خودرو را برای شما رقم بزنیم
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col bg-white items-center text-center border border-gray-300 rounded-lg p-6 shadow-sm hover:shadow-md transform hover:-translate-y-2 transition duration-300 reveal-y"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500 mb-4 text-white">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
