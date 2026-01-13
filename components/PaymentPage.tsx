
import React from 'react';

interface PaymentPageProps {
  selected: string;
  onSelect: (val: string) => void;
  onNext: () => void;
  isLoggedIn: boolean;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ selected, onSelect, onNext, isLoggedIn }) => {
  const methods = [
    { name: 'PayPal', icon: '🅿️', subtitle: 'Bevorzugt', isPreferred: true },
    { 
      name: isLoggedIn ? 'SEPA-Lastschrift DE89 •••• 8005' : 'SEPA-Lastschrift', 
      icon: '🏦', 
      disabled: !isLoggedIn, 
      error: !isLoggedIn ? 'Die Zahlung per Lastschrift ist beim Buchen ohne Login nicht möglich.' : null,
      subtitle: isLoggedIn ? 'Volksbank Stuttgart' : null
    },
    { name: 'Apple Pay', icon: '🍏' },
    { name: 'Kreditkarte', icon: '💳' },
    { name: 'Bonvoyo', icon: '🅱️' }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <h1 className="text-2xl font-bold">Wie möchten Sie zahlen?</h1>
      
      <div className="space-y-3">
        {methods.map(m => (
          <div 
            key={m.name}
            className={`bg-white rounded border p-5 flex flex-col transition-all ${m.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
            onClick={() => !m.disabled && onSelect(m.name)}
          >
            <div className="flex items-center">
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${selected === m.name ? 'border-red-600' : 'border-gray-300'}`}>
                {selected === m.name && <div className="w-3 h-3 rounded-full bg-red-600"></div>}
              </div>
              <span className="text-xl mr-3">{m.icon}</span>
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="font-bold text-gray-800">{m.name}</span>
                  {m.isPreferred && <span className="ml-3 bg-green-700 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase">Bevorzugt</span>}
                </div>
                {m.subtitle && <span className="text-xs text-gray-500 mt-1">{m.subtitle}</span>}
              </div>
            </div>
            {m.error && <p className="text-red-600 text-[10px] mt-2 ml-10 font-bold">⚠️ {m.error}</p>}
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-8">
        <button onClick={onNext} className="db-red text-white font-bold px-12 py-3 rounded text-lg shadow-lg">
          Zusammenfassung
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;
