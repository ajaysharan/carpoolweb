import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useHero } from "../context/HeroContext";
import AxiosHelper from "../helper/AxiosHelper";
import Toast from "../components/ui/Toast";

const Contact: React.FC = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error" | "info">(
    "success"
  );
  const [contactInfo, setContactInfo] = useState<any>(null);
  const { setHeroContent } = useHero();
  const [isGoogleMap, setIsGoogleMap] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const displayToast = (
    message: string,
    type: "success" | "error" | "info" = "success"
  ) => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,  
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await AxiosHelper.postData("/enquirySubmit", formData);
      displayToast(
        response?.data?.message || "Form submitted successfully!",
        "success"
      );
      setFormData({ name: "", email: "", subject: "", phone: "", message: "" });
    } catch (error: any) {
      displayToast(
        error?.response?.data?.message || "Submission failed.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    setHeroContent({
      heading: "Get in Touch",
      subtitle:
        "Have questions about RideShare? We're here to help. Reach out to our team and we'll get back to you as soon as possible.",
    });
    const fetchContactSettings = async () => {
      try {
        const response = await AxiosHelper.getData("/settings/1");
        setContactInfo(response?.data || {});
        console.log("final Result", response.data);
      } catch (error) {
        console.error("Failed to load contact settings:", error);
      }
    };
    fetchContactSettings();
  }, [setHeroContent]);
  return (
    <section className="py-16 bg-white">
      {showToast && (
        <Toast
          message={toastMessage}
          type={toastType}
          onClose={() => setShowToast(false)}
        />
      )}

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto ">
        {/* Left Column - Contact Info */}
        <div className="md:col-span-1 space-y-6">
          {/* Email */}
          <div className="bg-gradient-to-t from-blue-600 to-blue-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black mb-1">
                  Email Us
                </h3>
                <p className="text-black text-sm">
                  {contactInfo?.email || "Loading..."}
                </p>
                <p className="text-black text-sm">
                  {contactInfo?.application_name || "Loading..."}
                </p>
              </div>
            </div>
          </div>
          {/* Phone */}
          <div className="bg-gradient-to-t from-blue-500 to-blue-200  rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Call Us
                </h3>
                <p className="text-black text-sm">
                  {contactInfo?.whatsapp_mobile || "Loading..."}
                </p>
                <p className="text-black text-sm">
                  {contactInfo?.phone || "Loading..."}
                </p>
                <p className="text-black text-xs">Mon - Fri, 9am - 6pm IST</p>
              </div>
            </div>
          </div>
          {/* Address */}
          <div className="bg-gradient-to-t from-blue-500 to-blue-200  rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 p-4 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                <MapPin className="w-7 h-7 " />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  Visit Us
                </h3>
                <p className="text-black text-sm whitespace-pre-line">
                  {contactInfo?.corporate_address || "Loading..."}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Right Column - Contact Form */}
        <div className="md:col-span-2">
          <div className="  shadow-xl rounded-2xl p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name & Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition duration-200"
                  />
                </div>
                 <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition duration-200"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Subject of your message"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition duration-200"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  maxLength={10}
                  minLength={10}
                  title="Please enter exactly 10 digits"
                  placeholder="Enter 10-digit phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition duration-200"
                />
              </div>
              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition duration-200"
                ></textarea>
              </div>
              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 text-white bg-indigo-600 hover:bg-indigo-700 transition duration-200 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" >
                {loading ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* Map Section */}
      <div className="mt-16">
        <div className="relative w-full">
          <div className="relative w-full h-full overflow-hidden">
            {isGoogleMap ? (
              <iframe
                className="h-[60vh] w-full"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.4321788509955!2d-122.4194154846821!3d37.77492977975952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c2fba5243%3A0x4d6c9bfc8f8d0e6c!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1633647890659!5m2!1sen!2sus"
                title="Google Maps"
                allowFullScreen
                loading="eager"
              />
            ) : (
              <iframe
                className="h-[60vh] w-full"
                src="https://satellites.pro/Jodhpur_map.Rajasthan.India"
                title="Satellite Map"
                allowFullScreen
                loading="eager"
              />
            )}
          </div>

          {/* Toggle Buttons */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex overflow-hidden rounded-bl-lg rounded-br-lg z-10">
            <button
              className={`outline-none py-2 px-5 lg:px-10 rounded-bl-2xl font-semibold border border-gray-300 text-sm lg:text-lg tracking-wide ${
                isGoogleMap
                  ? "bg-[#173F63] text-white"
                  : "bg-white text-[#173F63]"
              }`}
              onClick={() => setIsGoogleMap(true)}
            >
              Google Map
            </button>
            <button
              className={`outline-none py-2 px-5 lg:px-10 rounded-br-2xl font-semibold border text-sm lg:text-lg tracking-wide ${
                !isGoogleMap
                  ? "bg-[#173F63] text-white"
                  : "bg-white text-[#173F63]"
              }`}
              onClick={() => setIsGoogleMap(false)}
            >
              Satellite Map
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
