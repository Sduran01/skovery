import React from 'react';
import { 
  Calendar, 
  Users, 
  Settings, 
  LayoutDashboard,
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  Search,
  Plus,
  Sparkles,
  Menu,
  Filter,
  Eye,
  X,
  Send,
  Lock,
  Unlock,
  Clock,
  Bell
} from 'lucide-react';

type ViewMode = 'day' | 'week' | 'month' | 'appointment-list';
type PaymentStatus = 'paid' | 'unpaid' | 'refund';
type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'no-show';

interface Appointment {
  id: string;
  clientName: string;
  clientAvatar: string;
  service: string;
  price: number;
  day: string;
  time: string;
  duration: number;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  message: string;
  timestamp: Date;
}

interface ChatHistory {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

export function DashboardSebastian() {
  const [viewMode, setViewMode] = React.useState<ViewMode>('day');
  const [showViewModeDropdown, setShowViewModeDropdown] = React.useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [filtersExpanded, setFiltersExpanded] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState('Jan 4 - Jan 10');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [selectedPaymentFilters, setSelectedPaymentFilters] = React.useState<PaymentStatus[]>([]);
  const [selectedStatusFilters, setSelectedStatusFilters] = React.useState<AppointmentStatus[]>([]);
  const [currentDate, setCurrentDate] = React.useState(new Date(2026, 0, 5)); // Jan 5, 2026
  const [showDayModal, setShowDayModal] = React.useState(false);
  const [selectedDayAppointments, setSelectedDayAppointments] = React.useState<Appointment[]>([]);
  const [showAIAssistant, setShowAIAssistant] = React.useState(false);
  const [aiTab, setAiTab] = React.useState<'conversation' | 'history'>('conversation');
  const [aiAssistantExpanded, setAiAssistantExpanded] = React.useState(false);
  const [chatMessages, setChatMessages] = React.useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      message: 'Hi Sebastian! I\'m your AI scheduling assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = React.useState('');
  const [chatHistory, setChatHistory] = React.useState<ChatHistory[]>([
    {
      id: '1',
      title: 'Schedule optimization tips',
      lastMessage: 'Consider blocking lunch hours...',
      timestamp: new Date(2026, 0, 4, 14, 30)
    },
    {
      id: '2',
      title: 'Client no-show analysis',
      lastMessage: 'Your no-show rate has decreased by 15%...',
      timestamp: new Date(2026, 0, 3, 10, 15)
    },
    {
      id: '3',
      title: 'Revenue insights for December',
      lastMessage: 'Your best performing services were...',
      timestamp: new Date(2025, 11, 28, 16, 45)
    }
  ]);
  const [showCreateDropdown, setShowCreateDropdown] = React.useState(false);
  const [showCreateAppointmentModal, setShowCreateAppointmentModal] = React.useState(false);
  const [showOpenBlocksModal, setShowOpenBlocksModal] = React.useState(false);
  const [showClosedBlocksModal, setShowClosedBlocksModal] = React.useState(false);

  // Refs for click-outside detection
  const viewModeDropdownRef = React.useRef<HTMLDivElement>(null);
  const createDropdownRef = React.useRef<HTMLDivElement>(null);
  const filtersRef = React.useRef<HTMLDivElement>(null);

  // Click-outside detection
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (viewModeDropdownRef.current && !viewModeDropdownRef.current.contains(event.target as Node)) {
        setShowViewModeDropdown(false);
      }
      if (createDropdownRef.current && !createDropdownRef.current.contains(event.target as Node)) {
        setShowCreateDropdown(false);
      }
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) {
        setFiltersExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const days = [
    { label: 'Mon 5', count: 3 },
    { label: 'Tue 6', count: 4 },
    { label: 'Wed 7', count: 2 },
    { label: 'Thu 8', count: 5 },
    { label: 'Fri 9', count: 6 },
    { label: 'Sat 10', count: 7 },
    { label: 'Sun 11', count: 1 }
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  const appointments: Appointment[] = [
    {
      id: '1',
      clientName: 'Emma Wilson',
      clientAvatar: 'EW',
      service: 'Hair Cut & Style',
      price: 85,
      day: 'Mon 5',
      time: '10:00 AM',
      duration: 60,
      status: 'completed',
      paymentStatus: 'paid',
    },
    {
      id: '2',
      clientName: 'Michael Chen',
      clientAvatar: 'MC',
      service: 'Color Treatment',
      price: 150,
      day: 'Mon 5',
      time: '2:00 PM',
      duration: 120,
      status: 'completed',
      paymentStatus: 'unpaid',
    },
    {
      id: '3',
      clientName: 'Sarah Johnson',
      clientAvatar: 'SJ',
      service: 'Manicure',
      price: 45,
      day: 'Mon 5',
      time: '4:00 PM',
      duration: 45,
      status: 'no-show',
      paymentStatus: 'unpaid',
    },
    {
      id: '3a',
      clientName: 'Alex Rivera',
      clientAvatar: 'AR',
      service: 'Consultation',
      price: 25,
      day: 'Mon 5',
      time: '11:00 AM',
      duration: 30,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '3b',
      clientName: 'Taylor Kim',
      clientAvatar: 'TK',
      service: 'Shampoo & Blowout',
      price: 55,
      day: 'Mon 5',
      time: '5:00 PM',
      duration: 45,
      status: 'confirmed',
      paymentStatus: 'unpaid',
    },
    {
      id: '4',
      clientName: 'David Martinez',
      clientAvatar: 'DM',
      service: 'Beard Trim',
      price: 35,
      day: 'Tue 6',
      time: '9:00 AM',
      duration: 30,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '5',
      clientName: 'Lisa Anderson',
      clientAvatar: 'LA',
      service: 'Full Hair Service',
      price: 200,
      day: 'Tue 6',
      time: '11:00 AM',
      duration: 150,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '6',
      clientName: 'James Brown',
      clientAvatar: 'JB',
      service: 'Hair Cut',
      price: 55,
      day: 'Tue 6',
      time: '3:00 PM',
      duration: 45,
      status: 'confirmed',
      paymentStatus: 'unpaid',
    },
    {
      id: '7',
      clientName: 'Maria Garcia',
      clientAvatar: 'MG',
      service: 'Highlights',
      price: 180,
      day: 'Tue 6',
      time: '5:00 PM',
      duration: 90,
      status: 'pending',
      paymentStatus: 'unpaid',
    },
    {
      id: '8',
      clientName: 'Robert Taylor',
      clientAvatar: 'RT',
      service: 'Quick Trim',
      price: 40,
      day: 'Wed 7',
      time: '10:00 AM',
      duration: 30,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '9',
      clientName: 'Jennifer Lee',
      clientAvatar: 'JL',
      service: 'Balayage',
      price: 220,
      day: 'Wed 7',
      time: '1:00 PM',
      duration: 180,
      status: 'confirmed',
      paymentStatus: 'refund',
    },
    {
      id: '10',
      clientName: 'William Davis',
      clientAvatar: 'WD',
      service: 'Hair & Beard',
      price: 75,
      day: 'Thu 8',
      time: '9:00 AM',
      duration: 60,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '11',
      clientName: 'Amanda White',
      clientAvatar: 'AW',
      service: 'Keratin Treatment',
      price: 250,
      day: 'Thu 8',
      time: '11:00 AM',
      duration: 120,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '12',
      clientName: 'Christopher Moore',
      clientAvatar: 'CM',
      service: 'Hair Cut',
      price: 60,
      day: 'Thu 8',
      time: '2:00 PM',
      duration: 45,
      status: 'pending',
      paymentStatus: 'unpaid',
    },
    {
      id: '13',
      clientName: 'Jessica Thomas',
      clientAvatar: 'JT',
      service: 'Color & Cut',
      price: 175,
      day: 'Thu 8',
      time: '4:00 PM',
      duration: 120,
      status: 'confirmed',
      paymentStatus: 'paid',
    },
    {
      id: '14',
      clientName: 'Daniel Jackson',
      clientAvatar: 'DJ',
      service: 'Styling',
      price: 50,
      day: 'Thu 8',
      time: '7:00 PM',
      duration: 30,
      status: 'confirmed',
      paymentStatus: 'unpaid',
    },
  ];

  const togglePaymentFilter = (filter: PaymentStatus) => {
    setSelectedPaymentFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const toggleStatusFilter = (filter: AppointmentStatus) => {
    setSelectedStatusFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const getFilteredAppointments = () => {
    return appointments.filter(apt => {
      const paymentMatch = selectedPaymentFilters.length === 0 || selectedPaymentFilters.includes(apt.paymentStatus);
      const statusMatch = selectedStatusFilters.length === 0 || selectedStatusFilters.includes(apt.status);
      return paymentMatch && statusMatch;
    });
  };

  const filteredAppointments = getFilteredAppointments();

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        message: getAIResponse(chatInput),
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('schedule') || lowerMessage.includes('appointment')) {
      return 'I can help you manage your schedule! You have 27 appointments this week. Would you like me to suggest optimal time blocks or help reschedule any appointments?';
    } else if (lowerMessage.includes('revenue') || lowerMessage.includes('earning')) {
      return 'Your revenue is looking great! This week you\'re projected to earn $3,420. Your best-performing service is "Hair Cut & Style" at $85 per appointment.';
    } else if (lowerMessage.includes('client') || lowerMessage.includes('customer')) {
      return 'You have 14 unique clients scheduled this week. Would you like insights on client retention or no-show rates?';
    } else if (lowerMessage.includes('block') || lowerMessage.includes('time off')) {
      return 'I can help you set up time blocks! Would you like to create an open block for walk-ins or a closed block for personal time?';
    } else {
      return 'I\'m here to help with your scheduling, appointments, revenue insights, and time management. What would you like to know?';
    }
  };

  const loadHistoryConversation = (historyItem: ChatHistory) => {
    // Load a historical conversation
    setAiTab('conversation');
    setChatMessages([
      {
        id: '1',
        sender: 'ai',
        message: `Loading conversation: "${historyItem.title}"`,
        timestamp: historyItem.timestamp
      },
      {
        id: '2',
        sender: 'user',
        message: 'Tell me more about this',
        timestamp: historyItem.timestamp
      },
      {
        id: '3',
        sender: 'ai',
        message: historyItem.lastMessage,
        timestamp: historyItem.timestamp
      }
    ]);
  };

  const timeToMinutes = (timeStr: string) => {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let totalMinutes = minutes || 0;
    
    if (period === 'PM' && hours !== 12) {
      totalMinutes += (hours + 12) * 60;
    } else if (period === 'AM' && hours === 12) {
      totalMinutes += 0;
    } else {
      totalMinutes += hours * 60;
    }
    
    return totalMinutes;
  };

  const calculatePosition = (time: string, duration: number) => {
    const startMinutes = timeToMinutes(time);
    const baseMinutes = timeToMinutes('9:00 AM');
    const offset = startMinutes - baseMinutes;
    const top = (offset / 60) * 80;
    const height = (duration / 60) * 80;
    return { top, height };
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'cancelled':
        return 'bg-red-500';
      case 'completed':
        return 'bg-sky-400';
      case 'no-show':
        return 'bg-gray-500';
    }
  };

  const getViewModeLabel = () => {
    switch (viewMode) {
      case 'day':
        return 'Day';
      case 'week':
        return 'Week';
      case 'month':
        return 'Month';
      case 'appointment-list':
        return 'Appointment List';
    }
  };

  // Generate calendar for dropdown
  const generateCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const calendarDays = [];
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      calendarDays.push({ day: prevMonthLastDay - i, isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      calendarDays.push({ day: i, isCurrentMonth: true });
    }
    const remainingDays = 42 - calendarDays.length;
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push({ day: i, isCurrentMonth: false });
    }
    return calendarDays;
  };

