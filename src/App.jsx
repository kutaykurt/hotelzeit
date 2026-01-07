import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import HotelDetail from './pages/HotelDetail';
import Favorites from './pages/Favorites';
import './styles/globals.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/suche" element={<Search />} />
            <Route path="/hotel/:id" element={<HotelDetail />} />
            <Route path="/favoriten" element={<Favorites />} />
            <Route path="/profil" element={<div className="container" style={{ padding: '100px' }}>Profil-Bereich (Demo)</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
