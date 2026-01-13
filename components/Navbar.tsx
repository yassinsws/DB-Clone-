
import React from 'react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const isSearch = currentView === View.SEARCH || currentView === View.SUCCESS;

  const steps = [
    { label: 'Hinfahrt', views: [View.RESULTS, View.DETAILS], target: View.RESULTS },
    { label: 'Angebote', views: [View.OFFERS], target: View.OFFERS },
    { label: 'Kundendaten', views: [View.CUSTOMER_DATA], target: View.CUSTOMER_DATA },
    { label: 'Zahlung', views: [View.PAYMENT], target: View.PAYMENT },
    { label: 'Prüfen', views: [View.REVIEW], target: View.REVIEW },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-8">
          <div 
            className="db-red p-2 text-white font-bold text-2xl cursor-pointer" 
            onClick={() => onNavigate(View.SEARCH)}
          >
            DB
          </div>
          
          {!isSearch && (
            <nav className="hidden md:flex items-center">
              {steps.map((step, idx) => {
                const isActive = step.views.includes(currentView);
                const isCompleted = steps.slice(0, idx).some(s => s.views.includes(currentView)) || 
                                    steps.slice(idx + 1).some(s => s.views.includes(currentView));
                const currentIdx = steps.findIndex(s => s.views.includes(currentView));
                const completed = idx < currentIdx;

                return (
                  <React.Fragment key={step.label}>
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full mb-1 flex items-center justify-center border-2 
                        ${isActive ? 'border-black bg-white ring-2 ring-inset ring-black' : 
                          completed ? 'bg-green-600 border-green-600' : 'bg-white border-gray-300'}`}>
                        {completed && <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
                        {isActive && <div className="w-1.5 h-1.5 bg-black rounded-full"></div>}
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-black' : 'text-gray-400'}`}>
                        {step.label}
                      </span>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className={`w-12 h-[2px] mx-2 -mt-4 ${idx < currentIdx ? 'bg-green-600' : 'bg-gray-300'}`}></div>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          )}
        </div>

        {!isSearch && (
          <button 
            onClick={() => onNavigate(View.SEARCH)}
            className="text-gray-600 flex items-center hover:text-red-600 text-sm font-medium"
          >
            Abbrechen <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
