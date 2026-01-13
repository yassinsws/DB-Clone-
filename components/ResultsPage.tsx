
import React from 'react';
import { Connection, SearchParams } from '../types';

interface ResultsPageProps {
  searchParams: SearchParams;
  connections: Connection[];
  onSelect: (conn: Connection) => void;
  onDetails: (conn: Connection) => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ searchParams, connections, onSelect, onDetails }) => {
  return (
    <div>
      <div className="db-dark text-white p-4 rounded mb-8 flex justify-between items-center text-sm">
        <div className="flex space-x-6">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            {searchParams.start} – {searchParams.destination}
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            1 Person (27-64 Jahre)
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            keine Ermäßigung
          </div>
        </div>
        <button className="flex items-center text-white hover:opacity-80">
          Anfrage ändern 
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-6">Einfache Fahrt <span className="text-gray-500 font-normal">{searchParams.date}</span></h1>
      
      <button className="flex items-center text-red-600 mb-6 font-medium">
        Frühere Verbindungen <svg className="w-4 h-4 ml-1 transform rotate-[-90deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
      </button>

      <div className="space-y-4">
        {connections.map(conn => (
          <div key={conn.id} className="bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col md:flex-row">
            <div className="flex-grow p-6">
              <div className="flex items-baseline space-x-4 mb-2">
                <span className="text-2xl font-bold">{conn.departureTime} – {conn.arrivalTime}</span>
                <span className="text-gray-500 text-sm">| {conn.duration}</span>
                {conn.changes > 0 && <span className="text-gray-500 text-sm">| {conn.changes} Umstieg</span>}
              </div>
              
              <div className="flex space-x-1 mb-4">
                {conn.trains.map((t, i) => (
                  <div key={i} className="bg-gray-700 text-white text-[10px] px-2 py-0.5 rounded font-bold">{t}</div>
                ))}
              </div>

              <div className="text-xs text-gray-500 space-y-1">
                <div>{conn.departureStation}</div>
                <div>{conn.arrivalStation}</div>
                {conn.isFull && <div className="text-red-600 flex items-center mt-2"><svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" /></svg> Sitzplätze ausgebucht (2. Klasse)</div>}
                {conn.isDelayed && <div className="text-gray-700 flex items-center font-medium mt-1"><svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" /></svg> Es liegen Meldungen vor.</div>}
              </div>

              <button 
                onClick={() => onDetails(conn)}
                className="mt-6 text-sm flex items-center text-gray-700 hover:text-black font-medium"
              >
                Details <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
              </button>
            </div>

            <div className="bg-gray-50 md:w-64 border-l border-gray-200 flex flex-col justify-center items-center p-6 text-center">
              <div className="text-xs text-gray-500">ab</div>
              <div className="text-2xl font-bold">{conn.price.toFixed(2).replace('.', ',')} €</div>
              <button 
                onClick={() => onSelect(conn)}
                className="db-red text-white font-bold px-10 py-2 rounded mt-4 hover:bg-red-700 w-full"
              >
                Weiter
              </button>
              <button className="mt-4 text-xs text-red-600 flex items-center hover:underline">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" /></svg>
                Rückfahrt hinzufügen
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsPage;
