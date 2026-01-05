
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  birthday: string;
  isLoggedIn: boolean;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  service: string;
  branch: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface DentalRecord {
  date: string;
  procedure: string;
  dentist: string;
  notes: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
}

export type Branch = 'Kasarani' | 'Kamakis' | 'Eldoret';
