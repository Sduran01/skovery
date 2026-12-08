// Two-Column Fixed Appointment Layout Component
// This demonstrates the new simplified appointment rendering logic

import { ImageWithFallback } from './figma/ImageWithFallback';

interface Appointment {
  id: string;
  clientName: string;
  clientAvatar: string;
  clientImage?: string;
  service: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  tags?: string[];
  guests?: any[];
}

interface TwoColumnAppointmentsProps {
  appointments: Appointment[];
  isDarkMode: boolean;
  onAppointmentClick: (apt: Appointment) => void;
}

export function TwoColumnAppointments({ appointments, isDarkMode, onAppointmentClick }: TwoColumnAppointmentsProps) {
  const FIXED_APPOINTMENT_HEIGHT = 70; // Fixed height for all appointments
  const COLUMN_GAP = 8; // Gap between columns
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'border-l-green-600 bg-green-50';
      case 'confirmed': return 'border-l-sky-400 bg-sky-50';
      case 'cancelled': return 'border-l-red-500 bg-red-50';
      case 'no-show': return 'border-l-red-500 bg-red-50';
      default: return 'border-l-gray-400 bg-gray-50';
    }
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'confirmed': return 'bg-sky-100 text-sky-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      case 'no-show': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  const timeToMinutes = (timeStr: string) => {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let hour = hours;
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
    return hour * 60 + (minutes || 0);
  };
  
  // Sort appointments by start time
  const sortedAppointments = [...appointments].sort((a, b) => 
    timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  );
  
  return (
    <div className="absolute inset-0 px-2">
      {/* Two-column grid */}
      <div className="relative h-full" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: `${COLUMN_GAP}px` }}>
        {sortedAppointments.map((apt, index) => {
          const startMinutes = timeToMinutes(apt.startTime);
          const topPosition = (startMinutes - 720) * 1.6; // 720 = 12:00 PM in minutes, 1.6px per minute
          const columnIndex = index % 2; // Alternate between 0 and 1
          
          return (
            <div
              key={apt.id}
              onClick={() => onAppointmentClick(apt)}
              className={`absolute cursor-pointer rounded-lg shadow-md hover:shadow-lg transition-all duration-200 border-l-4 ${getStatusColor(apt.status)}`}
              style={{
                top: `${topPosition}px`,
                height: `${FIXED_APPOINTMENT_HEIGHT}px`,
                left: columnIndex === 0 ? '0' : `calc(50% + ${COLUMN_GAP / 2}px)`,
                width: columnIndex === 0 ? `calc(50% - ${COLUMN_GAP / 2}px)` : `calc(50% - ${COLUMN_GAP / 2}px)`,
              }}
            >
              <div className="h-full flex flex-col justify-between p-2">
                {/* Top section: Name and Tags */}
                <div className="flex items-start justify-between gap-1">
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    {apt.clientImage ? (
                      <ImageWithFallback
                        src={apt.clientImage}
                        alt={apt.clientName}
                        className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0">
                        {apt.clientAvatar}
                      </div>
                    )}
                    <span className="font-semibold text-xs text-gray-900 truncate">{apt.clientName}</span>
                  </div>
                  {apt.tags && apt.tags.length > 0 && (
                    <div className="flex items-center gap-0.5 px-1 py-0.5 bg-gray-700 text-white rounded text-[9px] font-medium flex-shrink-0">
                      {apt.tags[0]}
                    </div>
                  )}
                </div>
                
                {/* Middle section: Time and Service */}
                <div className="space-y-0.5">
                  <div className="text-[10px] text-gray-600 font-medium">
                    {apt.startTime} - {apt.endTime}
                  </div>
                  <div className="text-[11px] text-gray-700 truncate">
                    {apt.service}
                  </div>
                </div>
                
                {/* Bottom section: Status */}
                <div className="flex justify-end">
                  <div className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${getStatusBadge(apt.status)}`}>
                    {apt.status === 'confirmed' ? 'Confirmed' : 
                     apt.status === 'completed' ? 'Completed' :
                     apt.status === 'cancelled' ? 'Cancelled' : 'No Show'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
