import React, { useState, useEffect } from "react";
import { Menu, X, MapPin, ChevronDown } from "lucide-react";
import { useScrollPosition } from "../hooks/useScrollPosition";
import { Link } from "react-router-dom";
import AxiosHelper from "../helper/AxiosHelper";

interface NavbarProps {
  onDownloadClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onDownloadClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [settings, setSettings] = useState<any>(null);
  const scrollPosition = useScrollPosition();
  const isScrolled = scrollPosition > 20;

  // Close menu when resizing to larger screen
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
  window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await AxiosHelper.getData("/settings/1");
        setSettings(response?.data || {});
        console.log("final Result", response.data);
      } catch (error) {
        console.error("Failed to load contact settings:", error);
      }
    };
    fetchSettings();
  }, []);
console.log("settings",settings)
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5" }`} >
      <div className="container-custom">
        <div className="flex items-center justify-between">         
          <div className="flex items-center">
            <div className="flex items-center justify-center w-[150px]  bg-primary text-white mr-2">           
              <img
                src={settings?.logo || "/logo.png"}
                alt="Logo"
                className="w-full"
              />
            </div>         
          </div>
        {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary font-medium transition-colors" >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-primary font-medium transition-colors">
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-primary font-medium transition-colors">
              Contact
            </Link>
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-primary font-medium transition-colors">
                More{" "}
                <ChevronDown
                  size={16}
                  className="ml-1 transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  to="/safety"
                  className="block px-4 py-2 text-gray-700 hover:bg-primary hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}>
                  Safety
                </Link>
                <Link
                  to="/terms"
                  className="block px-4 py-2 text-gray-700 hover:bg-primary hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}>
                  Terms & Conditions
                </Link>
                <Link
                  to="/privacy"
                  className="block px-4 py-2 text-gray-700 hover:bg-primary hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}>
                  Privacy Policy
                </Link>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
          <button onClick={onDownloadClick} className="btn btn-primary">
                Download App
              </button>        
          </div>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-40 transition-transform duration-300 transform ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } pt-20`}>
        <nav className="flex flex-col px-6 py-4 space-y-4">
          <a  href="#features"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)}  >
            Features
          </a>
          <a  href="#how-it-works"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)}>
            How It Works
          </a>
          <a href="#testimonials"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)}>
            Testimonials
          </a>
          <a href="#"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)} >
            About Us
          </a>
          <a href="#"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)}>
            Contact
          </a>
          <a  href="#"
            className="text-gray-700 hover:text-primary text-lg font-medium py-2 border-b border-gray-100"
            onClick={() => setIsMenuOpen(false)} >
            FAQ
          </a>
          <button
            onClick={() => {
              onDownloadClick();
              setIsMenuOpen(false); }}
            className="btn btn-primary mt-4">
            Download App
          </button>
        </nav>
      </div>
    </header>
  );
};
export default Navbar;
