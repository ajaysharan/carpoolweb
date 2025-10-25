
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Herobg from './Herobg';
import { useHero } from '../context/HeroContext';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  onDownloadClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ onDownloadClick }) => {
  const location = useLocation();
  const showHero = ['/about', '/home','/contact', '/safety', '/terms', '/privacy'].includes(location.pathname); // control where it shows
  const { heading, subtitle } = useHero();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onDownloadClick={onDownloadClick} />
      <main className="pt-24">
        {showHero && <Herobg Heading={heading} subtitle={subtitle} />}
        <Outlet />
      </main>
      <Footer />

      {/* Floating Download Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => onDownloadClick()}
          className="btn btn-primary shadow-glow flex items-center space-x-2 animate-pulse-slow"
        >
          <span className="hidden sm:inline">Download App</span>
          <span className="sm:hidden">📱</span>
        </button>
      </div>
    </div>
  );
};

export default Layout;
