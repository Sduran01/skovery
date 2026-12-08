export type AppointmentStatus = 'confirmed' | 'cancelled' | 'no-show' | 'completed';

export interface Guest {
  id: string;
  name: string;
  services: Array<{id: string, service: string, price: number, quantity: number, duration: number}>;
  taggedClient?: {
    id: string;
    name: string;
    username: string;
    phone: string;
    email: string;
  };
}

export interface Appointment {
  id: string;
  clientName: string;
  clientAvatar?: string;
  clientImage?: string;
  service: string;
  price: number;
  startTime: string;
  endTime: string;
  date: Date;
  status: AppointmentStatus;
  tags?: string[];
  notes?: string;
  phone?: string;
  email?: string;
  clientNotes?: string;
  guests?: Guest[];
}

export interface ClientAnalyticsData {
  totalRevenue: number;
  showRate: number;
  cancellationRate: number;
  totalAppointments: number;
  completedCount: number;
  cancelledCount: number;
  noShowCount: number;
}
