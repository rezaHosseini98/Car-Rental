import React from "react";
import { useState } from "react";
import { Button } from "@mui/material";
import { Car, Menu, X, LogIn } from "lucide-react";
import { Link } from "react-router-dom";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-elegant sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className=" flex justify-between items-center h-16  ">
          {/* Mobile menu button */}
          <div className="md:hidden  ">
            <Button
              variant="ghost"
              size="small"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
          {/* Logo */}
          <Link to="/" className="flex items-center  gap-x-2  text-gray-800 ">
            <Car className="h-8 w-8" />
            <span className="text-xl font-bold">اجاره خودرو</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-700 transition-colors"
            >
              صفحه نخست
            </Link>
            <Link
              to="#"
              className="text-gray-700 hover:text-blue-700 transition-colors"
            >
              خودرو
            </Link>
            <Link
              to="#"
              className="text-gray-700 hover:text-blue-700 transition-colors"
            >
              درباره ما
            </Link>
            <Link
              to="#"
              className="text-gray-700 hover:text-blue-700 transition-colors"
            >
              ارتباط با ما
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-x-4">
            <Link
              to="/login"
              className="py-1 px-2 flex items-center gap-2 rounded-sm transition duration-300 hover:bg-gray-200"
            >
              <LogIn className="h-4 w-4" />
              <span>ورود</span>
            </Link>
            <Link
              to="/register"
              className="rounded-sm py-1 px-3 transition duration-300 bg-blue-500 text-white hover:bg-blue-700"
            >
              ثبت نام
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                to="/"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                صفحه نخست
              </Link>
              <Link
                to=""
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                خودرو
              </Link>
              <Link
                to=""
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                درباره ما
              </Link>
              <Link
                to=""
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                ارتباط با ما
              </Link>
            </div>
            <div className="flex items-center gap-x-4 pb-5">
              <Link to="/login">
                <Button variant="ghost" size="small">
                  <LogIn className="h-4 w-4 mr-2" /> ورود
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="contained" size="small">
                  ثبت نام
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;
