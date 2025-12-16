import React, { useEffect } from "react";
import { MapPin } from "lucide-react";
import { Calendar } from "lucide-react";
import { Clock } from "lucide-react";
import { Search } from "lucide-react";
import DatePicker from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

//Scroll Reveal
import ScrollReveal from "scrollreveal";

const Hero = () => {
  useEffect(() => {
    ScrollReveal().reveal(".hero-reveal", {
      distance: "50px",
      duration: 1000,
      easing: "ease-in-out",
      origin: "right",
      reset: false,
    });
  }, []);

  useEffect(() => {
    ScrollReveal().reveal(".head-reveal", {
      scale: 0.85,
      distance: "0px",
      duration: 1500,
      easing: "ease-in-out",
      reset: false,
    });
  }, []);

  useEffect(() => {
    ScrollReveal().reveal(".reveal-y", {
      origin: "bottom",
      distance: "100px",
      duration: 1500,
      interval: 200,
      easing: "ease-in-out",
      reset: false,
    });
  }, []);

  return (
    <section className=" bg-gradient-to-bl from-blue-500 to-blue-700 text-white sm:py-28 py-16 px-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold mb-4 hero-reveal">
        اجاره خودرو <span className="text-yellow-400">آسان تر </span> از همیشه
      </h1>
      <p className="text-lg sm:text-xl mb-12 text-gray-200 hero-reveal">
        تجربه‌ای متفاوت از اجاره خودرو با قیمت‌های رقابتی، رزرو آنلاین، تحویل
        سریع، سفر مطمئن
      </p>

      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-4 items-end text-black hero-reveal">
        {/* Pickup Location */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <MapPin className="w-5 h-5" /> <span>محل تحویل</span>
          </label>
          <select className=" w-full max-w-full p-2 border border-gray-300 rounded cursor-pointer ">
            <option>انتخاب شهر</option>
            <option>تهران</option>
            <option>تبریز</option>
            <option>اصفهان</option>
          </select>
        </div>

        {/* Pickup Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Calendar className="w-5 h-5" /> <span>تاریخ تحویل</span>
          </label>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            inputClass="w-full p-2 border border-gray-300 rounded cursor-pointer"
            placeholder="روز/ماه/سال"
          />
        </div>

        {/* Pickup Time */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Clock className="w-5 h-5" /> <span>زمان تحویل</span>
          </label>
          <DatePicker
            disableDayPicker
            format="HH:mm"
            plugins={[<TimePicker hideSeconds />]}
            calendar={persian}
            locale={persian_fa}
            inputClass="w-full p-2 border border-gray-300 rounded cursor-pointer"
            placeholder="--:--"
          />
        </div>

        {/* Return Date */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
            <Calendar className="w-5 h-5" /> <span>تاریخ برگشت</span>
          </label>
          <DatePicker
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            inputClass="w-full p-2 border border-gray-300 rounded cursor-pointer"
            placeholder="روز/ماه/سال"
          />
        </div>

        {/* Button */}
        <div>
          <button className="flex items-center justify-center gap-2 w-full cursor-pointer bg-blue-500 text-white p-2 rounded hover:bg-blue-700 transition duration-300">
            <Search className="w-5 h-5" /> <span>جستجو خودرو</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-16 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-white hero-reveal">
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">۵۰۰+</h2>
          <p className="sm:text-lg text-gray-200">خودروهای لوکس</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">۵۰+</h2>
          <p className="sm:text-lg text-gray-200">شهر فعال</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">۲۴/۷</h2>
          <p className="sm:text-lg text-gray-200">پشتیبانی</p>
        </div>
        <div>
          <h2 className="sm:text-4xl text-3xl font-bold">۹۹٪</h2>
          <p className="sm:text-lg text-gray-200">رضایت مشتریان</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
