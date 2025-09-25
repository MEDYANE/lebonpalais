import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import HomePage from './pages/HomePage';
import ProcessPage from './pages/ProcessPage';
import ProductPage from './pages/ProductPage';
import RecipePage from './pages/RecipePage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

// Translation provider
import { TranslationProvider } from './hooks/useTranslation.jsx';

function App() {
  return (
    <TranslationProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/processus" element={<ProcessPage />} />
            <Route path="/produit" element={<ProductPage />} />
            <Route path="/recettes" element={<RecipePage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
      </Router>
    </TranslationProvider>
  );
}

export default App;