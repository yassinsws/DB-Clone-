
import React, { useState } from 'react';
import { SearchParams } from '../types';

interface SearchPageProps {
  onSearch: (params: SearchParams) => void;
  initialParams: SearchParams;
}

const SearchPage: React.FC<SearchPageProps> = ({ onSearch, initialParams }) => {
  const [params, setParams] = useState(initialParams);
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <div className="space-y-8 relative">
      <div className="bg-white p-6 rounded shadow-lg border border-gray-200">
        <h1 className="text-xl font-bold mb-6 flex justify-between items-center border-b-2 border-red-600 pb-2 w-fit">
          Verbindung suchen
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative group">
            <label className="text-[10px] text-gray-500 absolute top-1 left-10">Start</label>
            <input 
              type="text" 
              className="w-full pt-5 pb-2 pl-10 pr-3 bg-gray-50 border-b-2 border-gray-300 focus:border-red-600 outline-none uppercase font-bold text-lg"
              value={params.start}
              onChange={e => setParams({...params, start: e.target.value})}
            />
          </div>
          <div className="md:col-span-1 flex justify-center">
            <button className="p-2 border border-gray-300 rounded-full bg-white shadow-sm">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
            </button>
          </div>
          <div className="md:col-span-5 relative">
            <label className="text-[10px] text-gray-500 absolute top-1 left-3">Ziel</label>
            <input 
              type="text" 
              className="w-full pt-5 pb-2 px-3 bg-gray-50 border-b-2 border-gray-300 focus:border-red-600 outline-none font-bold text-lg"
              value={params.destination}
              onChange={e => setParams({...params, destination: e.target.value})}
            />
          </div>
          <div className="md:col-span-1">
            <button 
              onClick={() => onSearch(params)}
              className="bg-[#600] text-white font-bold w-full py-4 rounded hover:bg-red-900 shadow-md"
            >
              Suchen
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 bg-slate-100 -mx-6 px-6 pb-6">
           <div className="flex flex-wrap gap-x-12 gap-y-4 text-sm text-gray-700">
             <div className="flex items-center space-x-3">
               <span className="font-medium">Schnellste Verbindungen anzeigen</span>
               <Toggle checked />
             </div>
             <div className="flex items-center space-x-3">
               <span className="font-medium">Nur Direktverbindungen</span>
               <Toggle checked={params.onlyDirect} onToggle={() => setParams({...params, onlyDirect: !params.onlyDirect})} />
             </div>
             <div className="flex items-center space-x-3">
               <span className="font-medium">Fahrradmitnahme möglich</span>
               <Toggle checked={params.bike} onToggle={() => setParams({...params, bike: !params.bike})} />
             </div>
             <div className="flex items-center space-x-3 w-full">
               <span className="font-medium">Nur D-Ticket-Verbindungen</span>
               <Toggle checked={params.dTicket} onToggle={() => setParams({...params, dTicket: !params.dTicket})} />
             </div>
           </div>
           <button className="mt-4 text-red-600 text-xs flex items-center hover:underline">
             <svg className="w-3 h-3 mr-1 transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
             Hinweis für Inhaber:innen des Deutschland-Tickets
           </button>
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ checked = false, onToggle }: { checked?: boolean, onToggle?: () => void }) => (
  <div 
    onClick={onToggle}
    className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${checked ? 'bg-green-700' : 'bg-gray-500'}`}
  >
    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${checked ? 'right-0.5' : 'left-0.5'}`}></div>
  </div>
);

export default SearchPage;
