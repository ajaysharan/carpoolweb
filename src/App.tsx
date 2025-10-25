import { useState } from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import Toast from './components/ui/Toast';
import routes from './routes';

const AppRoutes = ({ displayToast }: { displayToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) => {
  const element = useRoutes(routes(displayToast));
  return element;
};

function App() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success');

  const displayToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  

  return (
    <Router>
      <AppRoutes displayToast={displayToast} />
      {showToast && (
        <Toast 
          message={toastMessage} 
          type={toastType} 
          onClose={() => setShowToast(false)} 
        />
      )}
    </Router>
  );
}

export default App;
