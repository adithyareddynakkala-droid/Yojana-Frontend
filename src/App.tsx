import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import AIAssistantPage from './pages/AIAssistantPage';
import AllSchemesPage from './pages/AllSchemesPage';

function App() {
  const [page, setPage] = useState<string>('home');

  const navigate = (newPage: string) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <>
      {page === 'assistant' && <AIAssistantPage onNavigate={navigate} />}
      {page === 'all-schemes' && <AllSchemesPage onNavigate={navigate} />}
      {page !== 'assistant' && page !== 'all-schemes' && (
        <HomePage currentPage={page} onNavigate={navigate} />
      )}
    </>
  );
}

export default App;
