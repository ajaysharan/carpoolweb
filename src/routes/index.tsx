import { RouteObject } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import About from '../pages/About';
import Safety from '../pages/Safety';
import Terms from '../pages/Terms';
import Contact from '../pages/Contact';
import Privacy from '../pages/Privacy';

const routes = (displayToast: (msg: string, type?: 'success' | 'error' | 'info') => void): RouteObject[] => [
  {
    path: '/',
    element: <Layout onDownloadClick={() => {
        // displayToast('Taking you to download page!', 'info');
        window.open('https://your-app-download-url.com', '_blank'); // or use window.open for new tab
      }} />,
    children: [
      { index: true, element: <Home onGetStartedClick={() => displayToast('Get started clicked!', 'success')} /> },
      { path: 'about', element: <About /> },
      { path: 'safety', element: <Safety /> },
      { path: 'terms', element: <Terms /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Privacy /> }
    ]
  }
];

export default routes;
