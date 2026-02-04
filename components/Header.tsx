
import React from 'react';
import { View } from '../types';
import ShieldIcon from './icons/ShieldIcon';
import MapIcon from './icons/MapIcon';
import DocumentPlusIcon from './icons/DocumentPlusIcon';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const navButtonClasses = "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200";
  const activeClasses = "bg-blue-600 text-white";
  const inactiveClasses = "bg-gray-700 hover:bg-gray-600 text-gray-200";

  return (
    <header className="bg-gray-800 shadow-md sticky top-0 z-10">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <ShieldIcon className="h-8 w-8 text-blue-400" />
            <span className="ml-3 text-xl font-bold text-white">Aegis Shield</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setView('form')}
              className={`${navButtonClasses} ${currentView === 'form' ? activeClasses : inactiveClasses}`}
            >
              <DocumentPlusIcon className="h-5 w-5" />
              <span>Submit Report</span>
            </button>
            <button
              onClick={() => setView('map')}
              className={`${navButtonClasses} ${currentView === 'map' ? activeClasses : inactiveClasses}`}
            >
              <MapIcon className="h-5 w-5" />
              <span>Hotspot Map</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
