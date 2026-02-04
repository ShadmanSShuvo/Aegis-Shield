
import React, { useState } from 'react';
import Header from './components/Header';
import ReportForm from './components/ReportForm';
import MapView from './components/MapView';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('form');

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header currentView={currentView} setView={setCurrentView} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'form' && <ReportForm />}
        {currentView === 'map' && <MapView />}
      </main>
      <footer className="text-center py-4 text-gray-500 text-xs">
        <p>Aegis Shield &copy; 2025. Your anonymity is our priority.</p>
        <p className="mt-1">This tool does not provide legal advice. Consult a professional for legal matters.</p>
      </footer>
    </div>
  );
};

export default App;
