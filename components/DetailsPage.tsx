
import React from 'react';
import { Connection } from '../types';

interface DetailsPageProps {
  connection: Connection;
  onSelect: () => void;
  onBack: () => void;
}

const DetailsPage: React.FC<DetailsPageProps> = ({ connection, onSelect, onBack }) => {
  return (
    <div className="space-y-6">
       <button onClick={onBack} className="text-gray-600 flex items-center hover:text-black mb-4">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
        Zurück zur Übersicht
      </button>

      <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden flex flex-col md:flex-row">
        <div className="flex-grow p-8">
          <div className="flex items-baseline space-x-4 mb-8">
            <span className="text-3xl font-bold">{connection.departureTime} – {connection.arrivalTime}</span>
            <span className="text-gray-500">| {connection.duration}</span>
          </div>

          <h2 className="text-xl font-bold mb-8">Reiseplan</h2>

          <div className="relative pl-8">
            <div className="absolute left-1.5 top-2 bottom-2 w-1 bg-gray-400"></div>
            
            <div className="relative mb-12">
               <div className="absolute -left-8 top-1 w-4 h-4 rounded-full border-2 border-gray-400 bg-white z-10"></div>
               <div className="flex justify-between items-start">
                 <div>
                   <div className="font-bold text-lg">{connection.departureTime} <span className="ml-4">{connection.departureStation}</span></div>
                   <div className="flex space-x-2 mt-4">
                     <span className="bg-gray-100 text-xs px-3 py-1 rounded border border-gray-200">Beförderer</span>
                     <span className="bg-gray-100 text-xs px-3 py-1 rounded border border-gray-200">Bordbistro</span>
                     <span className="bg-gray-100 text-xs px-3 py-1 rounded border border-gray-200">WLAN</span>
                   </div>
                 </div>
                 <div className="bg-blue-900 text-white text-xs px-2 py-1 rounded font-bold">Gl. 19</div>
               </div>

               <div className="mt-8 bg-gray-900 text-white p-4 rounded flex items-center space-x-4">
                 <div className="font-bold">{connection.trains[0]}</div>
                 <div className="text-sm opacity-80">nach Berlin Gesundbrunnen</div>
               </div>
               
               <div className="mt-4 space-y-2 text-sm">
                 <div className="text-gray-700 flex items-center"><svg className="w-4 h-4 mr-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" /></svg> Sitzplätze nicht mehr reservierbar</div>
                 <div className="text-red-600 flex items-center"><svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" /></svg> Verspätung aus vorheriger Fahrt</div>
               </div>
            </div>

            <div className="relative">
               <div className="absolute -left-8 top-1 w-4 h-4 rounded-full border-2 border-gray-400 bg-white z-10"></div>
               <div className="flex justify-between items-start">
                 <div className="font-bold text-lg">{connection.arrivalTime} <span className="ml-4">{connection.arrivalStation}</span></div>
                 <div className="bg-blue-900 text-white text-xs px-2 py-1 rounded font-bold">Gl. 5</div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 md:w-80 border-l border-gray-200 p-8 flex flex-col justify-start">
          <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">Einfache Fahrt</div>
          <div className="text-3xl font-bold mb-8">{connection.price.toFixed(2).replace('.', ',')} €</div>
          
          <button 
            onClick={onSelect}
            className="db-red text-white font-bold py-3 rounded hover:bg-red-700 w-full mb-4"
          >
            Zur Angebotsauswahl
          </button>
          
          <div className="mt-auto pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="flex items-center">Reise merken <svg className="w-4 h-4 ml-1 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></span>
              <div className="w-10 h-5 bg-gray-300 rounded-full relative"><div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5 shadow"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
