
import React, { useState, useMemo } from 'react';
import { View, Connection, SearchParams, PassengerData } from './types';
import SearchPage from './components/SearchPage';
import ResultsPage from './components/ResultsPage';
import DetailsPage from './components/DetailsPage';
import OffersPage from './components/OffersPage';
import LoginPage from './components/LoginPage';
import CustomerDataPage from './components/CustomerDataPage';
import PaymentPage from './components/PaymentPage';
import ReviewPage from './components/ReviewPage';
import SuccessPage from './components/SuccessPage';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.SEARCH);
  const [searchParams, setSearchParams] = useState<SearchParams>({
    start: 'MÜNCHEN',
    destination: 'Berlin Hbf',
    date: 'So. 11. Jan. 2026',
    time: '16:43',
    onlyDirect: false,
    bike: false,
    dTicket: false
  });
  
  const [selectedConnection, setSelectedConnection] = useState<Connection | null>(null);
  const [upgrades, setUpgrades] = useState({
    firstClass: false,
    bahnCard: false,
    seatReservation: false
  });

  const [passenger, setPassenger] = useState<PassengerData>({
    salutation: '',
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    isLoggedIn: false
  });
  const [paymentMethod, setPaymentMethod] = useState<string>('PayPal');

  const totalPrice = useMemo(() => {
    let price = selectedConnection?.price || 0;
    if (upgrades.firstClass) price += 10.00;
    if (upgrades.bahnCard) price += 19.90;
    if (upgrades.seatReservation) price += 5.50;
    return price;
  }, [selectedConnection, upgrades]);

  const connections = useMemo(() => {
    const results: Connection[] = [];
    const baseHour = parseInt(searchParams.time.split(':')[0]) || 12;
    for (let i = 0; i < 5; i++) {
      const depH = (baseHour + i) % 24;
      const arrH = (depH + 4 + (i % 2)) % 24;
      if (searchParams.onlyDirect && i % 2 !== 0) continue;
      results.push({
        id: `conn-${i}`,
        departureTime: `${depH.toString().padStart(2, '0')}:11`,
        arrivalTime: `${arrH.toString().padStart(2, '0')}:${(5 + i * 7) % 60}`,
        duration: `${4 + (i % 2)}h ${5 + i * 5}min`,
        changes: i % 2 === 0 ? 0 : 1,
        price: searchParams.dTicket ? 0 : (27.99 + (i * 15)),
        trains: i % 2 === 0 ? ['ICE 702'] : ['ICE 522', 'ICE 782'],
        departureStation: searchParams.start,
        arrivalStation: searchParams.destination,
        isFull: i === 0,
        isDelayed: i === 0
      });
    }
    return results;
  }, [searchParams]);

  const navigateTo = (view: View) => setCurrentView(view);

  const handleLogin = (email: string) => {
    setPassenger({
      salutation: 'Frau',
      title: '',
      firstName: 'Carolin',
      lastName: 'Bulka',
      email: email,
      isLoggedIn: true
    });
    navigateTo(View.CUSTOMER_DATA);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f0f3f5]">
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      
      <main className="flex-grow container mx-auto max-w-6xl px-4 py-8">
        {currentView === View.SEARCH && (
          <SearchPage 
            onSearch={(p) => { setSearchParams(p); navigateTo(View.RESULTS); }} 
            initialParams={searchParams} 
          />
        )}
        
        {currentView === View.RESULTS && (
          <ResultsPage 
            searchParams={searchParams} 
            connections={connections} 
            onSelect={(c) => { setSelectedConnection(c); navigateTo(View.OFFERS); }}
            onDetails={(c) => { setSelectedConnection(c); navigateTo(View.DETAILS); }}
          />
        )}

        {currentView === View.OFFERS && selectedConnection && (
          <OffersPage 
            connection={selectedConnection} 
            upgrades={upgrades}
            onUpgradeToggle={(key) => setUpgrades(prev => ({...prev, [key]: !prev[key]}))}
            totalPrice={totalPrice}
            onSelect={() => navigateTo(View.CUSTOMER_DATA)}
            onBack={() => navigateTo(View.RESULTS)}
          />
        )}

        {currentView === View.LOGIN && (
          <LoginPage onLogin={handleLogin} onBack={() => navigateTo(View.CUSTOMER_DATA)} />
        )}

        {currentView === View.CUSTOMER_DATA && (
          <CustomerDataPage 
            data={passenger}
            onUpdate={setPassenger}
            onNext={() => navigateTo(View.PAYMENT)}
            onLogin={() => navigateTo(View.LOGIN)}
            price={totalPrice}
          />
        )}

        {currentView === View.PAYMENT && (
          <PaymentPage 
            selected={paymentMethod}
            onSelect={setPaymentMethod}
            onNext={() => navigateTo(View.REVIEW)}
            isLoggedIn={passenger.isLoggedIn}
          />
        )}

        {currentView === View.REVIEW && selectedConnection && (
          <ReviewPage 
            connection={selectedConnection}
            passenger={passenger}
            payment={paymentMethod}
            price={totalPrice}
            onNext={() => navigateTo(View.SUCCESS)}
          />
        )}

        {currentView === View.SUCCESS && (
          <SuccessPage onReset={() => navigateTo(View.SEARCH)} />
        )}
      </main>
    </div>
  );
};

export default App;
