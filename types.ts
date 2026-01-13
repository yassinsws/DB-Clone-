
export enum View {
  SEARCH = 'SEARCH',
  RESULTS = 'RESULTS',
  DETAILS = 'DETAILS',
  OFFERS = 'OFFERS',
  LOGIN = 'LOGIN',
  CUSTOMER_DATA = 'CUSTOMER_DATA',
  PAYMENT = 'PAYMENT',
  REVIEW = 'REVIEW',
  SUCCESS = 'SUCCESS'
}

export interface Connection {
  id: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  changes: number;
  price: number;
  trains: string[];
  departureStation: string;
  arrivalStation: string;
  isFull?: boolean;
  isDelayed?: boolean;
}

export interface SearchParams {
  start: string;
  destination: string;
  date: string;
  time: string;
  onlyDirect: boolean;
  bike: boolean;
  dTicket: boolean;
}

export interface PassengerData {
  salutation: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  isLoggedIn: boolean;
}
