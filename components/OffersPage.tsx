
import React, { useState } from 'react';
import { Connection } from '../types';

interface OffersPageProps {
  connection: Connection;
  upgrades: { firstClass: boolean; bahnCard: boolean; seatReservation: boolean };
  onUpgradeToggle: (key: 'firstClass' | 'bahnCard' | 'seatReservation') => void;
  totalPrice: number;
  onSelect: () => void;
  onBack: () => void;
}

const OffersPage: React.FC<OffersPageProps> = ({ 
  connection, 
  upgrades, 
  onUpgradeToggle, 
  totalPrice, 
  onSelect, 
  onBack 
}) => {
  const [selectedBaseOffer, setSelectedBaseOffer] = useState<string>('Super Sparpreis');

  const baseOffers = [
    {
      name: 'Super Sparpreis',
      price: connection.price,
      features: [
        { label: 'Zugbindung', included: false },
        { label: 'Stornierung ausgeschlossen', included: false },
        { label: 'Kein City-Ticket', included: false },
      ]
    },
    {
      name: 'Sparpreis',
      price: connection.price + 7.00,
      features: [
        { label: 'Zugbindung', included: false },
        { label: 'Stornierung vor 1. Geltungstag kostenpflichtig', included: true },
        { label: 'Kein City-Ticket', included: false },
      ]
    },
    {
      name: 'Flexpreis',
      price: connection.price + 128.61,
      features: [
        { label: 'Freie Zugwahl', included: true },
        { label: 'Stornierung vor 1. Geltungstag kostenfrei', included: true },
        { label: 'City-Ticket inklusive', included: true },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-32">
      <div className="bg-gray-700 text-white -mx-4 px-4 py-2 flex items-center justify-between text-sm">
        <div className="flex space-x-4">
          <span>← {connection.departureStation} – {connection.arrivalStation}</span>
          <span>1 Person (27-64 Jahre)</span>
        </div>
        <button className="flex items-center underline">Anfrage ändern</button>
      </div>

      <h1 className="text-2xl font-bold">Angebotsauswahl</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {baseOffers.map(offer => (
          <div 
            key={offer.name} 
            className={`bg-white rounded border-2 flex flex-col h-full transition-all ${selectedBaseOffer === offer.name ? 'border-red-600 shadow-lg' : 'border-transparent shadow-sm'}`}
          >
            <div className="p-4 border-b border-gray-100 flex justify-between items-start">
               <div className={`text-white text-lg font-bold p-1.5 rounded leading-none ${upgrades.firstClass ? 'bg-black' : 'bg-green-700'}`}>
                 {upgrades.firstClass ? '1' : '2'}<span className="text-[10px] block font-normal uppercase">Kl.</span>
               </div>
               <div className="text-right">
                  <div className="text-[10px] text-gray-400 uppercase font-bold">Einfache Fahrt</div>
                  <div className="text-xl font-bold">{offer.price.toFixed(2).replace('.', ',')} €</div>
               </div>
            </div>
            <div className="p-4 flex-grow flex flex-col">
              <h3 className="font-bold text-lg mb-4">{offer.name}</h3>
              <ul className="text-xs space-y-3 flex-grow">
                {offer.features.map((f, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center mr-2 flex-shrink-0 mt-0.5 ${f.included ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {f.included ? <CheckIcon /> : <DotIcon />}
                    </div>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100">
               <button 
                 onClick={() => setSelectedBaseOffer(offer.name)}
                 className={`w-full py-2 rounded font-bold text-sm transition-colors ${selectedBaseOffer === offer.name ? 'bg-gray-100 text-gray-400' : 'bg-white border border-gray-300 text-gray-800 hover:bg-gray-100'}`}
               >
                 {selectedBaseOffer === offer.name ? 'Ausgewählt' : 'Auswählen'}
               </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold">Angebotsoptionen</h2>
        <div className="space-y-3">
           <OptionRow 
             active={upgrades.firstClass}
             onToggle={() => onUpgradeToggle('firstClass')}
             label="1. Klasse Upgrade" 
             price="10,00 €" 
             features={["Mehr Platz und Komfort", "Service am Platz (im ICE)"]} 
           />
           <OptionRow 
             active={upgrades.bahnCard}
             onToggle={() => onUpgradeToggle('bahnCard')}
             label="Probe BahnCard 25, 2. Klasse" 
             price="19,90 €" 
             features={["25% Rabatt auf Spar- und Flexpreise", "Bei diesem Ticket 7,00 € sparen"]} 
           />
        </div>

        <h2 className="text-xl font-bold">Reservierungen</h2>
        <OptionRow 
          active={upgrades.seatReservation}
          onToggle={() => onUpgradeToggle('seatReservation')}
          label="Sitzplatzreservierung" 
          price="1 Platz 5,50 €" 
        />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="max-w-6xl mx-auto flex items-end justify-between">
           <button onClick={onBack} className="flex items-center text-red-600 font-bold hover:underline mb-2">
             <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
             Zurück
           </button>
           <div className="flex items-end space-x-12">
             <div className="text-right">
               <div className="text-sm text-gray-500">Gesamtpreis <span className="text-[10px]">inkl. MwSt.</span></div>
               <div className="text-4xl font-bold">{totalPrice.toFixed(2).replace('.', ',')} €</div>
               <div className="flex items-center justify-end mt-1 text-[10px] text-gray-400">
                 <span className="font-bold text-blue-800 mr-1">PayPal</span> Bezahlen Sie nach 30 Tagen.
               </div>
             </div>
             <button onClick={onSelect} className="db-red text-white font-bold px-16 py-4 rounded-md text-xl hover:bg-red-700 shadow-lg">
               Weiter
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const OptionRow = ({ active, onToggle, label, price, features = [] }: any) => (
  <div 
    onClick={onToggle}
    className={`bg-white border rounded p-4 flex items-start group transition-all cursor-pointer ${active ? 'border-red-600 ring-1 ring-red-600' : 'border-gray-200 hover:border-gray-400'}`}
  >
     <div className={`w-6 h-6 border-2 rounded mr-4 mt-1 flex items-center justify-center ${active ? 'border-red-600 bg-red-600' : 'border-gray-300'}`}>
       {active && <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>}
     </div>
     <div className="flex-grow">
       <div className="font-bold flex justify-between">
         {label} <span className="text-gray-500 font-normal">{price}</span>
       </div>
       {features.map((f: string, i: number) => (
         <div key={i} className="flex items-center text-[11px] text-gray-600 mt-1">
           <svg className="w-3 h-3 mr-1 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
           {f}
         </div>
       ))}
     </div>
  </div>
);

const CheckIcon = () => <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>;
const DotIcon = () => <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>;

export default OffersPage;
