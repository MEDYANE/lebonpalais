import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import ProductLanding from './pages/ProductLanding';
import BresaolaPage from './pages/BresaolaPage';
import CecinaPage from './pages/CecinaPage';
import ChorizoPage from './pages/ChorizoPage';
import JambonParmePage from './pages/JambonParmePage';
import JambonSerranoPage from './pages/JambonSerranoPage';
import SaucissonSecPage from './pages/SaucissonSecPage';
import ViandeGrisonsPage from './pages/ViandeGrisonsPage';
import BaconPage from './pages/BaconPage';
import HistoirePage from './pages/HistoirePage';
import ProcessusPage from './pages/ProcessusPage';
import AProposPage from './pages/AProposPage';
import QuestionsPage from './pages/QuestionsPage';
import ContactSimplePage from './pages/ContactSimplePage';
import HomePage from './pages/HomePage';
import ProcessPage from './pages/ProcessPage';
import ProductPage from './pages/ProductPage';
import RecipePage from './pages/RecipePage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';
import Test2Page from './pages/Test2Page';

// Translation provider
import { TranslationProvider } from './hooks/useTranslation.jsx';

function App() {
  return (
    <TranslationProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<ProductLanding />} />
            <Route path="/produit/bresaola" element={<BresaolaPage />} />
            <Route path="/produit/cecina" element={<CecinaPage />} />
            <Route path="/produit/chorizo" element={<ChorizoPage />} />
            <Route path="/produit/jambon-parme" element={<JambonParmePage />} />
            <Route path="/produit/jambon-serrano" element={<JambonSerranoPage />} />
            <Route path="/produit/saucisson-sec" element={<SaucissonSecPage />} />
            <Route path="/produit/viande-grisons" element={<ViandeGrisonsPage />} />
            <Route path="/produit/bacon" element={<BaconPage />} />
            <Route path="/a-propos" element={<AProposPage />} />
            <Route path="/notre-histoire" element={<HistoirePage />} />
            <Route path="/notre-processus" element={<ProcessusPage />} />
            <Route path="/questions" element={<QuestionsPage />} />
            <Route path="/nous-contacter" element={<ContactSimplePage />} />
            <Route path="/histoire" element={<HomePage />} />
            <Route path="/processus" element={<ProcessPage />} />
            <Route path="/produit" element={<ProductPage />} />
            <Route path="/recettes" element={<RecipePage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/test2" element={<Test2Page />} />
          </Routes>
        </div>
      </Router>
    </TranslationProvider>
  );
}

export default App;