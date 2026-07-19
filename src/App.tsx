import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AIAssistantPage from './pages/AIAssistantPage';

function App() {
  const [page, setPage] = useState<string>('home');

  const navigate = (newPage: string) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return page === 'assistant' ? (
    <AIAssistantPage onNavigate={navigate} />
  ) : (
    <HomePage currentPage={page} onNavigate={navigate} />
  );
}

export default App;
