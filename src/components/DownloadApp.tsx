import React from 'react';
import { ChevronRight } from 'lucide-react';

interface DownloadAppProps {
  onDownloadClick: () => void;
}

const DownloadApp: React.FC<DownloadAppProps> = ({ onDownloadClick }) => {
  return (
    <section id="download\" className="section bg-gradient-to-b from-white to-primary/5 overflow-hidden relative">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Download Our App For The <span className="text-primary">Full Experience</span></h2>
            <p className="text-gray-600 mb-8">
              Get the RideShare app on your phone for the best experience. Access rides on the go, receive real-time notifications, and manage your trips with ease.
            </p>
            
            {/* Features List */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">Instant notifications for ride updates</span>
              </li>
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">Live tracking with interactive maps</span>
              </li>
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">Simplified booking process with saved preferences</span>
              </li>
              <li className="flex items-start">
                <ChevronRight className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" />
                <span className="text-gray-700">Offline access to tickets and driver details</span>
              </li>
            </ul>
            
            {/* Download Buttons */}
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onDownloadClick} 
                className="flex items-center justify-center gap-2 bg-black text-white py-3 px-6 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.0405 19.319C16.0781 20.2398 15.0508 20.1522 14.062 19.8021C13.0088 19.4388 12.0415 19.4242 10.9351 19.8021C9.5239 20.2981 8.79099 20.1688 7.92032 19.319C3.574 14.8569 4.24033 8.06769 9.16531 7.95312C10.6181 8.01099 11.6152 8.71874 12.4536 8.77661C13.6904 8.59228 14.8686 7.8699 16.214 8.00579C17.8722 8.18428 19.0894 8.86555 19.8519 10.0875C16.3982 12.0089 17.1607 16.3698 20.3535 17.5483C19.7837 18.2021 19.1354 18.8397 17.0376 19.319L17.0405 19.319Z" fill="currentColor"/>
                  <path d="M12.3372 7.95312C12.2042 5.95037 13.7968 4.25879 15.7095 4.08029C16.0493 6.43616 13.8263 8.21362 12.3372 7.95312Z" fill="currentColor"/>
                </svg>
                <div className="text-left">
                  <p className="text-xs font-light">Download on the</p>
                  <p className="text-xl font-semibold leading-tight">App Store</p>
                </div>
              </button>
              
              <button 
                onClick={onDownloadClick}
                className="flex items-center justify-center gap-2 bg-black text-white py-3 px-6 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.7033 11.0945L7.26428 5.65544C7.17964 5.57077 7.1117 5.46989 7.06484 5.35893C7.01798 5.24798 6.99317 5.12903 6.99188 5.00864C6.99058 4.88825 7.01282 4.76874 7.05726 4.65673C7.10169 4.54472 7.16743 4.44231 7.25022 4.35575C7.33301 4.26919 7.43287 4.19912 7.54354 4.15006C7.65421 4.10099 7.77365 4.07382 7.89425 4.07019C8.01485 4.06657 8.1358 4.08657 8.24946 4.12908C8.36312 4.17159 8.46792 4.23572 8.5575 4.31731L14.7483 10.5081C14.8351 10.5949 14.9042 10.698 14.9518 10.8114C14.9994 10.9247 15.0246 11.0462 15.0259 11.1693C15.0273 11.2923 15.0048 11.3144 14.9596 11.4289C14.9143 11.5435 14.8472 11.6483 14.7621 11.7371L8.55166 17.9621C8.46228 18.0515 8.35547 18.1225 8.23916 18.1708C8.12285 18.2191 7.99831 18.2436 7.87362 18.2427C7.74893 18.2418 7.62482 18.2156 7.50935 18.1657C7.39387 18.1158 7.28824 18.0434 7.20032 17.9529C7.1124 17.8624 7.04299 17.7549 6.99679 17.6382C6.95058 17.5215 6.92859 17.3967 6.93219 17.272C6.93579 17.1474 6.96489 17.0243 7.01777 16.9105C7.07064 16.7968 7.14616 16.6943 7.24012 16.6099L12.7033 11.0945Z" fill="currentColor"/>
                </svg>
                <div className="text-left">
                  <p className="text-xs font-light">GET IT ON</p>
                  <p className="text-xl font-semibold leading-tight">Google Play</p>
                </div>
              </button>
            </div>
          </div>
          
          {/* App Screenshots */}
          <div className="order-1 md:order-2 relative h-[500px]">
            {/* Phone Frame 1 */}
            <div className="absolute left-1/2 -translate-x-1/2 transform rotate-[-8deg] w-[220px] h-[450px] bg-white rounded-[36px] shadow-xl border-8 border-gray-800 z-10 overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/3856043/pexels-photo-3856043.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="RideShare App" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Phone Frame 2 */}
            <div className="absolute left-1/2 top-10 -translate-x-1/3 transform rotate-[8deg] w-[220px] h-[450px] bg-white rounded-[36px] shadow-xl border-8 border-gray-800 overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/7709020/pexels-photo-7709020.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="RideShare App" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/2"></div>
    </section>
  );
};

export default DownloadApp;