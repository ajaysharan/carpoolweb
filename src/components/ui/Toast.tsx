import React, { useEffect, useState } from 'react';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Fade in
    setTimeout(() => {
      setIsVisible(true);
    }, 100);
    
    // Start closing timer
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Allow animation to complete before removing
      setTimeout(() => {
        onClose();
      }, 300);
    }, 4700);
    
    return () => clearTimeout(timer);
  }, [onClose]);
  
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-error" />;
      case 'info':
        return <Info className="w-5 h-5 text-primary" />;
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };
  
  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-success/10 border-success/20';
      case 'error':
        return 'bg-error/10 border-error/20';
      case 'info':
        return 'bg-primary/10 border-primary/20';
      default:
        return 'bg-primary/10 border-primary/20';
    }
  };
  
  return (
    <div 
      className={`fixed top-20 left-1/2 transform -translate-x-1/2 max-w-md w-[90%] z-50 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      <div className={`flex items-center p-4 rounded-lg shadow-lg border ${getBgColor()}`}>
        <div className="flex-shrink-0 mr-3">
          {getIcon()}
        </div>
        <div className="flex-grow text-gray-800">
          {message}
        </div>
        <button 
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }} 
          className="flex-shrink-0 ml-3 text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default Toast;