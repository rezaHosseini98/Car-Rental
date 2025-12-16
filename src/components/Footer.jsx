import React from "react";
import { Link } from "react-router-dom";
import {
  Car,
  Facebook,
  Twitter,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <Link to="/" className="flex items-center gap-x-2">
            <Car className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold">اجاره خودرو</span>
          </Link>
          <p className="leading-relaxed my-4">
            شریک قابل اعتماد شما در اجاره خودروهای لوکس. با خودروهای باکیفیت و
            خدمات استثنایی ما، لذت و آزادی در جاده را تجربه کنید
          </p>
          <div className="flex gap-4 mt-2">
            <Facebook className="hover:text-white cursor-pointer" />
            <Twitter className="hover:text-white cursor-pointer" />
            <Instagram className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">لینک‌های پرکاربرد</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                صفحه نخست
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                خودرو
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                درباره ما
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                ارتباط با ما
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                شرایط و ضوابط
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">خدمات</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                خودروهای اقتصادی
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                خودروهای لوکس
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                خودروهای شاسی‌بلند و وانت‌ها
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                خودروهای برقی
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                اجاره بلندمدت خودرو
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">ارتباط با ما</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <Phone className="text-blue-400 w-5 h-5" />
              ۱۲۳۴۵۶
            </li>
            <li className="flex items-center gap-2">
              <Mail className="text-blue-400 w-5 h-5" /> info@autorent.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="text-blue-400 w-5 h-5" /> تهران خیابان تهران
              طبقه ۲۵
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-sm flex flex-col sm:flex-row justify-between items-center text-gray-500">
        <p>
          &copy; {new Date().getFullYear()}کلیه حقوق های مادی و معنوی برای اجاره
          خودرو محفوظ می باشد
        </p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <a href="#" className="hover:underline">
            قوانین حریم خصوصی
          </a>
          <a href="#" className="hover:underline">
            شرایط خدمات
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
