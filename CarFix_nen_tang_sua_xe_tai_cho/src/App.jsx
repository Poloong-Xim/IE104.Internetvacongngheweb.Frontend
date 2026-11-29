import React, { useState } from 'react';
import { DEFAULT_GARAGE, INITIAL_ORDER } from './data/mockData';
import Header from '../components/Header';
import Nav from '../components/nav';
import Footer from '../components/Footer';
import TimCuuHo from '../components/tim_cuu_ho';
import DatDichVu from '../components/dat_dich_vu';
import DonCuaToi from '../components/don_cua_toi';
import GaraTho from '../components/gara_tho';
import BangGia from '../components/bang';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedGarage, setSelectedGarage] = useState(DEFAULT_GARAGE);
  const [currentOrder, setCurrentOrder] = useState(INITIAL_ORDER);
  const [activeOrderCount, setActiveOrderCount] = useState(1);
  const [isNavCollapsed, setIsNavCollapsed] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGarage = (garage) => {
    setSelectedGarage(garage);
    setCurrentScreen('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmOrder = (order) => {
    setCurrentOrder(order);
    setActiveOrderCount(1);
    setCurrentScreen('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelOrder = () => {
    setActiveOrderCount(0);
  };

  return (
    <div className="app-shell">
      <Header
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        activeOrderCount={activeOrderCount}
        onToggleCollapse={() => setIsNavCollapsed((prev) => !prev)}
      />

      <Nav
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        activeOrderCount={activeOrderCount}
        isCollapsed={isNavCollapsed}
        onToggleCollapse={() => setIsNavCollapsed((prev) => !prev)}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      <div className={`app-content ${isNavCollapsed ? 'app-content--collapsed' : ''}`}>
        <main className="app-main">
          {currentScreen === 'home' && (
            <TimCuuHo
              onSelectGarage={handleSelectGarage}
              onNavigate={handleNavigate}
            />
          )}

          {currentScreen === 'booking' && (
            <DatDichVu
              selectedGarage={selectedGarage}
              onConfirmOrder={handleConfirmOrder}
              onNavigate={handleNavigate}
              onBackToHome={() => handleNavigate('home')}
            />
          )}

          {currentScreen === 'tracking' && (
            <DonCuaToi
              order={currentOrder}
              onNavigate={handleNavigate}
              onCancelOrder={handleCancelOrder}
            />
          )}

          {currentScreen === 'mechanic' && (
            <GaraTho onNavigate={handleNavigate} />
          )}

          {currentScreen === 'pricing' && (
            <BangGia onNavigate={handleNavigate} />
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
