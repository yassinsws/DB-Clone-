
import React, { useState } from 'react';
import { PassengerData } from '../types';

interface CustomerDataPageProps {
  data: PassengerData;
  onUpdate: (data: PassengerData) => void;
  onNext: () => void;
  onLogin: () => void;
  price: number;
}

const CustomerDataPage: React.FC<CustomerDataPageProps> = ({ data, onUpdate, onNext, onLogin, price }) => {
  const [showGuestForm, setShowGuestForm] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-32">
      <h1 className="text-2xl font-bold">Wie möchten Sie fortfahren?</h1>
      
      {!data.isLoggedIn ? (
        <div className="space-y-4">
          <div onClick={onLogin} className="bg-white p-6 rounded border border-gray-200 shadow-sm cursor-pointer hover:border-red-600 transition-all group">
            <div className="flex items-start">
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 mr-4 mt-1 group-hover:border-red-600"></div>
              <div>
                <h3 className="font-bold text-lg">Einloggen oder registrieren</h3>
                <p className="text-gray-600 text-sm mt-1">Sie haben bereits ein Kundenkonto oder möchten ein neues anlegen?</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded border border-gray-200 shadow-sm overflow-hidden">
            <div onClick={() => setShowGuestForm(!showGuestForm)} className="p-6 cursor-pointer flex items-start">
               <div className={`w-6 h-6 rounded-full border-2 mr-4 mt-1 flex items-center justify-center ${showGuestForm ? 'border-red-600 bg-red-600' : 'border-gray-300'}`}>
                 {showGuestForm && <div className="w-2 h-2 rounded-full bg-white"></div>}
               </div>
               <div>
                 <h3 className="font-bold text-lg">Ohne Anmeldung</h3>
                 <p className="text-gray-600 text-sm mt-1">Sie möchten ohne Anmeldung fortfahren?</p>
               </div>
            </div>

            {showGuestForm && (
              <div className="px-16 pb-8 pt-4 space-y-6 border-t border-gray-50">
                 <h4 className="font-bold">Daten für die Buchung:</h4>
                 <div className="grid grid-cols-2 gap-4">
                    <input 
                      placeholder="Vorname*" 
                      className="p-3 bg-gray-100 border-b-2 border-gray-300 outline-none focus:border-red-600"
                      value={data.firstName}
                      onChange={e => onUpdate({...data, firstName: e.target.value})}
                    />
                    <input 
                      placeholder="Nachname*" 
                      className="p-3 bg-gray-100 border-b-2 border-gray-300 outline-none focus:border-red-600"
                      value={data.lastName}
                      onChange={e => onUpdate({...data, lastName: e.target.value})}
                    />
                    <input 
                      placeholder="E-Mail-Adresse*" 
                      className="col-span-2 p-3 bg-gray-100 border-b-2 border-gray-300 outline-none focus:border-red-600"
                      value={data.email}
                      onChange={e => onUpdate({...data, email: e.target.value})}
                    />
                 </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white p-8 rounded border border-gray-200 shadow-sm">
             <div className="flex items-center text-green-700 font-bold mb-6">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                Angemeldet
             </div>
             <div className="space-y-2 text-sm">
                <div className="text-gray-500 text-[10px] font-bold uppercase">Name</div>
                <div className="font-medium">{data.salutation} {data.firstName} {data.lastName}</div>
                <div className="pt-4 text-gray-500 text-[10px] font-bold uppercase">E-Mail-Adresse</div>
                <div className="font-medium">{data.email}</div>
             </div>
          </div>

          <div className="space-y-4">
             <h2 className="text-xl font-bold">Für wen buchen Sie?</h2>
             <div className="bg-white p-6 rounded border-2 border-red-600 shadow-sm flex items-center">
                <div className="w-6 h-6 rounded-full border-[6px] border-red-600 mr-4"></div>
                <span className="font-bold text-lg">Für mich buchen</span>
             </div>
             <div className="bg-white p-6 rounded border border-gray-200 shadow-sm flex items-center opacity-60">
                <div className="w-6 h-6 rounded-full border-2 border-gray-300 mr-4"></div>
                <span className="font-bold text-lg">Für eine andere Person buchen</span>
             </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 z-40">
        <div className="max-w-6xl mx-auto flex items-end justify-between">
           <button onClick={() => window.history.back()} className="text-red-600 font-bold hover:underline mb-2">Zurück</button>
           <div className="flex items-end space-x-12">
             <div className="text-right">
               <div className="text-sm text-gray-500">Gesamtpreis</div>
               <div className="text-4xl font-bold">{price.toFixed(2).replace('.', ',')} €</div>
             </div>
             <button 
               onClick={onNext}
               disabled={(!data.isLoggedIn && !data.firstName) || (data.isLoggedIn === false && !showGuestForm)}
               className="db-red text-white font-bold px-20 py-4 rounded-md text-xl shadow-lg disabled:opacity-30"
             >
               Weiter
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDataPage;
