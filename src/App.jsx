import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnimatedLayout from './components/AnimatedLayout';
import WhatsAppFloat from './components/WhatsAppFloat';
import Analytics from './components/Analytics';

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
import GrilleTarifairePage from './pages/GrilleTarifairePage';
import MotFondateursPage from './pages/MotFondateursPage';
import AtelierPage from './pages/AtelierPage';

// Translation provider
import { TranslationProvider } from './hooks/useTranslation.jsx';

function App() {
  return (
    <TranslationProvider>
      <Router>
        <Analytics />
        <div className="App relative min-h-screen">
          <Routes>
            <Route element={<AnimatedLayout />}>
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
              <Route path="/grille-tarifaire" element={<GrilleTarifairePage />} />
              <Route path="/mot-des-fondateurs" element={<MotFondateursPage />} />
              <Route path="/atelier" element={<AtelierPage />} />
              <Route path="/questions" element={<QuestionsPage />} />
              <Route path="/nous-contacter" element={<ContactSimplePage />} />
            </Route>
          </Routes>
          <WhatsAppFloat />
        </div>
      </Router>
    </TranslationProvider>
  );
}

export default App;