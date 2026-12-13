import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
export const portfolio = {  name: 'Asim Tabrez',
  role: 'QA Engineer • Manual Testing • Automation Testing • API Testing • Frontend Developer',
  phone: '+91 6206976517',
  email: 'asimtabrez22@gmail.com',
  location: 'Kishanganj, Bihar - 855108',
  linkedin: 'https://in.linkedin.com/in/asim-tabrez-6a0274284',
  github: 'https://github.com/Asiimtabrez?tab=repositories',
  facebook: 'https://www.facebook.com/share/1Z7sEYy1gU/',
  instagram: 'https://www.instagram.com/asim_tabrez?stkn=Y25tZXh1cDJpMXdj',
  whatsapp: 'https://wa.me/916206976517',}
