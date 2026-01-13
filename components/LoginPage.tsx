
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string) => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('carolin.bulka@gmx.de');

  return (
    <div className="max-w-md mx-auto py-12">
      <button onClick={onBack} className="flex items-center text-red-600 font-bold mb-6 hover:underline">
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
        Zurück
      </button>

      <div className="bg-white p-10 rounded shadow-xl border border-gray-200 text-center">
        <div className="db-red p-2 text-white font-bold text-2xl inline-block mb-8">DB</div>
        <h1 className="text-3xl font-bold mb-2">Einloggen oder registrieren</h1>
        <div className="w-16 h-1 bg-red-600 mx-auto mb-8"></div>
        
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Bei Registrierung <span className="font-bold">vor Oktober 2021</span> ist Ihr Benutzername nicht zwingend eine E-Mail-Adresse.
        </p>

        <div className="relative mb-4">
          <label className="text-[10px] text-gray-500 absolute top-2 left-4">Benutzername</label>
          <input 
            type="text" 
            className="w-full pt-6 pb-2 px-4 bg-gray-50 border-2 border-blue-400 rounded outline-none font-medium"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="absolute right-3 top-6 flex items-center space-x-2">
             <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zM7 7a3 3 0 116 0v2H7V7z"/></svg>
             <button className="text-gray-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></button>
          </div>
        </div>

        <button className="text-red-600 text-sm font-bold block text-left mb-8 hover:underline">
          › Login-Daten vergessen?
        </button>

        <button 
          onClick={() => onLogin(email)}
          className="w-full db-red text-white font-bold py-4 rounded-md text-lg hover:bg-red-700 shadow-md transition-all active:scale-95"
        >
          Einloggen/Registrieren
        </button>

        <p className="text-[10px] text-gray-500 mt-6 px-4">
          Hinweis: Es gelten unsere <span className="underline">Kundenkonto-Nutzungsbedingungen</span>.
        </p>
      </div>

      <div className="mt-8 bg-gray-100 p-6 rounded text-center text-xs text-gray-600 leading-relaxed">
        Der Schutz Ihrer persönlichen Daten ist uns wichtig. Alle Daten werden sicher übertragen und sind dank moderner Verschlüsselungstechnologie vor externen Zugriffen geschützt.
      </div>
    </div>
  );
};

export default LoginPage;
