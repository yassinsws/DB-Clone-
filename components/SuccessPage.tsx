
import React from 'react';

const SuccessPage: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 bg-white p-12 rounded-xl shadow-2xl border border-green-100">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
      </div>
      <h1 className="text-3xl font-bold text-gray-900">Vielen Dank für Ihre Buchung!</h1>
      <p className="text-gray-600">Ihr Ticket wurde erfolgreich gebucht und an Ihre E-Mail-Adresse versendet.</p>
      
      <div className="bg-gray-50 p-8 rounded-lg border-2 border-dashed border-gray-200 inline-block">
        <div className="w-48 h-48 bg-white border border-gray-200 flex items-center justify-center mx-auto mb-4">
           {/* Simulated QR Code */}
           <div className="grid grid-cols-6 gap-1 w-40 h-40">
             {Array.from({length: 36}).map((_, i) => (
               <div key={i} className={`w-full h-full ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}></div>
             ))}
           </div>
        </div>
        <div className="text-xs font-mono text-gray-400">AUFTRAGSNUMMER: DB-7X9K2P</div>
      </div>

      <div className="pt-8">
        <button 
          onClick={onReset}
          className="db-red text-white font-bold px-12 py-3 rounded-md hover:bg-red-700"
        >
          Neue Suche starten
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
