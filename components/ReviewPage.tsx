
import React from 'react';
import { Connection, PassengerData } from '../types';

interface ReviewPageProps {
  connection: Connection;
  passenger: PassengerData;
  payment: string;
  price: number;
  onNext: () => void;
}

const ReviewPage: React.FC<ReviewPageProps> = ({ connection, passenger, payment, price, onNext }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <h1 className="text-2xl font-bold">Bitte überprüfen Sie Ihre Buchung</h1>

      <section className="bg-white border rounded shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center">
             <div className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center mr-4">📱</div>
             <div>
               <h3 className="font-bold">Super Sparpreis, 2. Kl.</h3>
               <p className="text-xs text-gray-500">Einfache Fahrt</p>
             </div>
          </div>
          <div className="text-xl font-bold">{price.toFixed(2).replace('.', ',')} €</div>
        </div>

        <div className="p-6">
          <h4 className="text-sm font-bold text-gray-500 mb-4">Ihr Reiseplan am {connection.departureTime}</h4>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline space-x-4">
              <span className="text-xl font-bold">{connection.departureTime} – {connection.arrivalTime}</span>
              <span className="text-gray-500 text-xs">| {connection.duration}</span>
            </div>
            <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded font-bold">{connection.trains[0]}</div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            {connection.departureStation} → {connection.arrivalStation}
          </div>
        </div>
      </section>

      <section className="bg-white border rounded p-6 shadow-sm">
        <h3 className="font-bold mb-6">Ihre Angaben</h3>
        <div className="space-y-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            <div className="text-sm">
              <div className="font-bold">{passenger.salutation} {passenger.firstName} {passenger.lastName}</div>
              <div className="text-gray-500">{passenger.email}</div>
            </div>
          </div>
          <div className="flex items-center border-t pt-4 border-gray-100">
            <svg className="w-5 h-5 mr-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
            <div className="text-sm flex justify-between w-full items-center">
              <span className="font-bold">{payment}</span>
              <button className="text-red-600 font-bold flex items-center">Ändern <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg></button>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col items-end space-y-4">
        <div className="text-3xl font-bold">{price.toFixed(2).replace('.', ',')} €</div>
        <button onClick={onNext} className="db-red text-white font-bold px-20 py-4 rounded-md text-xl shadow-lg hover:bg-red-700 active:scale-95 transition-all">
          Zahlungspflichtig buchen
        </button>
      </div>
    </div>
  );
};

export default ReviewPage;
