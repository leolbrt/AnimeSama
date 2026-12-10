import './App.css';
import { Routes, Route } from 'react-router';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './Pages/HomePage';
import CataloguePage from './Pages/CataloguePage.jsx';
import PlanningPage from './Pages/PlanningPage.jsx';
import APropos from './Pages/APropos.jsx';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue" element={<CataloguePage />} />
        <Route path="/planning" element={<PlanningPage   />} />
        <Route path="/apropos" element={<APropos />} />
      </Routes>
      <Footer />
    </>
  );
}