  const formatDateDisplay = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    if (viewMode === 'day') {
      return `${days[currentDate.getDay()]}, ${currentDate.getDate()} ${months[currentDate.getMonth()]}`;
    } else if (viewMode === 'week') {
      return selectedDate;
    } else {
      return `${months[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Get appointments for current view (for analytics)
  const getCurrentViewAppointments = () => {
    if (viewMode === 'day') {
      const dayLabel = days.find((_, idx) => idx === currentDate.getDay() - 1) || days[0];
      return filteredAppointments.filter(apt => apt.day === dayLabel.label);
    } else if (viewMode === 'week') {
      return filteredAppointments;
    } else {
      // For month view, show all appointments in current month
      return filteredAppointments;
    }
  };

  const currentViewAppointments = getCurrentViewAppointments();

  // Render different calendar views
  const renderCalendarView = () => {
    if (viewMode === 'day') {
      return renderDayView();
    } else if (viewMode === 'week') {
      return renderWeekView();
    } else if (viewMode === 'month') {
      return renderMonthView();
    }
    return null;
  };

  const renderDayView = () => {
    const dayLabel = days.find((_, idx) => idx === currentDate.getDay() - 1) || days[0];
    const todayAppointments = filteredAppointments.filter(apt => apt.day === dayLabel.label);

    // Helper function to check if a time slot has any appointments
    const hasAppointmentAtTime = (time: string) => {
      return todayAppointments.some(apt => {
        const aptStartHour = parseInt(apt.time.split(':')[0]);
        const aptStartMinutes = apt.time.includes('PM') && aptStartHour !== 12 ? aptStartHour + 12 : aptStartHour;
        const slotHour = parseInt(time.split(':')[0]);
        const slotMinutes = time.includes('PM') && slotHour !== 12 ? slotHour + 12 : slotHour;
        
        // Calculate end time of appointment
        const aptEndMinutes = aptStartMinutes + (apt.duration / 60);
        
        // Check if slot overlaps with appointment
        return slotMinutes >= aptStartMinutes && slotMinutes < aptEndMinutes;
      });
    };

    return (
      <>
        <div className="sticky top-0 bg-card border-b border-border z-20 grid shadow-sm" style={{ gridTemplateColumns: '100px 1fr' }}>
          <div className="p-3 border-r border-border bg-muted/30"></div>
          <div className="p-3 text-center">
            <div className="text-sm font-semibold">{formatDateDisplay()}</div>
            <div className="text-xs text-muted-foreground">{todayAppointments.length} appointments</div>
          </div>
        </div>

        <div className="pb-20 relative">
          {timeSlots.map((time) => {
            const isSlotAvailable = !hasAppointmentAtTime(time);
            
            return (
              <div 
                key={time} 
                className="grid border-b border-border hover:bg-muted/30 transition-colors" 
                style={{ gridTemplateColumns: '100px 1fr' }}
              >
                <div className="p-3 border-r border-border bg-muted/30 text-sm text-muted-foreground flex items-center justify-between group">
                  <span>{time}</span>
                  {isSlotAvailable && (
                    <button
                      onClick={() => {
                        // Handle create appointment at this time
                        console.log('Create appointment at', time);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white rounded-md"
                    >
                      <Plus className="w-4 h-4 text-sky-500" />
                    </button>
                  )}
                </div>

                <div className="p-2 min-h-[80px] hover:bg-sky-400/5 cursor-pointer transition-colors relative">
                {todayAppointments
                  .filter(apt => apt.time === time)
                  .map(apt => {
                    const { height } = calculatePosition(apt.time, apt.duration);
                    return (
                      <div
                        key={apt.id}
                        className="absolute left-2 right-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-sky-400 overflow-hidden"
                        style={{
                          height: `${height}px`,
                          minHeight: '60px',
                        }}
                      >
                        <div className="p-3 h-full flex flex-col">
                          <div className="flex items-start justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-sky-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                {apt.clientAvatar}
                              </div>
                              <span className="text-sm font-semibold text-gray-900">{apt.clientName}</span>
                            </div>
                            <div className={`w-3 h-3 rounded-full ${getStatusColor(apt.status)}`}></div>
                          </div>
                          <div className="text-xs text-gray-500 mb-1">{apt.service}</div>
                          <div className="flex items-center justify-between mt-auto">
                            <span className="text-xs text-gray-400">{apt.time}</span>
                            <span className="text-sm font-semibold text-green-600">${apt.price}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  };

  const renderWeekView = () => {
    return (
      <>
        <div className="sticky top-0 bg-card border-b border-border z-20 grid shadow-sm" style={{ gridTemplateColumns: '100px repeat(7, 1fr)' }}>
          <div className="p-3 border-r border-border bg-muted/30"></div>
          {days.map((day) => (
            <div key={day.label} className="p-3 text-center border-r border-border last:border-r-0">
              <div className="text-sm font-semibold">{day.label}</div>
              <div className="text-xs text-muted-foreground">{day.count} appointments</div>
            </div>
          ))}
        </div>

        <div className="pb-20 relative">
          {timeSlots.map((time) => (
            <div 
              key={time} 
              className="grid border-b border-border hover:bg-muted/30 transition-colors" 
              style={{ gridTemplateColumns: '100px repeat(7, 1fr)' }}
            >
              <div className="p-3 border-r border-border bg-muted/30 text-sm text-muted-foreground sticky left-0">
                {time}
              </div>

              {days.map((day) => (
                <div
                  key={`${day.label}-${time}`}
                  className="p-2 border-r border-border last:border-r-0 min-h-[80px] hover:bg-sky-400/5 cursor-pointer transition-colors relative"
                >
                  {filteredAppointments
                    .filter(apt => apt.day === day.label && apt.time === time)
                    .map(apt => {
                      const { height } = calculatePosition(apt.time, apt.duration);
                      return (
                        <div
                          key={apt.id}
                          className="absolute left-1 right-1 bg-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-sky-400 overflow-hidden"
                          style={{
                            height: `${height}px`,
                            minHeight: '60px',
                          }}
                        >
                          <div className="p-2 h-full flex flex-col">
                            <div className="flex items-start justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-sky-400 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                                  {apt.clientAvatar}
                                </div>
                                <span className="text-xs font-semibold text-gray-900">{apt.clientName}</span>
                              </div>
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(apt.status)}`}></div>
                            </div>
                            <div className="text-[10px] text-gray-500 mb-1">{apt.service}</div>
                            <div className="flex items-center justify-between mt-auto">
                              <span className="text-[10px] text-gray-400">{apt.time}</span>
                              <span className="text-[10px] font-semibold text-green-600">${apt.price}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </>
    );
  };

  const renderMonthView = () => {
    const calendarDays = generateCalendar();
    
    return (
      <div className="p-8">
        <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden max-w-5xl mx-auto">
          <div className="p-6">
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-semibold text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((dayObj, idx) => {
                const appointmentsOnDay = filteredAppointments.filter(apt => {
                  const dayNum = parseInt(apt.day.split(' ')[1]);
                  return dayNum === dayObj.day && dayObj.isCurrentMonth;
                });

                return (
                  <div
                    key={idx}
                    className={`aspect-square p-2 rounded-lg border transition-colors ${
                      !dayObj.isCurrentMonth
                        ? 'bg-muted/20 text-muted-foreground'
                        : dayObj.day === currentDate.getDate()
                        ? 'bg-sky-100 border-sky-400 text-sky-700'
                        : 'bg-card border-border hover:bg-muted/50'
                    }`}
                  >
                    <div className="font-semibold text-sm">{dayObj.day}</div>
                    {appointmentsOnDay.length > 0 && (
                      <div className="mt-1">
                        <div className="text-xs text-muted-foreground">{appointmentsOnDay.length} appts</div>
                        {appointmentsOnDay.slice(0, 2).map(apt => (
                          <div key={apt.id} className="text-[10px] bg-sky-100 text-sky-600 rounded px-1 py-0.5 mt-1 truncate">
                            {apt.clientName}
                          </div>
                        ))}
                        {appointmentsOnDay.length > 2 && (
                          <button
                            onClick={() => {
                              setSelectedDayAppointments(appointmentsOnDay);
                              setShowDayModal(true);
                            }}
                            className="mt-1 w-full flex items-center justify-center gap-1 px-1 py-0.5 bg-sky-400 hover:bg-sky-500 text-white rounded text-[10px] transition-colors"
                          >
                            <Eye className="w-3 h-3" />
                            <span>+{appointmentsOnDay.length - 2} more</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden relative">
      {/* Collapsible Sidebar */}
      <div 
        className={`bg-gray-50 border-r border-gray-200 transition-all duration-300 flex flex-col ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {!sidebarCollapsed && (
            <h1 className="text-xl tracking-tight">
              <span className="font-semibold text-gray-900">skovery</span>
              <span className="text-2xl font-bold text-sky-400">.</span>
            </h1>
          )}
          {sidebarCollapsed && (
            <h1 className="text-xl tracking-tight">
              <span className="text-2xl font-bold text-sky-400">.</span>
            </h1>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
            sidebarCollapsed 
              ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
              : 'w-full gap-3 px-4'
          } hover:bg-gray-100`}>
            <LayoutDashboard className="w-5 h-5 text-gray-600 group-hover:text-gray-900 flex-shrink-0" />
            <span className={`text-gray-700 whitespace-nowrap overflow-hidden transition-all duration-300 ${
              sidebarCollapsed ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
            }`}>Dashboard</span>
          </button>
          <button className={`relative flex items-center py-3 bg-gray-900 text-white rounded-lg transition-all duration-300 ${
            sidebarCollapsed 
              ? 'w-full justify-center px-0' 
              : 'w-full gap-3 px-4'
          }`}>
            <Calendar className="w-5 h-5 flex-shrink-0" />
            <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
              sidebarCollapsed ? 'w-0 opacity-0' : 'w-auto'
            }`}>Appointments</span>
          </button>
          <button className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
            sidebarCollapsed 
              ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
              : 'w-full gap-3 px-4'
          } hover:bg-gray-100`}>
            <Users className="w-5 h-5 text-gray-600 group-hover:text-gray-900 flex-shrink-0" />
            <span className={`text-gray-700 whitespace-nowrap overflow-hidden transition-all duration-300 ${
              sidebarCollapsed ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
            }`}>Clients</span>
          </button>
          <button 
            onClick={() => {
              if (sidebarCollapsed) {
                setSidebarCollapsed(false);
              }
              setShowAIAssistant(!showAIAssistant);
            }}
            className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
              sidebarCollapsed 
                ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
                : 'w-full gap-3 px-4'
            } ${showAIAssistant ? 'bg-sky-400 text-white' : 'hover:bg-gray-100'}`}>
            <Sparkles className={`w-5 h-5 flex-shrink-0 ${showAIAssistant ? 'text-white' : 'text-gray-600 group-hover:text-gray-900'}`} />
            <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
              sidebarCollapsed ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
            } ${showAIAssistant ? 'text-white' : 'text-gray-700'}`}>AI Assistant</span>
          </button>

          {/* AI Assistant Dropdown Panel */}
          {showAIAssistant && !sidebarCollapsed && (
            <div className="ml-2 mb-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setAiTab('conversation')}
                  className={`flex-1 py-2 text-xs font-medium transition-colors ${
                    aiTab === 'conversation'
                      ? 'border-b-2 border-sky-400 text-sky-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Conversation
                </button>
                <button
                  onClick={() => setAiTab('history')}
                  className={`flex-1 py-2 text-xs font-medium transition-colors ${
                    aiTab === 'history'
                      ? 'border-b-2 border-sky-400 text-sky-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  History
                </button>
              </div>

              {/* Content */}
              {aiTab === 'conversation' ? (
                <>
                  {/* Messages */}
                  <div className="max-h-64 overflow-y-auto p-3 space-y-2">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg px-3 py-1.5 ${
                            msg.sender === 'user'
                              ? 'bg-gray-900 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-xs">{msg.message}</p>
                          <p className={`text-[10px] mt-0.5 ${msg.sender === 'user' ? 'text-gray-300' : 'text-gray-500'}`}>
                            {msg.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="p-2">
                    <div className="flex gap-1.5 items-center">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask me..."
                        className="flex-1 px-2 py-1 bg-gray-50 rounded text-xs focus:outline-none focus:bg-gray-100"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="px-2 py-1 bg-gray-900 text-white rounded hover:bg-black transition-colors"
                      >
                        <Send className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setAiAssistantExpanded(true)}
                        className="px-2 py-1 bg-sky-400 text-white rounded hover:bg-sky-500 transition-colors"
                        title="Expand"
                      >
                        <ChevronDown className="w-3 h-3 rotate-180" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* History Tab */
                <div className="max-h-64 overflow-y-auto p-3 space-y-2">
                  {chatHistory.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => loadHistoryConversation(item)}
                      className="w-full p-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors"
                    >
                      <h4 className="font-semibold text-gray-900 text-xs mb-0.5">{item.title}</h4>
                      <p className="text-[10px] text-gray-500 mb-1">{item.lastMessage}</p>
                      <p className="text-[10px] text-gray-400">
                        {item.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at{' '}
                        {item.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
            sidebarCollapsed 
              ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
              : 'w-full gap-3 px-4'
          } hover:bg-gray-100`}>
            <Settings className="w-5 h-5 text-gray-600 group-hover:text-gray-900 flex-shrink-0" />
            <span className={`text-gray-700 whitespace-nowrap overflow-hidden transition-all duration-300 ${
              sidebarCollapsed ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
            }`}>Settings</span>
          </button>
        </nav>

        {!sidebarCollapsed && (
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-400 rounded-full flex items-center justify-center text-white">
                SD
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Sebastian Duran</p>
                <p className="text-xs text-gray-500">Provider</p>
              </div>
            </div>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="p-4 border-t border-gray-200 flex justify-center">
            <div className="w-10 h-10 bg-sky-400 rounded-full flex items-center justify-center text-white">
              SD
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-card border-b border-border px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between gap-6">
            <div className="relative flex-shrink-0" ref={viewModeDropdownRef}>
              <button
                onClick={() => setShowViewModeDropdown(!showViewModeDropdown)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-muted rounded-lg transition-colors min-w-[160px]"
              >
                <span className="font-medium">{getViewModeLabel()}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showViewModeDropdown && (
                <div className="absolute top-full mt-2 left-0 bg-card border border-border rounded-xl shadow-xl py-2 z-50 min-w-[200px]">
                  {['day', 'week', 'month', 'appointment-list'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setViewMode(mode as ViewMode);
                        setShowViewModeDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors capitalize ${viewMode === mode ? 'bg-muted' : ''}`}
                    >
                      {mode === 'appointment-list' ? 'Appointment List' : mode}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Bar - Moved to Middle */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search appointments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Create Button - Primary Action with Higher Visual Emphasis */}
              <div className="relative" ref={createDropdownRef}>
                <button 
                  onClick={() => setShowCreateDropdown(!showCreateDropdown)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-lg shadow-md hover:bg-black transition-all hover:shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">Create</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showCreateDropdown && (
                  <>
                    {/* Backdrop Overlay */}
                    <div 
                      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-in fade-in duration-200"
                      onClick={() => setShowCreateDropdown(false)}
                    />
                    
                    {/* Modern Dropdown Modal */}
                    <div className="absolute top-full mt-3 right-0 bg-white rounded-3xl shadow-2xl overflow-hidden z-50 min-w-[520px] animate-in slide-in-from-top-2 duration-200 border border-gray-100">
                      {/* Browser Tab Style Header */}
                      <div className="px-6 pt-3 pb-2 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-black"></div>
                          <span className="text-sm font-medium text-gray-700">Create New</span>
                          <button
                            onClick={() => setShowCreateDropdown(false)}
                            className="ml-auto p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            <X className="w-3.5 h-3.5 text-gray-400" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        {/* Create Appointment Option */}
                        <button
                          onClick={() => {
                            setShowCreateDropdown(false);
                            setShowCreateAppointmentModal(true);
                          }}
                          className="w-full px-5 py-4 text-left bg-gradient-to-br from-gray-50 to-white hover:from-white hover:to-gray-50 transition-all duration-200 rounded-2xl flex items-center gap-4 group border-2 border-gray-100 hover:border-black hover:shadow-lg hover:shadow-black/5"
                        >
                          <div className="p-3.5 bg-white rounded-xl group-hover:bg-black transition-all duration-200 flex-shrink-0 shadow-sm border border-gray-100 group-hover:border-black">
                            <Calendar className="w-6 h-6 text-gray-900 group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-base group-hover:text-black">Create Appointment</div>
                            <p className="text-sm text-gray-500 mt-0.5">Schedule a new client appointment</p>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-black transition-all -rotate-90 group-hover:translate-x-1" />
                        </button>

                        {/* Open Blocks Option */}
                        <button
                          onClick={() => {
                            setShowCreateDropdown(false);
                            setShowOpenBlocksModal(true);
                          }}
                          className="w-full px-5 py-4 text-left bg-gradient-to-br from-gray-50 to-white hover:from-white hover:to-gray-50 transition-all duration-200 rounded-2xl flex items-center gap-4 group border-2 border-gray-100 hover:border-black hover:shadow-lg hover:shadow-black/5 mt-3"
                        >
                          <div className="p-3.5 bg-white rounded-xl group-hover:bg-black transition-all duration-200 flex-shrink-0 shadow-sm border border-gray-100 group-hover:border-black">
                            <Unlock className="w-6 h-6 text-gray-900 group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-base group-hover:text-black">Add Open Blocks</div>
                            <p className="text-sm text-gray-500 mt-0.5">Set availability for walk-ins or bookings</p>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-black transition-all -rotate-90 group-hover:translate-x-1" />
                        </button>

                        {/* Closed Blocks Option */}
                        <button
                          onClick={() => {
                            setShowCreateDropdown(false);
                            setShowClosedBlocksModal(true);
                          }}
                          className="w-full px-5 py-4 text-left bg-gradient-to-br from-gray-50 to-white hover:from-white hover:to-gray-50 transition-all duration-200 rounded-2xl flex items-center gap-4 group border-2 border-gray-100 hover:border-black hover:shadow-lg hover:shadow-black/5 mt-3"
                        >
                          <div className="p-3.5 bg-white rounded-xl group-hover:bg-black transition-all duration-200 flex-shrink-0 shadow-sm border border-gray-100 group-hover:border-black">
                            <Lock className="w-6 h-6 text-gray-900 group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-base group-hover:text-black">Add Closed Blocks</div>
                            <p className="text-sm text-gray-500 mt-0.5">Block time for personal or unavailable periods</p>
                          </div>
                          <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-black transition-all -rotate-90 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Notifications - Secondary Utility */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
              </button>
              
              {/* Settings - Secondary Utility */}
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar with Calendar Navigation in Middle */}
        <div className="bg-card border-b border-border flex-shrink-0">
          <div className="px-6 py-4 flex items-center justify-between gap-6">
            {/* Filters Dropdown - Left Side */}
            <div className="relative flex-shrink-0" ref={filtersRef}>
              <button
                onClick={() => setFiltersExpanded(!filtersExpanded)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all border-2 ${
                  filtersExpanded 
                    ? 'bg-gray-900 text-white border-gray-900' 
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                <Filter className="w-5 h-5" />
                <span className="font-medium">Filters</span>
                {(selectedPaymentFilters.length > 0 || selectedStatusFilters.length > 0) && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    filtersExpanded ? 'bg-white text-gray-900' : 'bg-gray-900 text-white'
                  }`}>
                    {selectedPaymentFilters.length + selectedStatusFilters.length}
                  </span>
                )}
                <ChevronDown className={`w-4 h-4 transition-transform ${filtersExpanded ? 'rotate-180' : ''}`} />
              </button>

              {filtersExpanded && (
                <div className="absolute top-full mt-2 left-0 bg-white border-2 border-gray-200 rounded-xl shadow-xl p-4 z-50 min-w-[280px]">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-sm text-gray-500 font-medium">Payment</span>
                      <div className="flex flex-col gap-2">
                        {(['paid', 'unpaid', 'refund'] as PaymentStatus[]).map((status) => (
                          <button
                            key={status}
                            onClick={() => togglePaymentFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all text-left ${
                              selectedPaymentFilters.includes(status)
                                ? status === 'paid' ? 'bg-green-600 text-white shadow-sm' : status === 'unpaid' ? 'bg-orange-600 text-white shadow-sm' : 'bg-red-600 text-white shadow-sm'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="h-px bg-gray-200"></div>

                    <div className="space-y-2">
                      <span className="text-sm text-gray-500 font-medium">Status</span>
                      <div className="flex flex-col gap-2">
                        {(['confirmed', 'pending', 'cancelled'] as AppointmentStatus[]).map((status) => (
                          <button
                            key={status}
                            onClick={() => toggleStatusFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all text-left ${
                              selectedStatusFilters.includes(status)
                                ? status === 'confirmed' ? 'bg-sky-400 text-white shadow-sm' : status === 'pending' ? 'bg-yellow-600 text-white shadow-sm' : 'bg-gray-600 text-white shadow-sm'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {(selectedPaymentFilters.length > 0 || selectedStatusFilters.length > 0) && (
                    <div className="mt-3 pt-3 border-t border-gray-200 flex justify-end">
                      <button
                        onClick={() => {
                          setSelectedPaymentFilters([]);
                          setSelectedStatusFilters([]);
                        }}
                        className="text-xs text-gray-500 hover:text-gray-900 font-medium transition-colors px-3 py-1.5 hover:bg-gray-100 rounded-md"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Calendar Navigation - Center with Borders */}
            <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-2 bg-white shadow-sm">
              <button 
                onClick={() => {
                  if (viewMode === 'day') {
                    setCurrentDate(new Date(currentDate.getTime() - 24 * 60 * 60 * 1000));
                  } else {
                    setCurrentDate(new Date(currentDate.getTime() - 7 * 24 * 60 * 60 * 1000));
                  }
                }}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="flex items-center gap-2 px-3 py-1 hover:bg-gray-100 rounded-lg transition-colors min-w-[200px] justify-center"
                >
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-semibold text-gray-900">{formatDateDisplay()}</span>
                  <ChevronDown className="w-4 h-4 text-gray-600" />
                </button>
                
                {showDatePicker && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-card border border-border rounded-xl shadow-xl p-6 z-50 w-[420px]">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-lg">
                        {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </h4>
                      <div className="flex gap-1">
                        <button
                          onClick={goToPreviousMonth}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={goToNextMonth}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Calendar Grid */}
                    <div>
                      {/* Week days header */}
                      <div className="grid grid-cols-7 gap-2 mb-3">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                          <div key={day} className="text-sm text-center text-muted-foreground font-medium">
                            {day}
                          </div>
                        ))}
                      </div>

                      {/* Calendar days */}
                      <div className="grid grid-cols-7 gap-2">
                        {generateCalendar().map((dayObj, idx) => {
                          const isSelectedDay = dayObj.day === currentDate.getDate() && dayObj.isCurrentMonth;
                          const today = new Date();
                          const isTodayDate = dayObj.day === today.getDate() && 
                                             currentDate.getMonth() === today.getMonth() &&
                                             currentDate.getFullYear() === today.getFullYear() &&
                                             dayObj.isCurrentMonth;

                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                if (dayObj.isCurrentMonth) {
                                  setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), dayObj.day));
                                  setShowDatePicker(false);
                                }
                              }}
                              className={`aspect-square flex items-center justify-center rounded-lg transition-colors text-base ${
                                !dayObj.isCurrentMonth
                                  ? 'text-muted-foreground/50'
                                  : isTodayDate
                                  ? 'bg-sky-400 text-white font-semibold'
                                  : isSelectedDay
                                  ? 'bg-sky-100 text-sky-600 font-semibold'
                                  : 'hover:bg-muted'
                              }`}
                            >
                              {dayObj.day}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 pt-4 border-t border-border">
                        <button
                          onClick={() => {
                            setCurrentDate(new Date());
                            setShowDatePicker(false);
                          }}
                          className="w-full px-4 py-2.5 text-sm bg-sky-400 text-white rounded-lg hover:bg-sky-500 transition-colors font-medium"
                        >
                          Today
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <button 
                onClick={() => {
                  if (viewMode === 'day') {
                    setCurrentDate(new Date(currentDate.getTime() + 24 * 60 * 60 * 1000));
                  } else {
                    setCurrentDate(new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000));
                  }
                }}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Empty right side for balance */}
            <div className="flex-shrink-0 w-32"></div>
          </div>
        </div>

        {/* Analytics Bar - Always Visible */}
        <div className="bg-white border-b border-gray-200 py-4 px-6 shadow-sm">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Total</div>
              <div className="text-2xl font-bold text-gray-900">{currentViewAppointments.length}</div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Completed</div>
              <div className="text-2xl font-bold text-gray-900">
                {currentViewAppointments.filter(apt => apt.status === 'completed').length}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Confirmed</div>
              <div className="text-2xl font-bold text-gray-900">
                {currentViewAppointments.filter(apt => apt.status === 'confirmed').length}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">No Shows</div>
              <div className="text-2xl font-bold text-gray-900">
                {currentViewAppointments.filter(apt => apt.status === 'no-show').length}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Cancelled</div>
              <div className="text-2xl font-bold text-gray-900">
                {currentViewAppointments.filter(apt => apt.status === 'cancelled').length}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Occupancy</div>
              <div className="text-2xl font-bold text-sky-500">
                {currentViewAppointments.length > 0 
                  ? Math.round((currentViewAppointments.filter(apt => apt.status === 'completed' || apt.status === 'confirmed').length / currentViewAppointments.length) * 100) 
                  : 0}%
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-gray-500 mb-1">Revenue</div>
              <div className="text-2xl font-bold text-sky-500">
                ${currentViewAppointments
                  .filter(apt => apt.status === 'completed' || apt.status === 'confirmed')
                  .reduce((sum, apt) => sum + apt.price, 0)}
              </div>
            </div>
          </div>
        </div>

        {/* Calendar Content Area */}
        <div className="flex-1 overflow-auto relative bg-muted/20">
          <div className="min-w-max h-full relative">
            {renderCalendarView()}
          </div>
        </div>
      </div>

      {/* AI Assistant Expanded Modal */}
      {aiAssistantExpanded && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setAiAssistantExpanded(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-sky-400">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-sky-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">AI Assistant</h3>
                  <p className="text-xs text-sky-50">Always here to help</p>
                </div>
              </div>
              <button
                onClick={() => setAiAssistantExpanded(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setAiTab('conversation')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  aiTab === 'conversation'
                    ? 'border-b-2 border-sky-400 text-sky-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Conversation
              </button>
              <button
                onClick={() => setAiTab('history')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${
                  aiTab === 'history'
                    ? 'border-b-2 border-sky-400 text-sky-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                History
              </button>
            </div>

            {/* Content */}
            {aiTab === 'conversation' ? (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          msg.sender === 'user'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-gray-300' : 'text-gray-500'}`}>
                          {msg.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask me anything..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* History Tab */
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {chatHistory.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => loadHistoryConversation(item)}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-left transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500 mb-2">{item.lastMessage}</p>
                    <p className="text-xs text-gray-400">
                      {item.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at{' '}
                      {item.timestamp.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Day Appointments Modal */}
      {showDayModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowDayModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Appointments</h3>
                <p className="text-sm text-gray-500 mt-1">{selectedDayAppointments.length} appointments for this day</p>
              </div>
              <button
                onClick={() => setShowDayModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
              <div className="space-y-3">
                {selectedDayAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-sky-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-sky-400 rounded-full flex items-center justify-center text-white flex-shrink-0">
                        <span className="font-bold">{apt.clientAvatar}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-900">{apt.clientName}</h4>
                            <p className="text-sm text-gray-500">{apt.service}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getStatusColor(apt.status)}`}></div>
                            <span className="text-sm capitalize text-gray-600">{apt.status}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>⏰ {apt.time}</span>
                            <span>⏱️ {apt.duration} min</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              apt.paymentStatus === 'paid' 
                                ? 'bg-green-100 text-green-700' 
                                : apt.paymentStatus === 'unpaid'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {apt.paymentStatus}
                            </span>
                            <span className="font-semibold text-green-600">${apt.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}



      {/* Create Appointment Modal */}
      {showCreateAppointmentModal && (
        <>
          {/* Subtle backdrop (non-blocking) */}
          <div className="absolute inset-0 bg-black/10 z-40 pointer-events-none animate-in fade-in duration-200" />
          
          {/* Side Panel */}
          <div className="absolute inset-y-0 right-0 w-[35%] bg-white shadow-2xl flex flex-col z-50 animate-in slide-in-from-right duration-300 border-l border-gray-200">
            {/* Header with gradient accent */}
            <div className="relative bg-gradient-to-br from-gray-900 to-black p-6 text-white border-b border-white/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative">
                <button
                  onClick={() => setShowCreateAppointmentModal(false)}
                  className="absolute -top-2 -right-2 p-2 hover:bg-white/10 rounded-xl transition-all duration-200 group"
                >
                  <X className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">New Appointment</h3>
                    <p className="text-white/70 text-xs mt-0.5">Schedule a new client booking</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Client Name */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Client Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter client name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-200 text-gray-900 placeholder:text-gray-400 bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Service */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Service</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Select service"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-200 text-gray-900 placeholder:text-gray-400 bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Date and Time Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-200 text-gray-900 bg-gray-50 focus:bg-white"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-200 text-gray-900 bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Duration */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-900 mb-2">Duration</label>
                <div className="relative">
                  <input
                    type="number"
                    placeholder="60"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-200 text-gray-900 placeholder:text-gray-400 bg-gray-50 focus:bg-white"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none">minutes</span>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCreateAppointmentModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-white hover:border-gray-300 transition-all duration-200 font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowCreateAppointmentModal(false);
                    // Add appointment creation logic here
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-gray-900 to-black text-white rounded-xl hover:shadow-xl hover:shadow-black/20 transition-all duration-200 font-semibold"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Open Blocks Modal */}
      {showOpenBlocksModal && (
        <>
          {/* Subtle backdrop (non-blocking) */}
          <div className="absolute inset-0 bg-black/10 z-40 pointer-events-none animate-in fade-in duration-200" />
          
          {/* Side Panel */}
          <div className="absolute inset-y-0 right-0 w-[35%] bg-white shadow-2xl flex flex-col z-50 animate-in slide-in-from-right duration-300 border-l border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-green-50 to-white">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-green-100 rounded-xl border border-green-200">
                  <Unlock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Add Open Blocks</h3>
                  <p className="text-xs text-gray-600 mt-0.5">Set availability for walk-ins</p>
                </div>
              </div>
              <button
                onClick={() => setShowOpenBlocksModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-sm text-green-700">Create time blocks where you're available for walk-in appointments or additional bookings.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">End Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Start Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">End Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Repeat</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all bg-white">
                  <option>Does not repeat</option>
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Weekdays (Mon-Fri)</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowOpenBlocksModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-white hover:border-gray-300 transition-all font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowOpenBlocksModal(false);
                    // Add open block creation logic here
                  }}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 hover:shadow-lg transition-all font-semibold"
                >
                  Add Open Blocks
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Closed Blocks Modal */}
      {showClosedBlocksModal && (
        <>
          {/* Subtle backdrop (non-blocking) */}
          <div className="absolute inset-0 bg-black/10 z-40 pointer-events-none animate-in fade-in duration-200" />
          
          {/* Side Panel */}
          <div className="absolute inset-y-0 right-0 w-[35%] bg-white shadow-2xl flex flex-col z-50 animate-in slide-in-from-right duration-300 border-l border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-red-50 to-white">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-100 rounded-xl border border-red-200">
                  <Lock className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Add Closed Blocks</h3>
                  <p className="text-xs text-gray-600 mt-0.5">Block off unavailable time</p>
                </div>
              </div>
              <button
                onClick={() => setShowClosedBlocksModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-700">Block off time when you're unavailable for appointments (vacation, personal time, etc.).</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Start Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">End Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Start Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">End Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Reason (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Vacation, Personal Day"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Repeat</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all bg-white">
                  <option>Does not repeat</option>
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Weekdays (Mon-Fri)</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClosedBlocksModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl hover:bg-white hover:border-gray-300 transition-all font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowClosedBlocksModal(false);
                    // Add closed block creation logic here
                  }}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 hover:shadow-lg transition-all font-semibold"
                >
                  Add Closed Blocks
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}