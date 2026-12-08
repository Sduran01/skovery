import React from 'react';
import { 
  Calendar, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  Search,
  Plus,
  Bell,
  User,
  Eye,
  EyeOff,
  LogOut,
  Moon,
  X,
  Pencil,
  Phone,
  Mail,
  Clock,
  DollarSign,
  Edit,
  Trash2,
  Filter,
  TrendingUp,
  MapPin,
  MessageSquare,
  Volume2,
  VolumeX,
  Ear,
  RotateCcw,
  Lock,
  Unlock,
  Save,
  UserPlus,
  Users,
  Info,
  FileText,
  XCircle,
  MoreHorizontal,
  Menu,
  Star,
  BarChart2,
  Share2,
  CheckCircle,
  Grid,
  MessageCircle,
  ZoomIn,
  ZoomOut,
  Sparkles,
  Check,
  Square,
  CheckSquare,
  AlertTriangle,
  CalendarCheck,
  Ban,
  AlertCircle,
  Coffee,
  Heart,
  Bookmark,
  ArrowLeft
} from 'lucide-react';
import Masonry from 'react-responsive-masonry';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FloatingLabelInput, FloatingLabelSelect, FloatingLabelTextarea } from './FloatingLabelInput';
import { AppointmentStatus, Guest, Appointment, ClientAnalyticsData } from './dashboard-types';
import { ClientAnalytics } from './ClientAnalytics';
import { toast, Toaster } from 'sonner@2.0.3';
import { SettingsView } from './SettingsView';
import { ProfileSettingsView } from './ProfileSettingsView';
import { DropdownPortal } from './DropdownPortal';

export function DashboardFernando() {
  const [selectedDate, setSelectedDate] = React.useState(new Date()); // Current date
  const [calendarViewDate, setCalendarViewDate] = React.useState(new Date());
  const [viewMode, setViewMode] = React.useState<'day' | 'week' | 'month' | 'appointments'>('day');
  const [showViewDropdown, setShowViewDropdown] = React.useState(false);
  const [selectedStatusFilters, setSelectedStatusFilters] = React.useState<AppointmentStatus[]>([]);
  const [currentTime] = React.useState(new Date().setHours(14, 45, 0)); // 2:45 PM
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [isSidebarExpanded, setIsSidebarExpanded] = React.useState(false);
  const [activeView, setActiveView] = React.useState<'appointments' | 'profile' | 'analytics' | 'clients' | 'settings'>('appointments');
  const [selectedAppointment, setSelectedAppointment] = React.useState<Appointment | null>(null);
  const [themeMode, setThemeMode] = React.useState<'light' | 'dark' | 'absolute'>('dark'); // Theme mode: light, dark, or absolute dark
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showFilters, setShowFilters] = React.useState(false);
  const [startDate, setStartDate] = React.useState<Date | null>(null);
  const [endDate, setEndDate] = React.useState<Date | null>(null);
  
  // Appointment List Filter
  const [listFilterMode, setListFilterMode] = React.useState<'day' | 'week' | 'month'>('day');
  const [showAppointmentList, setShowAppointmentList] = React.useState(false);
  const [hoveredDate, setHoveredDate] = React.useState<Date | null>(null);
  const [showRangePicker, setShowRangePicker] = React.useState(false);
  const [rangeError, setRangeError] = React.useState<string | null>(null);
  const [rangePickerMonth, setRangePickerMonth] = React.useState(new Date()); // Separate state for range picker calendar month
  const [showMonthDayModal, setShowMonthDayModal] = React.useState(false);
  const [selectedMonthDayAppointments, setSelectedMonthDayAppointments] = React.useState<Appointment[]>([]);
  const [selectedMonthDay, setSelectedMonthDay] = React.useState<Date | null>(null);
  const [showCreateDropdown, setShowCreateDropdown] = React.useState(false);
  const [dropdownPosition, setDropdownPosition] = React.useState<{x: number, y: number} | null>(null);
  const [initialStartTime, setInitialStartTime] = React.useState<string | null>(null);
  const [initialBlockStartTime, setInitialBlockStartTime] = React.useState<string | null>(null);
  const [showNotesModal, setShowNotesModal] = React.useState(false);
  const [editingNotes, setEditingNotes] = React.useState('');
  const [showCancelConfirm, setShowCancelConfirm] = React.useState(false);
  const [appointmentsState, setAppointmentsState] = React.useState<Appointment[]>([]);
  const [showCreateAppointment, setShowCreateAppointment] = React.useState(false);
  const [showEditAppointment, setShowEditAppointment] = React.useState(false);
  const [showAddOpenBlock, setShowAddOpenBlock] = React.useState(false);
  const [openBlockModalDate, setOpenBlockModalDate] = React.useState<Date | null>(null); // Locked date for open block modal
  const [activeBusinessTab, setActiveBusinessTab] = React.useState<'posts' | 'services' | 'reviews' | 'hours' | 'analytics'>('posts');
  const [showUploadPost, setShowUploadPost] = React.useState(false);
  const [showFullScreenPost, setShowFullScreenPost] = React.useState(false);
  const [selectedPost, setSelectedPost] = React.useState<{img: string, likes: number, saves: number, views: number} | null>(null);
  const [showShareModal, setShowShareModal] = React.useState(false);
  const [showEditPostModal, setShowEditPostModal] = React.useState(false);
  const [showFullScreenUI, setShowFullScreenUI] = React.useState(true);
  const [postDescription, setPostDescription] = React.useState("Premium Haircut & Styling - Fresh fade for the weekend 💈✨");
  const [showAddClosedBlock, setShowAddClosedBlock] = React.useState(false);
  const [conflictingAppointments, setConflictingAppointments] = React.useState<Appointment[]>([]);
  const [showConflictModal, setShowConflictModal] = React.useState(false);
  const [pendingClosedBlock, setPendingClosedBlock] = React.useState<any>(null);
  const [openBlocks, setOpenBlocks] = React.useState<any[]>([
    {
      id: 'open-sun11-1',
      startTime: '9:00 PM',
      endTime: '10:00 PM',
      date: new Date(2026, 0, 11),
      label: 'Available',
      reason: '',
      notes: ''
    }
  ]);
  const [closedBlocks, setClosedBlocks] = React.useState<any[]>([]);
  const [showDiscardConfirm, setShowDiscardConfirm] = React.useState(false);
  const [discardAction, setDiscardAction] = React.useState<'appointment' | 'openBlock' | 'closedBlock' | null>(null);
  
  // Selection and cancellation modal states
  const [selectedAppointmentIds, setSelectedAppointmentIds] = React.useState<Set<number>>(new Set());
  const [showCancelModal, setShowCancelModal] = React.useState(false);
  const [appointmentsToCancel, setAppointmentsToCancel] = React.useState<Appointment[]>([]);
  
  // Selection mode for appointment list
  const [isSelectionMode, setIsSelectionMode] = React.useState(false);
  const longPressTimerRef = React.useRef<number | null>(null);
  const [longPressTarget, setLongPressTarget] = React.useState<number | null>(null);
  
  // Appointments List advanced filtering
  const [appointmentSearchQuery, setAppointmentSearchQuery] = React.useState('');
  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  
  // Responsive columns for Masonry grid
  const [windowWidth, setWindowWidth] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  
  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const masonryColumns = windowWidth >= 768 ? 4 : 2;
  const [appointmentSortBy, setAppointmentSortBy] = React.useState<'date' | 'client' | 'price' | 'service'>('date');
  const [appointmentSortOrder, setAppointmentSortOrder] = React.useState<'asc' | 'desc'>('asc');
  const [viewDensity, setViewDensity] = React.useState<'compact' | 'comfortable' | 'spacious'>('comfortable');
  const [showAdvancedFilters, setShowAdvancedFilters] = React.useState(false);
  
  // Form states
  const [createFormData, setCreateFormData] = React.useState(() => {
    const year = calendarViewDate.getFullYear();
    const month = String(calendarViewDate.getMonth() + 1).padStart(2, '0');
    const day = String(calendarViewDate.getDate()).padStart(2, '0');
    return {
      clientName: '',
      date: `${year}-${month}-${day}`,
      startTime: '',
      endTime: '',
      phone: '',
      email: '',
      notes: '',
      clientImage: undefined as string | undefined,
      clientAvatar: undefined as string | undefined,
      guests: [] as Guest[]
    };
  });
  
  // Shopping cart for services with quantities
  const [serviceCart, setServiceCart] = React.useState<Array<{id: string, service: string, price: number, quantity: number, duration: number}>>([]);
  
  const [clientSearchQuery, setClientSearchQuery] = React.useState('');
  const [showClientDropdown, setShowClientDropdown] = React.useState(false);
  const [showServiceDropdown, setShowServiceDropdown] = React.useState(false);
  const [showStartTimeDropdown, setShowStartTimeDropdown] = React.useState(false);
  const [showEndTimeDropdown, setShowEndTimeDropdown] = React.useState(false);
  const [showCreateDateDropdown, setShowCreateDateDropdown] = React.useState(false);
  const [createDateCalendarMonth, setCreateDateCalendarMonth] = React.useState(new Date());
  const [startTimeSearch, setStartTimeSearch] = React.useState('');
  const [endTimeSearch, setEndTimeSearch] = React.useState('');
  const [validationErrors, setValidationErrors] = React.useState<{[key: string]: boolean}>({});
  const [activeTab, setActiveTab] = React.useState<'client' | 'guests'>('client');
  const [guestInput, setGuestInput] = React.useState('');
  const [expandedGuestId, setExpandedGuestId] = React.useState<string | null>(null);
  const [editingGuestId, setEditingGuestId] = React.useState<string | null>(null);
  const [editingGuestName, setEditingGuestName] = React.useState('');
  const [guestClientSearchQuery, setGuestClientSearchQuery] = React.useState<{[guestId: string]: string}>({});
  const [showGuestClientDropdown, setShowGuestClientDropdown] = React.useState<string | null>(null);
  const [showGuestServiceDropdown, setShowGuestServiceDropdown] = React.useState<string | null>(null);
  
  // Collapsible section states
  const [showContactDetails, setShowContactDetails] = React.useState(false);
  const [showNotes, setShowNotes] = React.useState(false);

  // Refs for time dropdown scrolling
  const startTimeDropdownRef = React.useRef<HTMLDivElement>(null);
  const endTimeDropdownRef = React.useRef<HTMLDivElement>(null);
  const serviceDropdownRef = React.useRef<HTMLDivElement>(null);
  const addServiceContainerRef = React.useRef<HTMLDivElement>(null);
  const guestServiceDropdownRefs = React.useRef<{[guestId: string]: HTMLDivElement | null}>({});
  const [editingServiceId, setEditingServiceId] = React.useState<string | null>(null);

  // Open Block dropdown states
  const [showOpenBlockStartTimeDropdown, setShowOpenBlockStartTimeDropdown] = React.useState(false);
  const [showOpenBlockEndTimeDropdown, setShowOpenBlockEndTimeDropdown] = React.useState(false);
  const [showOpenBlockDateDropdown, setShowOpenBlockDateDropdown] = React.useState(false);
  const [openBlockStartTimeSearch, setOpenBlockStartTimeSearch] = React.useState('');
  const [openBlockEndTimeSearch, setOpenBlockEndTimeSearch] = React.useState('');
  const [openBlockCalendarMonth, setOpenBlockCalendarMonth] = React.useState(new Date());
  const openBlockStartTimeDropdownRef = React.useRef<HTMLDivElement>(null);
  const openBlockEndTimeDropdownRef = React.useRef<HTMLDivElement>(null);

  // Closed Block dropdown states
  const [showClosedBlockStartTimeDropdown, setShowClosedBlockStartTimeDropdown] = React.useState(false);
  const [showClosedBlockEndTimeDropdown, setShowClosedBlockEndTimeDropdown] = React.useState(false);
  const [showClosedBlockDateDropdown, setShowClosedBlockDateDropdown] = React.useState(false);
  const [closedBlockStartTimeSearch, setClosedBlockStartTimeSearch] = React.useState('');
  const [closedBlockEndTimeSearch, setClosedBlockEndTimeSearch] = React.useState('');
  const [closedBlockCalendarMonth, setClosedBlockCalendarMonth] = React.useState(new Date());
  const closedBlockStartTimeDropdownRef = React.useRef<HTMLDivElement>(null);
  const closedBlockEndTimeDropdownRef = React.useRef<HTMLDivElement>(null);

  // Hours Edit dropdown states
  const [showHoursStartTimeDropdown, setShowHoursStartTimeDropdown] = React.useState(false);
  const [showHoursEndTimeDropdown, setShowHoursEndTimeDropdown] = React.useState(false);

  // Calendar zoom state (pixels per minute)
  const [pixelsPerMinute, setPixelsPerMinute] = React.useState(3); // Default: 3px/min = 180px/hour
  
  // Mobile tap-to-expand state
  const [tapExpandedAppointmentId, setTapExpandedAppointmentId] = React.useState<string | null>(null);

  // Auto-Fit & Scroll feature state
  const [suggestedGap, setSuggestedGap] = React.useState<{startTime: string, endTime: string, startMinutes: number, date: Date} | null>(null);
  const [nextAvailableDate, setNextAvailableDate] = React.useState<{date: Date, gap: {startTime: string, endTime: string, startMinutes: number}} | null>(null);
  const [splitSuggestions, setSplitSuggestions] = React.useState<Array<{startTime: string, endTime: string, durationMinutes: number}> | null>(null);
  const calendarContainerRef = React.useRef<HTMLDivElement>(null);
  const suggestedGapRef = React.useRef<HTMLDivElement>(null);
  const lastAutoFillConfig = React.useRef<string>(''); // Track last config to prevent loops
  const isManuallyViewingGap = React.useRef<boolean>(false); // Track if user is manually viewing a gap
  const [preservedFormDate, setPreservedFormDate] = React.useState<string>(''); // Preserve the date user was working on

  // Notification panel state
  const [showNotifications, setShowNotifications] = React.useState(false);

  // Smart Gap Finder state - Three recommendation modes
  const [smartGapRecommendations, setSmartGapRecommendations] = React.useState<{
    globalEarliest: {date: Date, gap: {startTime: string, endTime: string, startMinutes: number}} | null;
    currentDateEarliest: {startTime: string, endTime: string, startMinutes: number} | null;
    nextAvailable: {date: Date, gap: {startTime: string, endTime: string, startMinutes: number}} | null;
  }>({
    globalEarliest: null,
    currentDateEarliest: null,
    nextAvailable: null
  });

  // Smart Gap Finder UI state for smooth transitions
  const [viewingRecommendation, setViewingRecommendation] = React.useState<'globalEarliest' | 'currentDateEarliest' | null>(null);
  const [recommendationFeedback, setRecommendationFeedback] = React.useState<string | null>(null);
  const [originalSelectedDate, setOriginalSelectedDate] = React.useState<Date | null>(null);

  // Preview Mode state - allows exploring recommendations without commitment
  const [isPreviewMode, setIsPreviewMode] = React.useState(false);
  const [previewOriginalDate, setPreviewOriginalDate] = React.useState<Date | null>(null);
  
  // Expanded Preview Overlay state
  const [showExpandedPreview, setShowExpandedPreview] = React.useState(false);
  const [expandedPreviewData, setExpandedPreviewData] = React.useState<{
    date: Date;
    gap: {startTime: string, endTime: string, startMinutes: number};
    type: 'globalEarliest' | 'currentDateEarliest';
    label: string;
  } | null>(null);

  // No Available Gap modal state
  const [showNoGapModal, setShowNoGapModal] = React.useState(false);
  const [noGapModalData, setNoGapModalData] = React.useState<{totalDuration: number, hasGuests: boolean, isClosed: boolean} | null>(null);

  // Validation Modal state - for all validation messages
  const [showValidationModal, setShowValidationModal] = React.useState(false);
  const [validationModalData, setValidationModalData] = React.useState<{
    title: string;
    message: string;
    type: 'error' | 'warning' | 'info';
    actionButton?: {label: string, action: () => void};
  } | null>(null);

  // Global Settings state
  const [autoFitGapEnabled, setAutoFitGapEnabled] = React.useState(true);
  const [appointmentCardStyle, setAppointmentCardStyle] = React.useState<'rounded' | 'square'>('square');
  const [showAddAppointmentPrompts, setShowAddAppointmentPrompts] = React.useState(true);
  const [showSettings, setShowSettings] = React.useState(false);

  // Default Availability - simulating backend data
  const [businessAvailability, setBusinessAvailability] = React.useState({
    monday: { isOpen: true, start: '08:00', end: '18:00' },
    tuesday: { isOpen: true, start: '08:00', end: '18:00' },
    wednesday: { isOpen: true, start: '08:00', end: '18:00' },
    thursday: { isOpen: true, start: '08:00', end: '18:00' },
    friday: { isOpen: true, start: '08:00', end: '18:00' },
    saturday: { isOpen: false, start: '', end: '' },
    sunday: { isOpen: false, start: '', end: '' }
  });

  // Business Hours Breaks - per day break management
  const [businessHoursBreaks, setBusinessHoursBreaks] = React.useState<{
    [key: string]: Array<{ id: string; label: string; start: string; end: string }>;
  }>({
    monday: [{ id: '1', label: 'Lunch', start: '12:00', end: '13:00' }],
    tuesday: [{ id: '2', label: 'Lunch', start: '12:00', end: '13:00' }],
    wednesday: [{ id: '3', label: 'Lunch', start: '12:00', end: '13:00' }],
    thursday: [
      { id: '4', label: 'Lunch', start: '12:00', end: '13:00' },
      { id: '5', label: 'Break', start: '15:00', end: '15:15' }
    ],
    friday: [{ id: '6', label: 'Lunch', start: '12:00', end: '13:00' }],
    saturday: [],
    sunday: []
  });

  const [editingBreakDay, setEditingBreakDay] = React.useState<string | null>(null);
  const [showBreakModal, setShowBreakModal] = React.useState(false);
  const [editingBreak, setEditingBreak] = React.useState<{ id: string; label: string; start: string; end: string } | null>(null);
  const [breakFormData, setBreakFormData] = React.useState({ label: 'Break', start: '12:00', end: '13:00' });

  // Edit Hours state
  const [editingHoursDay, setEditingHoursDay] = React.useState<string | null>(null);
  const [showEditHoursModal, setShowEditHoursModal] = React.useState(false);
  const [hoursFormData, setHoursFormData] = React.useState({ start: '08:00', end: '18:00' });

  // Helper to get business hours for a specific date
  const getBusinessHoursForDate = React.useCallback((date: Date) => {
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[date.getDay()] as keyof typeof businessAvailability;
    const dayAvailability = businessAvailability[dayName];
    
    if (!dayAvailability.isOpen) {
      return null; // Closed on this day
    }
    
    // Convert time strings to minutes
    const [startHours, startMinutes] = dayAvailability.start.split(':').map(Number);
    const [endHours, endMinutes] = dayAvailability.end.split(':').map(Number);
    
    return {
      startMinutes: startHours * 60 + startMinutes,
      endMinutes: endHours * 60 + endMinutes
    };
  }, [businessAvailability]);

  // Break management functions
  const handleAddBreak = (day: string) => {
    setEditingBreakDay(day);
    setEditingBreak(null);
    setBreakFormData({ label: 'Break', start: '12:00', end: '13:00' });
    setShowBreakModal(true);
  };

  const handleEditBreak = (day: string, breakItem: { id: string; label: string; start: string; end: string }) => {
    setEditingBreakDay(day);
    setEditingBreak(breakItem);
    setBreakFormData({ label: breakItem.label, start: breakItem.start, end: breakItem.end });
    setShowBreakModal(true);
  };

  const handleDeleteBreak = (day: string, breakId: string) => {
    setBusinessHoursBreaks(prev => ({
      ...prev,
      [day]: prev[day].filter(b => b.id !== breakId)
    }));
  };

  const handleSaveBreak = () => {
    if (!editingBreakDay) return;

    if (editingBreak) {
      // Editing existing break
      setBusinessHoursBreaks(prev => ({
        ...prev,
        [editingBreakDay]: prev[editingBreakDay].map(b => 
          b.id === editingBreak.id 
            ? { ...b, ...breakFormData }
            : b
        )
      }));
    } else {
      // Adding new break
      const newBreak = {
        id: Date.now().toString(),
        ...breakFormData
      };
      setBusinessHoursBreaks(prev => ({
        ...prev,
        [editingBreakDay]: [...(prev[editingBreakDay] || []), newBreak]
      }));
    }

    setShowBreakModal(false);
    setEditingBreakDay(null);
    setEditingBreak(null);
  };

  const toggleDayOpen = (day: string) => {
    setBusinessAvailability(prev => ({
      ...prev,
      [day]: { ...prev[day as keyof typeof prev], isOpen: !prev[day as keyof typeof prev].isOpen }
    }));
  };

  // Edit hours handlers
  const openEditHoursModal = (day: string) => {
    const dayData = businessAvailability[day as keyof typeof businessAvailability];
    setEditingHoursDay(day);
    setHoursFormData({
      start: dayData.start || '08:00',
      end: dayData.end || '18:00'
    });
    setShowEditHoursModal(true);
  };

  const saveEditedHours = () => {
    if (!editingHoursDay) return;

    // Validate that start time is before end time
    const [startHours, startMinutes] = hoursFormData.start.split(':').map(Number);
    const [endHours, endMinutes] = hoursFormData.end.split(':').map(Number);
    const startTime = startHours * 60 + startMinutes;
    const endTime = endHours * 60 + endMinutes;

    if (startTime >= endTime) {
      showValidationMessage('Invalid Time', 'Start time must be before end time', 'error');
      return;
    }

    setBusinessAvailability(prev => ({
      ...prev,
      [editingHoursDay]: {
        ...prev[editingHoursDay as keyof typeof prev],
        start: hoursFormData.start,
        end: hoursFormData.end
      }
    }));

    setShowEditHoursModal(false);
    setEditingHoursDay(null);
    toast.success('Hours updated successfully');
  };

  // Helper function to show validation modal
  const showValidationMessage = (title: string, message: string, type: 'error' | 'warning' | 'info' = 'error', actionButton?: {label: string, action: () => void}) => {
    setValidationModalData({ title, message, type, actionButton });
    setShowValidationModal(true);
  };

  // Service options with durations in minutes
  const serviceOptions = [
    { value: 'haircut', label: 'Haircut', price: '45', duration: 30 },
    { value: 'color', label: 'Hair Color', price: '120', duration: 90 },
    { value: 'highlights', label: 'Highlights', price: '150', duration: 120 },
    { value: 'blowout', label: 'Blowout', price: '35', duration: 30 },
    { value: 'manicure', label: 'Manicure', price: '30', duration: 45 },
    { value: 'pedicure', label: 'Pedicure', price: '40', duration: 60 },
    { value: 'facial', label: 'Facial', price: '85', duration: 60 },
    { value: 'massage', label: 'Massage (60min)', price: '100', duration: 60 },
    { value: 'waxing', label: 'Waxing', price: '25', duration: 20 },
    { value: 'custom', label: 'Custom Service', price: '', duration: 30 }
  ];

  // Helper function to get pastel background color based on service type
  const getServiceColor = (serviceName: string): {bg: string, border: string} => {
    const lowerService = serviceName.toLowerCase();
    
    // Haircut variants - Soft Blue/Purple tones
    if (lowerService.includes('haircut') || lowerService.includes('cut') || lowerService.includes('fade') || lowerService.includes('trim')) {
      return { bg: 'bg-blue-50', border: 'border-l-blue-400' };
    }
    // Color/Highlights - Warm Pink/Rose tones
    if (lowerService.includes('color') || lowerService.includes('highlight')) {
      return { bg: 'bg-pink-50', border: 'border-l-pink-400' };
    }
    // Blowout/Style - Lavender/Purple tones
    if (lowerService.includes('blowout') || lowerService.includes('style')) {
      return { bg: 'bg-purple-50', border: 'border-l-purple-400' };
    }
    // Manicure - Coral/Orange tones
    if (lowerService.includes('manicure')) {
      return { bg: 'bg-orange-50', border: 'border-l-orange-400' };
    }
    // Pedicure - Teal tones
    if (lowerService.includes('pedicure')) {
      return { bg: 'bg-teal-50', border: 'border-l-teal-400' };
    }
    // Facial - Mint/Green tones
    if (lowerService.includes('facial')) {
      return { bg: 'bg-emerald-50', border: 'border-l-emerald-400' };
    }
    // Massage - Indigo tones
    if (lowerService.includes('massage')) {
      return { bg: 'bg-indigo-50', border: 'border-l-indigo-400' };
    }
    // Waxing - Amber tones
    if (lowerService.includes('wax')) {
      return { bg: 'bg-amber-50', border: 'border-l-amber-400' };
    }
    // Consultation - Cyan tones
    if (lowerService.includes('consultation') || lowerService.includes('consult')) {
      return { bg: 'bg-cyan-50', border: 'border-l-cyan-400' };
    }
    // Beard - Slate tones
    if (lowerService.includes('beard')) {
      return { bg: 'bg-slate-50', border: 'border-l-slate-400' };
    }
    // Default - Light gray
    return { bg: 'bg-gray-50', border: 'border-l-gray-400' };
  };

  // Helper function to get next available time slot (rounded to next 15-minute increment to match dropdown)
  const getNextAvailableTimeSlot = React.useCallback(() => {
    const now = new Date();
    const isToday = isSameDay(selectedDate, now);
    
    // Get business hours for this date
    const businessHours = getBusinessHoursForDate(selectedDate);
    
    // Provider can still manually book on closed days, so use default hours if closed
    const defaultStart = 8 * 60; // 8 AM
    const defaultEnd = 18 * 60; // 6 PM
    
    // Start from current time if today, otherwise start from business opening (or default if closed)
    let startHour = isToday ? now.getHours() : Math.floor((businessHours?.startMinutes ?? defaultStart) / 60);
    let startMinute = isToday ? now.getMinutes() : (businessHours?.startMinutes ?? defaultStart) % 60;
    
    // Round to next 15-minute increment
    const roundedMinutes = Math.ceil(startMinute / 15) * 15;
    if (roundedMinutes >= 60) {
      startHour += 1;
      startMinute = 0;
    } else {
      startMinute = roundedMinutes;
    }
    
    // Convert to minutes for easier comparison
    let currentTimeInMinutes = startHour * 60 + startMinute;
    const endOfDay = businessHours?.endMinutes ?? defaultEnd;
    const appointmentDuration = 60; // Default 60 min slot to check
    
    // Get appointments for the selected date
    const dateString = selectedDate.toISOString().split('T')[0];
    const appointmentsOnDate = appointmentsState.filter(apt => {
      const aptDate = apt.date instanceof Date ? apt.date.toISOString().split('T')[0] : apt.date;
      return aptDate === dateString;
    });
    
    // Helper to convert time string to minutes
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.includes('M') ? timeStr.split(' ') : [timeStr, ''];
      const [hours, minutes] = time.split(':').map(Number);
      if (period) {
        let hour24 = hours;
        if (period === 'PM' && hours !== 12) hour24 += 12;
        if (period === 'AM' && hours === 12) hour24 = 0;
        return hour24 * 60 + minutes;
      }
      return hours * 60 + minutes;
    };
    
    // Find next available slot
    while (currentTimeInMinutes < endOfDay) {
      const slotEnd = currentTimeInMinutes + appointmentDuration;
      
      // Check if this slot conflicts with any existing appointment
      const hasConflict = appointmentsOnDate.some(apt => {
        const aptStart = timeToMinutes(apt.startTime);
        const aptEnd = timeToMinutes(apt.endTime);
        return (currentTimeInMinutes < aptEnd && slotEnd > aptStart);
      });
      
      if (!hasConflict) {
        // Found an available slot - convert to 12-hour format
        const hours = Math.floor(currentTimeInMinutes / 60);
        const minutes = currentTimeInMinutes % 60;
        const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
        const period = hours >= 12 ? 'PM' : 'AM';
        return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
      }
      
      // Move to next 15-minute slot
      currentTimeInMinutes += 15;
    }
    
    // If no slot found, return the rounded current/start time in 12-hour format
    const hour12 = startHour === 0 ? 12 : startHour > 12 ? startHour - 12 : startHour;
    const period = startHour >= 12 ? 'PM' : 'AM';
    return `${hour12}:${startMinute.toString().padStart(2, '0')} ${period}`;
  }, [selectedDate, appointmentsState, getBusinessHoursForDate]);

  // Helper function to add minutes to a time string (24-hour format)
  const addMinutesToTime = (time24: string, minutesToAdd: number): string => {
    const [hours, minutes] = time24.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + minutesToAdd;
    const newHours = Math.floor(totalMinutes / 60) % 24;
    const newMinutes = totalMinutes % 60;
    return `${newHours.toString().padStart(2, '0')}:${newMinutes.toString().padStart(2, '0')}`;
  };

  // Helper function to convert 12-hour time to 24-hour format for comparison
  const time12To24 = (time12: string): string => {
    const [time, period] = time12.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let hour = hours;
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
    return `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  // Helper function to check if current times match the suggested gap
  const isUsingRecommendedGap = React.useMemo(() => {
    if (!suggestedGap || !createFormData.startTime || !createFormData.endTime) return false;
    
    // Convert form times to 24-hour format if they're in 12-hour format
    let formStartTime = createFormData.startTime;
    let formEndTime = createFormData.endTime;
    
    // Check if the times contain AM/PM (12-hour format)
    if (formStartTime.includes('AM') || formStartTime.includes('PM')) {
      formStartTime = time12To24(formStartTime);
    }
    if (formEndTime.includes('AM') || formEndTime.includes('PM')) {
      formEndTime = time12To24(formEndTime);
    }
    
    return formStartTime === suggestedGap.startTime && formEndTime === suggestedGap.endTime;
  }, [suggestedGap, createFormData.startTime, createFormData.endTime]);

  // Helper function to calculate total duration from service cart
  const calculateTotalDuration = React.useCallback((cart: Array<{service: string, quantity: number}>) => {
    return cart.reduce((total, item) => {
      const serviceOption = serviceOptions.find(opt => opt.label === item.service);
      const duration = serviceOption?.duration || 30;
      return total + (duration * item.quantity);
    }, 0);
  }, []);

  // Generate time slots (every 15 minutes) for dropdowns
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const time24 = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        const period = hour >= 12 ? 'PM' : 'AM';
        const time12 = `${hour12}:${minute.toString().padStart(2, '0')} ${period}`;
        slots.push({ value: time24, label: time12 });
      }
    }
    return slots;
  };

  const allTimeSlots = generateTimeSlots();
  
  // ==================== BLOCK OVERLAP & OVERRIDE SYSTEM ====================
  /**
   * CENTRALIZED BLOCK OVERRIDE LOGIC
   * 
   * Core Principles:
   * 1. Latest-is-Truth: When blocks overlap, the NEWER block (by timestamp) takes priority
   * 2. True Overlap Detection: Uses formula (start1 < end2 && end1 > start2) for any overlap
   * 3. PARTIAL OVERRIDE SUPPORT: When blocks partially overlap:
   *    - The overridden block is SPLIT into non-overlapping segments
   *    - The overriding block occupies its full space
   *    - Both blocks display in their respective spaces
   * 4. Date Isolation: Uses .toDateString() - a block on Jan 15 never affects Jan 14
   * 5. Bidirectional: Works both ways - newer OPEN can override older CLOSED, and vice versa
   * 
   * Priority Hierarchy (Highest to Lowest):
   * - Appointments (always block time, cannot be partially overridden)
   * - Newest Block (timestamp determines which block is active when overlapping)
   * - Older Blocks (split into non-overlapping segments if partially overridden)
   * 
   * EDGE CASES:
   * 1. Appointment Partial Override: Appointments CANNOT be partially overridden.
   *    - If a block partially overlaps an appointment, creation is blocked with an error
   *    - User must either completely cover the appointment OR avoid it
   * 
   * 2. Lunch Break Unveiling: When an open block covering lunch is partially overridden by a closed block:
   *    - The open block is split into segments
   *    - Lunch break "unveils" in the regions no longer covered by the open block
   *    - This is handled automatically by the segment-based lunch coverage check
   * 
   * All functions that check blocks MUST use getActiveBlocksForDate() to respect this system.
   */
  
  /**
   * Extract timestamp from block ID (format: 'type-timestamp' or legacy 'type-name-number')
   * Returns 0 for legacy IDs, ensuring they can be overridden by any new block
   */
  const getBlockTimestamp = React.useCallback((block: any): number => {
    if (!block || !block.id) return 0;
    const parts = block.id.split('-');
    const lastPart = parts[parts.length - 1];
    const timestamp = parseInt(lastPart);
    // Date.now() returns 13+ digit timestamps; anything smaller is legacy
    return isNaN(timestamp) || timestamp < 1000000000000 ? 0 : timestamp;
  }, []);

  /**
   * Check if two blocks overlap using the standard formula: (start1 < end2 && end1 > start2)
   */
  const blocksOverlap = React.useCallback((block1: any, block2: any): boolean => {
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const start1 = timeToMinutes(block1.startTime);
    const end1 = timeToMinutes(block1.endTime);
    const start2 = timeToMinutes(block2.startTime);
    const end2 = timeToMinutes(block2.endTime);

    return start1 < end2 && end1 > start2;
  }, []);

  /**
   * Check if block1 completely covers block2 (for override detection)
   */
  const blockCompletelyCovers = React.useCallback((block1: any, block2: any): boolean => {
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const start1 = timeToMinutes(block1.startTime);
    const end1 = timeToMinutes(block1.endTime);
    const start2 = timeToMinutes(block2.startTime);
    const end2 = timeToMinutes(block2.endTime);

    return start1 <= start2 && end1 >= end2;
  }, []);

  /**
   * Get all ACTIVE blocks for a specific date (after filtering out overridden blocks)
   * Rule: Newer blocks override older blocks when they overlap
   * Date isolation: Only return blocks that match the exact date
   * 
   * PARTIAL OVERRIDE LOGIC (DYNAMIC FALLBACK):
   * - Blocks are now PERMANENTLY split when created (in handleAddOpenBlock/handleAddClosedBlock)
   * - This function provides dynamic splitting as a fallback for legacy data or edge cases
   * - In normal operation, blocks in state are already split, so this mostly just filters by date
   */
  const getActiveBlocksForDate = React.useCallback((date: Date, blockType: 'open' | 'closed' | 'both' = 'both') => {
    const targetDateString = date.toDateString();
    
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };
    
    const minutesToTime = (minutes: number): string => {
      let hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      const period = hours >= 12 ? 'PM' : 'AM';
      if (hours > 12) hours -= 12;
      if (hours === 0) hours = 12;
      return `${hours}:${mins.toString().padStart(2, '0')} ${period}`;
    };
    
    // Get blocks for this specific date
    const dateOpenBlocks = openBlocks.filter(block => {
      if (!block || !block.date) return false;
      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
      return blockDate.toDateString() === targetDateString;
    });

    const dateClosedBlocks = closedBlocks.filter(block => {
      if (!block || !block.date) return false;
      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
      return blockDate.toDateString() === targetDateString;
    });

    // Process blocks with partial override logic
    let processedOpenBlocks: any[] = [];
    let processedClosedBlocks: any[] = [];

    // Process each open block - split if partially overridden by newer closed blocks
    dateOpenBlocks.forEach(openBlock => {
      const openStart = timeToMinutes(openBlock.startTime);
      const openEnd = timeToMinutes(openBlock.endTime);
      const openTimestamp = getBlockTimestamp(openBlock);
      
      // Find all newer closed blocks that overlap with this open block
      const overlappingClosedBlocks = dateClosedBlocks.filter(closedBlock => {
        const closedTimestamp = getBlockTimestamp(closedBlock);
        if (closedTimestamp <= openTimestamp) return false; // Only newer blocks override
        
        const closedStart = timeToMinutes(closedBlock.startTime);
        const closedEnd = timeToMinutes(closedBlock.endTime);
        return openStart < closedEnd && openEnd > closedStart; // Check for overlap
      });
      
      if (overlappingClosedBlocks.length === 0) {
        // No overrides, keep the full block
        processedOpenBlocks.push(openBlock);
      } else {
        // Split the open block around overlapping closed blocks
        console.log(`🔄 Splitting open block "${openBlock.id}" (${openBlock.startTime}-${openBlock.endTime}) due to ${overlappingClosedBlocks.length} newer closed block(s)`);
        let remainingSegments = [{ start: openStart, end: openEnd }];
        
        overlappingClosedBlocks.forEach(closedBlock => {
          const closedStart = timeToMinutes(closedBlock.startTime);
          const closedEnd = timeToMinutes(closedBlock.endTime);
          
          const newSegments: any[] = [];
          remainingSegments.forEach(segment => {
            if (closedStart >= segment.end || closedEnd <= segment.start) {
              // No overlap with this segment
              newSegments.push(segment);
            } else {
              // Partial or complete overlap - split the segment
              if (segment.start < closedStart) {
                // Keep the part before the closed block
                newSegments.push({ start: segment.start, end: closedStart });
              }
              if (segment.end > closedEnd) {
                // Keep the part after the closed block
                newSegments.push({ start: closedEnd, end: segment.end });
              }
            }
          });
          remainingSegments = newSegments;
        });
        
        // Create split blocks for each remaining segment
        remainingSegments.forEach((segment, index) => {
          console.log(`  ✂️ Created split segment ${index + 1}/${remainingSegments.length}: ${minutesToTime(segment.start)}-${minutesToTime(segment.end)}`);
          processedOpenBlocks.push({
            ...openBlock,
            id: `${openBlock.id}-split-${index}`,
            startTime: minutesToTime(segment.start),
            endTime: minutesToTime(segment.end),
            isPartialOverride: true,
            originalBlockId: openBlock.id
          });
        });
      }
    });

    // Process each closed block - split if partially overridden by newer open blocks
    dateClosedBlocks.forEach(closedBlock => {
      const closedStart = timeToMinutes(closedBlock.startTime);
      const closedEnd = timeToMinutes(closedBlock.endTime);
      const closedTimestamp = getBlockTimestamp(closedBlock);
      
      // Find all newer open blocks that overlap with this closed block
      const overlappingOpenBlocks = dateOpenBlocks.filter(openBlock => {
        const openTimestamp = getBlockTimestamp(openBlock);
        if (openTimestamp <= closedTimestamp) return false; // Only newer blocks override
        
        const openStart = timeToMinutes(openBlock.startTime);
        const openEnd = timeToMinutes(openBlock.endTime);
        return closedStart < openEnd && closedEnd > openStart; // Check for overlap
      });
      
      if (overlappingOpenBlocks.length === 0) {
        // No overrides, keep the full block
        processedClosedBlocks.push(closedBlock);
      } else {
        // Split the closed block around overlapping open blocks
        console.log(`🔄 Splitting closed block "${closedBlock.id}" (${closedBlock.startTime}-${closedBlock.endTime}) due to ${overlappingOpenBlocks.length} newer open block(s)`);
        let remainingSegments = [{ start: closedStart, end: closedEnd }];
        
        overlappingOpenBlocks.forEach(openBlock => {
          const openStart = timeToMinutes(openBlock.startTime);
          const openEnd = timeToMinutes(openBlock.endTime);
          
          const newSegments: any[] = [];
          remainingSegments.forEach(segment => {
            if (openStart >= segment.end || openEnd <= segment.start) {
              // No overlap with this segment
              newSegments.push(segment);
            } else {
              // Partial or complete overlap - split the segment
              if (segment.start < openStart) {
                // Keep the part before the open block
                newSegments.push({ start: segment.start, end: openStart });
              }
              if (segment.end > openEnd) {
                // Keep the part after the open block
                newSegments.push({ start: openEnd, end: segment.end });
              }
            }
          });
          remainingSegments = newSegments;
        });
        
        // Create split blocks for each remaining segment
        remainingSegments.forEach((segment, index) => {
          console.log(`  ✂️ Created split segment ${index + 1}/${remainingSegments.length}: ${minutesToTime(segment.start)}-${minutesToTime(segment.end)}`);
          processedClosedBlocks.push({
            ...closedBlock,
            id: `${closedBlock.id}-split-${index}`,
            startTime: minutesToTime(segment.start),
            endTime: minutesToTime(segment.end),
            isPartialOverride: true,
            originalBlockId: closedBlock.id
          });
        });
      }
    });

    // Log summary if any blocks were split
    const totalSplitOpen = processedOpenBlocks.filter(b => b.isPartialOverride).length;
    const totalSplitClosed = processedClosedBlocks.filter(b => b.isPartialOverride).length;
    if (totalSplitOpen > 0 || totalSplitClosed > 0) {
      console.log(`📊 Partial Override Summary for ${date.toDateString()}:`);
      if (totalSplitOpen > 0) console.log(`   • ${totalSplitOpen} open block segment(s)`);
      if (totalSplitClosed > 0) console.log(`   • ${totalSplitClosed} closed block segment(s)`);
    }
    
    // Return based on requested type
    if (blockType === 'open') return processedOpenBlocks;
    if (blockType === 'closed') return processedClosedBlocks;
    return { open: processedOpenBlocks, closed: processedClosedBlocks };
  }, [openBlocks, closedBlocks, getBlockTimestamp]);

  /**
   * Check if a specific time slot is available (not blocked by appointments or active closed blocks)
   * Takes into account the override system - only considers ACTIVE blocks
   */
  const isTimeSlotAvailable = React.useCallback((timeStr: string, date: Date): boolean => {
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const checkMinutes = timeToMinutes(timeStr);
    const dateString = date.toDateString();

    // Check active open blocks first (they make time available)
    const activeBlocks = getActiveBlocksForDate(date, 'both') as { open: any[], closed: any[] };
    const hasActiveOpenBlock = activeBlocks.open.some(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return checkMinutes >= blockStart && checkMinutes < blockEnd;
    });

    // If there's an active open block, time is available
    if (hasActiveOpenBlock) return true;

    // Check active closed blocks (they block time)
    const hasActiveClosedBlock = activeBlocks.closed.some(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return checkMinutes >= blockStart && checkMinutes < blockEnd;
    });

    // If there's an active closed block, time is NOT available
    if (hasActiveClosedBlock) return false;

    // Check appointments (they always block time)
    const hasAppointment = appointmentsState.some(apt => {
      const aptDate = apt.date instanceof Date ? apt.date : new Date(apt.date);
      if (aptDate.toDateString() !== dateString) return false;
      const aptStart = timeToMinutes(apt.startTime);
      const aptEnd = timeToMinutes(apt.endTime);
      return checkMinutes >= aptStart && checkMinutes < aptEnd;
    });

    return !hasAppointment;
  }, [appointmentsState, getActiveBlocksForDate]);
  
  // ==================== END BLOCK OVERLAP SYSTEM ====================
  
  // Helper function to check if a time is blocked (wrapper for backwards compatibility)
  const isTimeBlocked = (timeStr: string, date: string) => {
    const dateObj = new Date(date + 'T00:00:00');
    return !isTimeSlotAvailable(timeStr, dateObj);
  };
  
  // Get available time slots for appointment creation
  // Returns ALL time slots - validation with clear error messages handles restrictions
  const getAvailableTimeSlots = (date: string) => {
    return allTimeSlots; // Show all hours - proper validation handles booking restrictions
  };

  // Utility function to find the earliest available gap for Auto-Fit & Scroll
  const findEarliestGap = React.useCallback((totalDurationMinutes: number, dateToCheck: Date, allowPastDates: boolean = false) => {
    if (totalDurationMinutes <= 0) return null;

    const dateString = dateToCheck.toISOString().split('T')[0];
    const now = new Date();
    
    // Helper to convert time string (12-hour format with AM/PM) to minutes
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    // Helper to convert minutes to 24-hour time string
    const minutesToTime24 = (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    };

    // Helper to convert minutes to 12-hour time string with AM/PM
    const minutesToTime12 = (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      const period = hours >= 12 ? 'PM' : 'AM';
      return `${hour12}:${mins.toString().padStart(2, '0')} ${period}`;
    };

    // Get appointments for the selected date
    const appointmentsOnDate = appointmentsState.filter(apt => {
      const aptDate = apt.date instanceof Date ? apt.date.toISOString().split('T')[0] : apt.date;
      return aptDate === dateString;
    });

    // Build array of occupied time ranges (appointments + closed blocks + lunch)
    const occupiedRanges: Array<{start: number, end: number}> = [];

    // Add appointments
    appointmentsOnDate.forEach(apt => {
      occupiedRanges.push({
        start: timeToMinutes(apt.startTime),
        end: timeToMinutes(apt.endTime)
      });
    });

    // Add ACTIVE closed blocks for this date (using centralized override system)
    const activeBlocksOnDate = getActiveBlocksForDate(dateToCheck, 'both') as { open: any[], closed: any[] };
    activeBlocksOnDate.closed.forEach(block => {
      occupiedRanges.push({
        start: timeToMinutes(block.startTime),
        end: timeToMinutes(block.endTime)
      });
    });

    // Get ACTIVE open blocks on this date (needed for lunch check)
    const openBlocksOnDate = activeBlocksOnDate.open;

    // Add hardcoded lunch break (12:00 PM - 12:30 PM) - BUT only if NOT covered by an open block
    const lunchStart = 12 * 60; // 12:00 PM
    const lunchEnd = 12 * 60 + 30; // 12:30 PM
    
    // Edge Case 2: Handle partial lunch coverage by open blocks
    // If an open block partially covers lunch (e.g., due to being partially overridden by a closed block),
    // we need to add the UNCOVERED lunch segments as occupied time
    
    // Find all segments of lunch that are NOT covered by any active open block
    let uncoveredLunchSegments = [{ start: lunchStart, end: lunchEnd }];
    
    openBlocksOnDate.forEach(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      
      // Check if this open block overlaps with any uncovered lunch segment
      const newSegments: any[] = [];
      uncoveredLunchSegments.forEach(segment => {
        if (blockStart >= segment.end || blockEnd <= segment.start) {
          // No overlap - keep this lunch segment uncovered
          newSegments.push(segment);
        } else {
          // Overlap - split the lunch segment around the open block
          if (segment.start < blockStart) {
            // Keep the lunch part before the open block
            newSegments.push({ start: segment.start, end: blockStart });
          }
          if (segment.end > blockEnd) {
            // Keep the lunch part after the open block
            newSegments.push({ start: blockEnd, end: segment.end });
          }
          // The overlapping part is NOT added (it's covered by the open block)
        }
      });
      uncoveredLunchSegments = newSegments;
    });
    
    // Add all uncovered lunch segments as occupied time
    uncoveredLunchSegments.forEach(segment => {
      occupiedRanges.push(segment);
    });

    // Sort occupied ranges by start time
    occupiedRanges.sort((a, b) => a.start - b.start);

    // Get business hours for this specific date
    const businessHours = getBusinessHoursForDate(dateToCheck);
    
    // Build available ranges based on business hours and open blocks
    let availableRanges: Array<{start: number, end: number}> = [];
    
    if (businessHours === null) {
      // Day is CLOSED (weekend or closed day)
      // ONLY open blocks make time available - no default hours
      openBlocksOnDate.forEach(block => {
        availableRanges.push({
          start: timeToMinutes(block.startTime),
          end: timeToMinutes(block.endTime)
        });
      });
      
      // If no open blocks exist on a closed day, no time is available
      if (availableRanges.length === 0) {
        return null; // No availability on closed days without open blocks
      }
    } else {
      // Day is OPEN - start with regular business hours as the base
      availableRanges = [{
        start: businessHours.startMinutes,
        end: businessHours.endMinutes
      }];
      
      // Open blocks EXTEND availability beyond business hours or override lunch
      openBlocksOnDate.forEach(block => {
        const blockStart = timeToMinutes(block.startTime);
        const blockEnd = timeToMinutes(block.endTime);
        
        // Add open blocks that are outside business hours (extending availability)
        if (blockEnd <= businessHours.startMinutes || blockStart >= businessHours.endMinutes) {
          availableRanges.push({ start: blockStart, end: blockEnd });
        }
        // Open blocks within business hours just override lunch/closed blocks (already handled)
      });
    }
    
    // Open blocks EXTEND availability by overriding blocking times (like lunch)
    // They don't replace business hours, they just make normally blocked times available
    // The occupied ranges already exclude lunch if an open block covers it
    
    // Sort available ranges by start time
    availableRanges.sort((a, b) => a.start - b.start);

    // Check if the selected date is today or in the past
    const isToday = dateToCheck.toDateString() === now.toDateString();
    const isPast = dateToCheck < now;
    
    // If the date is in the past, no gaps are available (unless explicitly allowed)
    if (isPast && !isToday && !allowPastDates) {
      return null;
    }
    
    // Get current time in minutes for today comparison
    const currentMinutes = isToday ? now.getHours() * 60 + now.getMinutes() : 0;

    // Search for gaps within each available range
    for (const availableRange of availableRanges) {
      // Adjust search start for current time if it's today
      let rangeSearchStart = availableRange.start;
      if (isToday) {
        rangeSearchStart = Math.max(availableRange.start, currentMinutes);
      }
      
      // If search start is past the range end, skip this range
      if (rangeSearchStart >= availableRange.end) {
        continue;
      }
      
      // Check if the duration can even fit in this range
      if (availableRange.end - rangeSearchStart < totalDurationMinutes) {
        continue;
      }
      
      // Find occupied ranges that overlap with this available range
      const overlappingOccupied = occupiedRanges.filter(occ => 
        occ.start < availableRange.end && occ.end > availableRange.start
      );
      
      if (overlappingOccupied.length === 0) {
        // No appointments in this range - entire range is free
        // rangeSearchStart is already adjusted for current time on today (line 574)
        // so if we reach here, the gap is valid and in the future
        return {
          startTime: minutesToTime24(rangeSearchStart),
          endTime: minutesToTime24(rangeSearchStart + totalDurationMinutes),
          startMinutes: rangeSearchStart
        };
      }
      
      // Check gap before first overlapping appointment
      const firstOverlapping = overlappingOccupied[0];
      const gapBeforeFirst = Math.min(firstOverlapping.start, availableRange.end) - rangeSearchStart;
      if (gapBeforeFirst >= totalDurationMinutes) {
        // rangeSearchStart is already >= current time for today
        return {
          startTime: minutesToTime24(rangeSearchStart),
          endTime: minutesToTime24(rangeSearchStart + totalDurationMinutes),
          startMinutes: rangeSearchStart
        };
      }
      
      // Check gaps between overlapping appointments
      for (let i = 0; i < overlappingOccupied.length - 1; i++) {
        const currentEnd = overlappingOccupied[i].end;
        const nextStart = overlappingOccupied[i + 1].start;
        
        // Constrain gap to available range
        const gapStart = Math.max(currentEnd, rangeSearchStart);
        const gapEnd = Math.min(nextStart, availableRange.end);
        const gapSize = gapEnd - gapStart;
        
        if (gapSize >= totalDurationMinutes) {
          // gapStart is constrained by rangeSearchStart which is already >= current time
          return {
            startTime: minutesToTime24(gapStart),
            endTime: minutesToTime24(gapStart + totalDurationMinutes),
            startMinutes: gapStart
          };
        }
      }
      
      // Check gap after last overlapping appointment
      const lastOverlapping = overlappingOccupied[overlappingOccupied.length - 1];
      const finalGapStart = Math.max(lastOverlapping.end, rangeSearchStart);
      const finalGapSize = availableRange.end - finalGapStart;
      if (finalGapSize >= totalDurationMinutes) {
        // finalGapStart is constrained by rangeSearchStart which is already >= current time
        return {
          startTime: minutesToTime24(finalGapStart),
          endTime: minutesToTime24(finalGapStart + totalDurationMinutes),
          startMinutes: finalGapStart
        };
      }
    }

    // No gap found in any available range
    return null;
  }, [appointmentsState, getActiveBlocksForDate, getBusinessHoursForDate]);

  // Function to find all available gaps on a date for split appointment suggestions
  const findAllGapsOnDate = React.useCallback((dateToCheck: Date, minDuration: number = 30) => {
    const dateString = dateToCheck.toISOString().split('T')[0];
    
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const minutesToTime24 = (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    };

    const appointmentsOnDate = appointmentsState.filter(apt => {
      const aptDate = apt.date instanceof Date ? apt.date.toISOString().split('T')[0] : apt.date;
      return aptDate === dateString;
    });

    const occupiedRanges: Array<{start: number, end: number}> = [];

    appointmentsOnDate.forEach(apt => {
      occupiedRanges.push({
        start: timeToMinutes(apt.startTime),
        end: timeToMinutes(apt.endTime)
      });
    });

    // Add ACTIVE closed blocks for this date (using centralized override system)
    const activeBlocksOnDate = getActiveBlocksForDate(dateToCheck, 'both') as { open: any[], closed: any[] };
    activeBlocksOnDate.closed.forEach(block => {
      occupiedRanges.push({
        start: timeToMinutes(block.startTime),
        end: timeToMinutes(block.endTime)
      });
    });

    // Get ACTIVE open blocks on this date (needed for lunch check and availability)
    const openBlocksOnDate = activeBlocksOnDate.open;

    // Add hardcoded lunch break (12:00 PM - 12:30 PM) - BUT only if NOT covered by an open block
    const lunchStart = 12 * 60; // 12:00 PM
    const lunchEnd = 12 * 60 + 30; // 12:30 PM
    
    // Find all segments of lunch that are NOT covered by any active open block
    let uncoveredLunchSegments = [{ start: lunchStart, end: lunchEnd }];
    
    openBlocksOnDate.forEach(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      
      // Check if this open block overlaps with any uncovered lunch segment
      const newSegments: any[] = [];
      uncoveredLunchSegments.forEach(segment => {
        if (blockStart >= segment.end || blockEnd <= segment.start) {
          // No overlap - keep this lunch segment uncovered
          newSegments.push(segment);
        } else {
          // Overlap - split the lunch segment around the open block
          if (segment.start < blockStart) {
            // Keep the lunch part before the open block
            newSegments.push({ start: segment.start, end: blockStart });
          }
          if (segment.end > blockEnd) {
            // Keep the lunch part after the open block
            newSegments.push({ start: blockEnd, end: segment.end });
          }
          // The overlapping part is NOT added (it's covered by the open block)
        }
      });
      uncoveredLunchSegments = newSegments;
    });
    
    // Add all uncovered lunch segments as occupied time
    uncoveredLunchSegments.forEach(segment => {
      occupiedRanges.push(segment);
    });

    occupiedRanges.sort((a, b) => a.start - b.start);

    const businessHours = getBusinessHoursForDate(dateToCheck);

    // Build available ranges based on business hours and open blocks
    // openBlocksOnDate was already populated above from getActiveBlocksForDate
    let availableRanges: Array<{start: number, end: number}> = [];
    
    if (businessHours === null) {
      // Day is CLOSED (weekend or closed day)
      // ONLY open blocks make time available - no default hours
      availableRanges = openBlocksOnDate.map(block => ({
        start: timeToMinutes(block.startTime),
        end: timeToMinutes(block.endTime)
      }));
      
      // If no open blocks exist on a closed day, no time is available
      if (availableRanges.length === 0) {
        return []; // No availability on closed days without open blocks
      }
    } else {
      // Day is OPEN - start with regular business hours as the base
      availableRanges = [{
        start: businessHours.startMinutes,
        end: businessHours.endMinutes
      }];
      
      // Open blocks EXTEND availability beyond business hours
      openBlocksOnDate.forEach(block => {
        const blockStart = timeToMinutes(block.startTime);
        const blockEnd = timeToMinutes(block.endTime);
        
        // Add open blocks that are outside business hours (extending availability)
        if (blockEnd <= businessHours.startMinutes || blockStart >= businessHours.endMinutes) {
          availableRanges.push({ start: blockStart, end: blockEnd });
        }
        // Open blocks within business hours just override lunch/closed blocks (already handled)
      });
    }
    
    // Sort available ranges by start time
    availableRanges.sort((a, b) => a.start - b.start);

    const now = new Date();
    const isToday = dateToCheck.toDateString() === now.toDateString();
    const isPast = dateToCheck < now;
    
    // If the date is in the past, no gaps are available
    if (isPast && !isToday) {
      return [];
    }
    
    const currentMinutes = isToday ? now.getHours() * 60 + now.getMinutes() : 0;

    const gaps: Array<{startTime: string, endTime: string, startMinutes: number, durationMinutes: number}> = [];

    // Search for gaps within each available range
    for (const availableRange of availableRanges) {
      // Adjust search start for current time if it's today
      let rangeSearchStart = availableRange.start;
      if (isToday) {
        rangeSearchStart = Math.max(availableRange.start, currentMinutes);
      }
      
      // If search start is past the range end, skip this range
      if (rangeSearchStart >= availableRange.end) {
        continue;
      }
      
      // Find occupied ranges that overlap with this available range
      const overlappingOccupied = occupiedRanges.filter(occ => 
        occ.start < availableRange.end && occ.end > availableRange.start
      );
      
      if (overlappingOccupied.length === 0) {
        // No appointments in this range - entire range is free
        const duration = availableRange.end - rangeSearchStart;
        if (duration >= minDuration) {
          gaps.push({
            startTime: minutesToTime24(rangeSearchStart),
            endTime: minutesToTime24(availableRange.end),
            startMinutes: rangeSearchStart,
            durationMinutes: duration
          });
        }
        continue;
      }
      
      // Check gap before first overlapping appointment
      const firstOverlapping = overlappingOccupied[0];
      const gapBeforeFirst = Math.min(firstOverlapping.start, availableRange.end) - rangeSearchStart;
      if (gapBeforeFirst >= minDuration) {
        gaps.push({
          startTime: minutesToTime24(rangeSearchStart),
          endTime: minutesToTime24(Math.min(firstOverlapping.start, availableRange.end)),
          startMinutes: rangeSearchStart,
          durationMinutes: gapBeforeFirst
        });
      }
      
      // Check gaps between overlapping appointments
      for (let i = 0; i < overlappingOccupied.length - 1; i++) {
        const currentEnd = overlappingOccupied[i].end;
        const nextStart = overlappingOccupied[i + 1].start;
        
        // Constrain gap to available range
        const gapStart = Math.max(currentEnd, rangeSearchStart);
        const gapEnd = Math.min(nextStart, availableRange.end);
        const gapSize = gapEnd - gapStart;
        
        if (gapSize >= minDuration) {
          gaps.push({
            startTime: minutesToTime24(gapStart),
            endTime: minutesToTime24(gapEnd),
            startMinutes: gapStart,
            durationMinutes: gapSize
          });
        }
      }
      
      // Check gap after last overlapping appointment
      const lastOverlapping = overlappingOccupied[overlappingOccupied.length - 1];
      const finalGapStart = Math.max(lastOverlapping.end, rangeSearchStart);
      const finalGapSize = availableRange.end - finalGapStart;
      if (finalGapSize >= minDuration) {
        gaps.push({
          startTime: minutesToTime24(finalGapStart),
          endTime: minutesToTime24(availableRange.end),
          startMinutes: finalGapStart,
          durationMinutes: finalGapSize
        });
      }
    }

    return gaps;
  }, [appointmentsState, getActiveBlocksForDate, getBusinessHoursForDate]);

  // Function to find the next available date where the appointment can fit
  const findNextAvailableDate = React.useCallback((totalDurationMinutes: number, startFromDate: Date) => {
    // Search up to 30 days ahead
    const maxDaysToSearch = 30;
    
    for (let daysAhead = 1; daysAhead <= maxDaysToSearch; daysAhead++) {
      const testDate = new Date(startFromDate);
      testDate.setDate(testDate.getDate() + daysAhead);
      
      const gap = findEarliestGap(totalDurationMinutes, testDate);
      if (gap) {
        return { date: testDate, gap };
      }
    }
    
    return null;
  }, [findEarliestGap]);

  // Function to find the global earliest gap (searches from today across all dates, including current date)
  const findGlobalEarliestGap = React.useCallback((totalDurationMinutes: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDaysToSearch = 60; // Search up to 60 days to find the absolute earliest
    
    for (let daysAhead = 0; daysAhead <= maxDaysToSearch; daysAhead++) {
      const testDate = new Date(today);
      testDate.setDate(testDate.getDate() + daysAhead);
      
      const gap = findEarliestGap(totalDurationMinutes, testDate);
      if (gap) {
        // CRITICAL: Return the testDate (the date we're checking), not today!
        return { date: testDate, gap };
      }
    }
    
    return null;
  }, [findEarliestGap]);

  // Handler for "Find Next Available" option
  const handleFindNextAvailable = React.useCallback(() => {
    if (!noGapModalData) return;

    const result = findNextAvailableDate(noGapModalData.totalDuration, selectedDate);
    
    if (result) {
      // Update the selected date
      setSelectedDate(result.date);
      
      // Auto-fill the form with the found gap
      setCreateFormData(prev => ({
        ...prev,
        date: result.date.toISOString().split('T')[0],
        startTime: result.gap.startTime,
        endTime: result.gap.endTime
      }));
      
      // Close modal
      setShowNoGapModal(false);
      
      // Show success message
      const dateStr = result.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      
      // Convert 24-hour time to 12-hour format for display
      const time24To12 = (time24: string) => {
        const [hours, minutes] = time24.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
        return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
      };
      
      toast.success('Next available slot found!', {
        description: `${dateStr} at ${time24To12(result.gap.startTime)}`,
        duration: 4000
      });
    } else {
      // No gaps found in the next 30 days
      toast.error('No available slots found', {
        description: 'No continuous time slots available in the next 30 days.',
        duration: 5000
      });
      setShowNoGapModal(false);
    }
  }, [noGapModalData, selectedDate, findNextAvailableDate]);

  // Smart Gap Handlers
  const handleAcceptGap = React.useCallback((date: Date, gap: {startTime: string, endTime: string, startMinutes: number}) => {
    const dateLocalStr = formatDateToLocalString(date);
    const calendarViewLocalStr = formatDateToLocalString(calendarViewDate);
    
    // Exit Preview Mode - user is committing to this slot
    setIsPreviewMode(false);
    setPreviewOriginalDate(null);
    
    // Clear the manual viewing flag so auto-fit can work again
    isManuallyViewingGap.current = false;

    // Clear viewing state when accepting
    setViewingRecommendation(null);
    setOriginalSelectedDate(null);
    setRecommendationFeedback(null);

    // Update the preserved date to the accepted gap's date
    setPreservedFormDate(dateLocalStr);

    // Navigate the calendar view to the date if different from current view
    if (dateLocalStr !== calendarViewLocalStr) {
      setCalendarViewDate(new Date(date));
    }

    // Auto-fill ALL form fields (date, start time, end time)
    setCreateFormData(prev => ({
      ...prev,
      date: dateLocalStr,
      startTime: gap.startTime,
      endTime: gap.endTime
    }));

    // Scroll to the gap after a short delay
    setTimeout(() => {
      if (calendarContainerRef.current) {
        const pixelsPerMin = pixelsPerMinute;
        const scrollPosition = gap.startMinutes * pixelsPerMin - 150;
        calendarContainerRef.current.scrollTo({
          top: Math.max(0, scrollPosition),
          behavior: 'smooth'
        });
      }
    }, 300);

    // Show success message
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const time24To12 = (time24: string) => {
      const [hours, minutes] = time24.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };
    
    toast.success('Appointment fields filled', {
      description: `${dateStr} at ${time24To12(gap.startTime)}`,
      duration: 3000
    });
  }, [calendarViewDate, pixelsPerMinute]);

  // Close expanded preview without accepting
  const handleCloseExpandedPreview = React.useCallback(() => {
    setShowExpandedPreview(false);
    setExpandedPreviewData(null);
    
    // Return to original date if we have one
    if (previewOriginalDate) {
      setCalendarViewDate(new Date(previewOriginalDate));
    }
    
    setIsPreviewMode(false);
    setPreviewOriginalDate(null);
    setViewingRecommendation(null);
    setSuggestedGap(null);
    isManuallyViewingGap.current = false;
  }, [previewOriginalDate]);

  // Accept from expanded preview
  const handleAcceptFromPreview = React.useCallback(() => {
    if (!expandedPreviewData) return;
    
    const { date, gap } = expandedPreviewData;
    
    // Close the preview
    setShowExpandedPreview(false);
    setExpandedPreviewData(null);
    
    // Call the main accept handler
    handleAcceptGap(date, gap);
  }, [expandedPreviewData, handleAcceptGap]);

  // Return to original date from preview mode
  const handleReturnToOriginal = React.useCallback(() => {
    if (!previewOriginalDate) return;

    // Exit preview mode
    setIsPreviewMode(false);
    setViewingRecommendation(null);
    setRecommendationFeedback(null);

    // Navigate back to original date
    setCalendarViewDate(new Date(previewOriginalDate));

    // Clear suggested gap highlight
    setSuggestedGap(null);

    // Clear the manual viewing flag
    isManuallyViewingGap.current = false;

    // Reset preview original date
    setPreviewOriginalDate(null);

    // Show feedback
    const dateStr = previewOriginalDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    toast.info('Returned to original view', {
      description: dateStr,
      duration: 2000
    });
  }, [previewOriginalDate]);

  const handleViewGap = React.useCallback((date: Date, gap: {startTime: string, endTime: string, startMinutes: number}, recommendationType?: 'globalEarliest' | 'currentDateEarliest', label?: string) => {
    // Save original date if not already in preview
    if (!isPreviewMode) {
      setPreviewOriginalDate(new Date(calendarViewDate));
      setIsPreviewMode(true);
    }

    // Mark that we're manually viewing a gap
    isManuallyViewingGap.current = true;

    // Track which recommendation is being viewed
    if (recommendationType) {
      setViewingRecommendation(recommendationType);
    }

    // NAVIGATE the calendar view to the recommended date
    setCalendarViewDate(new Date(date));

    // Set the suggested gap to highlight it on the calendar
    setSuggestedGap({ ...gap, date: new Date(date) });

    // Scroll to the gap after a short delay
    setTimeout(() => {
      if (calendarContainerRef.current) {
        const pixelsPerMin = pixelsPerMinute;
        const scrollPosition = gap.startMinutes * pixelsPerMin - 150;
        calendarContainerRef.current.scrollTo({
          top: Math.max(0, scrollPosition),
          behavior: 'smooth'
        });
      }
    }, 300);

    // NOTE: Form fields are NOT updated - this is preview only
  }, [pixelsPerMinute, calendarViewDate, isPreviewMode]);

  // Sync the date picker with calendarViewDate when panel is open
  React.useEffect(() => {
    if (showCreateAppointment) {
      // Only sync the date if we're NOT manually viewing a gap on a different date
      if (!isManuallyViewingGap.current) {
        const localDateStr = formatDateToLocalString(calendarViewDate);
        
        // Preserve this date when modal opens or when navigating normally
        if (!preservedFormDate) {
          setPreservedFormDate(localDateStr);
        }
        
        setCreateFormData(prev => ({
          ...prev,
          date: localDateStr
        }));
      } else {
        // When viewing a gap, keep the form locked to the preserved date
        setCreateFormData(prev => ({
          ...prev,
          date: preservedFormDate
        }));
      }
    } else {
      // Clear the manual viewing flag and preserved date when modal closes
      isManuallyViewingGap.current = false;
      setPreservedFormDate('');
    }
  }, [calendarViewDate, showCreateAppointment, preservedFormDate]);

  // Sync rangePickerMonth with selectedDate when range picker opens
  React.useEffect(() => {
    if (showRangePicker) {
      setRangePickerMonth(new Date(selectedDate));
    }
  }, [showRangePicker, selectedDate]);

  // Handler for "Split Appointments" option
  const handleSplitAppointments = React.useCallback(() => {
    if (!splitSuggestions || splitSuggestions.length === 0) {
      // Fallback for modal usage
      setShowNoGapModal(false);
      toast.info('Split appointments manually', {
        description: 'Create separate appointments for each guest or service group.',
        duration: 5000
      });
      return;
    }
    
    // Helper to convert 24-hour to 12-hour format
    const convertTo12Hour = (time24: string) => {
      const [hours, minutes] = time24.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };
    
    // Create array of all people needing appointments
    const appointments: Array<{
      clientName: string;
      services: Array<{service: string; quantity: number; duration: number; price: number}>;
      totalDuration: number;
      phone: string;
      email: string;
      clientImage?: string;
      clientAvatar?: string;
      isGuest: boolean;
    }> = [];
    
    // Main client
    const mainClientDuration = calculateTotalDuration(serviceCart);
    if (mainClientDuration > 0) {
      appointments.push({
        clientName: createFormData.clientName,
        services: serviceCart,
        totalDuration: mainClientDuration,
        phone: createFormData.phone,
        email: createFormData.email,
        clientImage: createFormData.clientImage,
        clientAvatar: createFormData.clientAvatar,
        isGuest: false
      });
    }
    
    // Guests
    createFormData.guests.forEach(guest => {
      const guestDuration = guest.services.reduce((sum, s) => sum + (s.duration * s.quantity), 0);
      if (guestDuration > 0) {
        appointments.push({
          clientName: guest.name,
          services: guest.services,
          totalDuration: guestDuration,
          phone: createFormData.phone,
          email: createFormData.email,
          isGuest: true
        });
      }
    });
    
    // Sort appointments by duration (longest first) for better gap assignment
    appointments.sort((a, b) => b.totalDuration - a.totalDuration);
    
    // Sort gaps by duration (smallest first) to efficiently use space
    const sortedGaps = [...splitSuggestions].sort((a, b) => a.durationMinutes - b.durationMinutes);
    
    // Assign each appointment to the smallest gap that fits
    const assignments: Array<{
      appointment: typeof appointments[0];
      gap: typeof sortedGaps[0];
      endTime: string;
    }> = [];
    
    const usedGaps = new Set<number>();
    
    appointments.forEach(apt => {
      const gapIndex = sortedGaps.findIndex((gap, idx) => 
        !usedGaps.has(idx) && gap.durationMinutes >= apt.totalDuration
      );
      
      if (gapIndex !== -1) {
        const gap = sortedGaps[gapIndex];
        usedGaps.add(gapIndex);
        
        const [hours, minutes] = gap.startTime.split(':').map(Number);
        const startMinutes = hours * 60 + minutes;
        const endMinutes = startMinutes + apt.totalDuration;
        const endHours = Math.floor(endMinutes / 60);
        const endMins = endMinutes % 60;
        const endTime = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;
        
        assignments.push({
          appointment: apt,
          gap: gap,
          endTime: endTime
        });
      }
    });
    
    if (assignments.length < appointments.length) {
      toast.error('Unable to split appointments', {
        description: 'Not enough suitable gaps for all people. Try adjusting services.',
        duration: 5000
      });
      return;
    }
    
    const newAppointments: Appointment[] = assignments.map(assignment => ({
      id: Math.random().toString(36).substr(2, 9),
      clientName: assignment.appointment.clientName,
      service: assignment.appointment.services.map(s => 
        s.quantity > 1 ? `${s.service} (x${s.quantity})` : s.service
      ).join(', '),
      price: assignment.appointment.services.reduce((sum, s) => sum + (s.price * s.quantity), 0),
      startTime: convertTo12Hour(assignment.gap.startTime),
      endTime: convertTo12Hour(assignment.endTime),
      date: new Date(createFormData.date + 'T00:00:00'),
      status: 'confirmed' as AppointmentStatus,
      phone: assignment.appointment.phone,
      email: assignment.appointment.email,
      notes: (assignment.appointment.isGuest 
        ? `Guest of ${createFormData.clientName}` 
        : createFormData.notes),
      clientImage: assignment.appointment.clientImage,
      clientAvatar: assignment.appointment.clientAvatar,
      guests: []
    }));
    
    setAppointmentsState(prev => [...prev, ...newAppointments]);
    
    setShowCreateAppointment(false);
    setCreateFormData({
      clientName: '',
      date: new Date().toISOString().split('T')[0],
      startTime: '',
      endTime: '',
      phone: '',
      email: '',
      notes: '',
      clientImage: undefined,
      clientAvatar: undefined,
      guests: []
    });
    setServiceCart([]);
    setClientSearchQuery('');
    setSplitSuggestions(null);
    
    toast.success(`Created ${newAppointments.length} appointments!`, {
      description: `Successfully split into individual appointments: ${assignments.map(a => a.appointment.clientName).join(', ')}`,
      duration: 5000
    });
  }, [splitSuggestions, serviceCart, createFormData, calculateTotalDuration]);
  
  const [editFormData, setEditFormData] = React.useState({
    clientName: '',
    service: '',
    date: '',
    price: '',
    startTime: '',
    endTime: '',
    phone: '',
    email: '',
    notes: '',
    status: 'confirmed' as AppointmentStatus
  });
  
  const [editOverlap, setEditOverlap] = React.useState(false);
  const [editOverlappingAppts, setEditOverlappingAppts] = React.useState<Appointment[]>([]);
  
  const [openBlockFormData, setOpenBlockFormData] = React.useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '',
    endTime: '',
    label: '',
    reason: '',
    notes: ''
  });
  
  const [closedBlockFormData, setClosedBlockFormData] = React.useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '',
    endTime: '',
    reason: '',
    notes: ''
  });
  
  const [timeColumnMouseY, setTimeColumnMouseY] = React.useState<number | null>(null);
  const [timeColumnHovered, setTimeColumnHovered] = React.useState(false);
  const [appointmentAreaMouseY, setAppointmentAreaMouseY] = React.useState<number | null>(null);
  const [appointmentAreaHovered, setAppointmentAreaHovered] = React.useState(false);
  const [businessName, setBusinessName] = React.useState('Fernando\'s Studio');
  const [isEditingBusinessName, setIsEditingBusinessName] = React.useState(false);
  const [tempBusinessName, setTempBusinessName] = React.useState('');
  const [hoveredAppointmentId, setHoveredAppointmentId] = React.useState<string | null>(null);
  const [hoveredGripId, setHoveredGripId] = React.useState<string | null>(null);

  // Refs for click-outside detection
  const viewDropdownRef = React.useRef<HTMLDivElement>(null);
  const filtersRef = React.useRef<HTMLDivElement>(null);
  const rangePickerRef = React.useRef<HTMLDivElement>(null);
  const rangePickerTriggerRef = React.useRef<HTMLButtonElement>(null);
  const createDropdownRef = React.useRef<HTMLDivElement>(null);
  const timeColumnRef = React.useRef<HTMLDivElement>(null);
  const appointmentAreaRef = React.useRef<HTMLDivElement>(null);
  const businessNameInputRef = React.useRef<HTMLInputElement>(null);

  // Click-outside detection
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (viewDropdownRef.current && !viewDropdownRef.current.contains(event.target as Node)) {
        setShowViewDropdown(false);
      }
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) {
        setShowFilters(false);
      }
      if (rangePickerRef.current && !rangePickerRef.current.contains(event.target as Node)) {
        setShowRangePicker(false);
      }
      if (createDropdownRef.current && !createDropdownRef.current.contains(event.target as Node)) {
        setShowCreateDropdown(false);
        setDropdownPosition(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Remove appointments that overlap with lunch break (12:00 PM - 12:30 PM)
  // UNLESS there's an open block covering the lunch time on that date
  React.useEffect(() => {
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const lunchStart = 12 * 60; // 12:00 PM
    const lunchEnd = 12 * 60 + 30; // 12:30 PM

    // Filter out appointments that overlap with lunch break (unless open block covers it)
    setAppointmentsState(prevAppointments => {
      if (prevAppointments.length === 0) return prevAppointments;
      
      const filteredAppointments = prevAppointments.filter(apt => {
        const aptStart = timeToMinutes(apt.startTime);
        const aptEnd = timeToMinutes(apt.endTime);
        
        // Check if appointment overlaps with lunch break
        const overlaps = aptStart < lunchEnd && aptEnd > lunchStart;
        
        if (overlaps) {
          // Check if there's an open block on this appointment's date that covers lunch
          const aptDateStr = apt.date instanceof Date ? apt.date.toISOString().split('T')[0] : apt.date;
          const openBlockCoveringAppointment = openBlocks.some(block => {
            if (!block || !block.date) return false;
            const blockDate = block.date instanceof Date ? block.date.toISOString().split('T')[0] : new Date(block.date).toISOString().split('T')[0];
            if (blockDate !== aptDateStr) return false;
            const blockStart = timeToMinutes(block.startTime);
            const blockEnd = timeToMinutes(block.endTime);
            // Check if open block completely covers THE APPOINTMENT time (not just lunch)
            return blockStart <= aptStart && blockEnd >= aptEnd;
          });
          
          if (!openBlockCoveringAppointment) {
            console.log(`Removed appointment "${apt.clientName} - ${apt.service}" (${apt.startTime}-${apt.endTime}) due to lunch break conflict`);
            return false;
          }
        }
        
        return true;
      });
      
      if (filteredAppointments.length !== prevAppointments.length) {
        return filteredAppointments;
      }
      return prevAppointments;
    });
  }, []); // DISABLED: Changed from [openBlocks] to [] to prevent removing appointments when open blocks are removed after appointment creation

  // Close guest client dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.guest-client-dropdown-container') && !target.closest('.guest-name-edit-container')) {
        setShowGuestClientDropdown(null);
      }
    };

    if (showGuestClientDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showGuestClientDropdown]);

  // Close guest service dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (showGuestServiceDropdown) {
        const ref = guestServiceDropdownRefs.current[showGuestServiceDropdown];
        if (ref && !ref.contains(target)) {
          setShowGuestServiceDropdown(null);
        }
      }
    };

    if (showGuestServiceDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showGuestServiceDropdown]);

  // Close tap-expanded appointments when clicking outside (mobile)
  React.useEffect(() => {
    if (!tapExpandedAppointmentId) return;
    
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as HTMLElement;
      // Check if clicking outside of appointment cards
      if (!target.closest('.appointment-card')) {
        setTapExpandedAppointmentId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [tapExpandedAppointmentId]);

  // Initialize edit form when modal opens
  React.useEffect(() => {
    if (showEditAppointment && selectedAppointment) {
      setEditFormData({
        clientName: selectedAppointment.clientName,
        service: selectedAppointment.service,
        date: selectedAppointment.date.toISOString().split('T')[0],
        price: selectedAppointment.price.toString(),
        startTime: selectedAppointment.startTime,
        endTime: selectedAppointment.endTime,
        phone: selectedAppointment.phone || '',
        email: selectedAppointment.email || '',
        notes: selectedAppointment.notes || '',
        status: selectedAppointment.status
      });
    }
  }, [showEditAppointment, selectedAppointment]);
  
  // Initialize create form when modal opens (only when panel first opens)
  React.useEffect(() => {
    if (showCreateAppointment) {
      // Use initialStartTime if provided (from clicking a time slot), otherwise find earliest available gap
      let defaultStartTime: string;
      
      if (initialStartTime) {
        defaultStartTime = initialStartTime;
      } else {
        // Use findEarliestGap to get the true earliest available time considering all constraints
        const gap = findEarliestGap(30, selectedDate); // Use 30 min default to find first slot
        if (gap) {
          // Convert 24-hour to 12-hour format
          const [hours, minutes] = gap.startTime.split(':').map(Number);
          const period = hours >= 12 ? 'PM' : 'AM';
          const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
          defaultStartTime = `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
        } else {
          // Fallback to getNextAvailableTimeSlot if no gap found
          defaultStartTime = getNextAvailableTimeSlot();
        }
      }
      
      setCreateFormData({
        clientName: '',
        date: calendarViewDate.toISOString().split('T')[0],
        startTime: defaultStartTime,
        endTime: '',
        phone: '',
        email: '',
        notes: '',
        guests: []
      });
      setServiceCart([]);
      setClientSearchQuery('');
      setStartTimeSearch('');
      setEndTimeSearch('');
      setValidationErrors({});
      setActiveTab('client');
      setGuestInput('');
      setExpandedGuestId(null);
      setEditingGuestId(null);
      setEditingGuestName('');
      
      // Clear the initial start time after using it
      setInitialStartTime(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCreateAppointment]);

  // Update only the date field when calendarViewDate changes (while panel is open)
  React.useEffect(() => {
    if (showCreateAppointment) {
      setCreateFormData(prev => ({
        ...prev,
        date: calendarViewDate.toISOString().split('T')[0]
      }));
    }
  }, [calendarViewDate, showCreateAppointment]);

  // Auto-calculate end time based on start time and services (including guests)
  React.useEffect(() => {
    if (showCreateAppointment && createFormData.startTime && serviceCart.length > 0) {
      // Calculate main client duration
      const mainClientDuration = calculateTotalDuration(serviceCart);
      
      // Calculate total duration for all guests
      const guestsDuration = createFormData.guests.reduce((sum, guest) => {
        return sum + guest.services.reduce((guestSum, s) => guestSum + (s.duration * s.quantity), 0);
      }, 0);
      
      const totalDuration = mainClientDuration + guestsDuration;
      
      // Convert 12-hour start time to 24-hour format before adding minutes
      const startTime24 = time12To24(createFormData.startTime);
      const endTime24 = addMinutesToTime(startTime24, totalDuration);
      
      // Convert the 24-hour end time back to 12-hour format
      const [hours, minutes] = endTime24.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      const calculatedEndTime = `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
      
      // Only update if the calculated end time is different from current
      if (createFormData.endTime !== calculatedEndTime) {
        setCreateFormData(prev => ({
          ...prev,
          endTime: calculatedEndTime
        }));
      }
    }
  }, [showCreateAppointment, createFormData.startTime, serviceCart, createFormData.guests]);

  // Smart scroll: On day change, scroll to relevant appointment or smart default
  React.useEffect(() => {
    if (calendarContainerRef.current && (viewMode === 'day' || viewMode === 'week') && viewMode !== 'appointments') {
      const now = new Date();
      const isToday = isSameDay(calendarViewDate, now);
      
      let scrollToMinutes: number;
      
      if (viewMode === 'day') {
        // Get appointments for the selected day
        const dayAppointments = appointmentsState.filter(apt => isSameDay(apt.date, calendarViewDate));
        
        if (isToday) {
          // For today: scroll to next upcoming appointment from now, or current time if none
          const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();
          
          const upcomingAppointments = dayAppointments.filter(apt => {
            const [time, period] = apt.startTime.split(' ');
            const [hours, minutes] = time.split(':').map(Number);
            let hour = hours;
            if (period === 'PM' && hour !== 12) hour += 12;
            if (period === 'AM' && hour === 12) hour = 0;
            const aptTimeInMinutes = hour * 60 + minutes;
            return aptTimeInMinutes >= currentTimeInMinutes;
          });
          
          if (upcomingAppointments.length > 0) {
            // Scroll to the first upcoming appointment
            const firstUpcoming = upcomingAppointments[0];
            const [time, period] = firstUpcoming.startTime.split(' ');
            const [hours, minutes] = time.split(':').map(Number);
            let hour = hours;
            if (period === 'PM' && hour !== 12) hour += 12;
            if (period === 'AM' && hour === 12) hour = 0;
            scrollToMinutes = hour * 60 + minutes;
          } else {
            // No upcoming appointments, scroll to current time
            scrollToMinutes = currentTimeInMinutes;
          }
        } else {
          // For other days: scroll to first appointment of the day, or 9 AM if none
          if (dayAppointments.length > 0) {
            const firstAppointment = dayAppointments.sort((a, b) => {
              const timeToMinutes = (apt: typeof a) => {
                const [time, period] = apt.startTime.split(' ');
                const [hours, minutes] = time.split(':').map(Number);
                let hour = hours;
                if (period === 'PM' && hour !== 12) hour += 12;
                if (period === 'AM' && hour === 12) hour = 0;
                return hour * 60 + minutes;
              };
              return timeToMinutes(a) - timeToMinutes(b);
            })[0];
            
            const [time, period] = firstAppointment.startTime.split(' ');
            const [hours, minutes] = time.split(':').map(Number);
            let hour = hours;
            if (period === 'PM' && hour !== 12) hour += 12;
            if (period === 'AM' && hour === 12) hour = 0;
            scrollToMinutes = hour * 60 + minutes;
          } else {
            // No appointments, default to 9 AM instead of midnight
            scrollToMinutes = 9 * 60;
          }
        }
      } else {
        // Week view: find earliest appointment from current time across all days in the week
        const weekStart = new Date(calendarViewDate);
        weekStart.setDate(calendarViewDate.getDate() - calendarViewDate.getDay());
        weekStart.setHours(0, 0, 0, 0);
        
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);
        
        // Get all appointments in the week
        const weekAppointments = appointmentsState.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= weekStart && aptDate < weekEnd;
        });
        
        // Helper function to convert appointment to absolute datetime
        const getAbsoluteDateTime = (apt: typeof weekAppointments[0]) => {
          const aptDate = new Date(apt.date);
          const [time, period] = apt.startTime.split(' ');
          const [hours, minutes] = time.split(':').map(Number);
          let hour = hours;
          if (period === 'PM' && hour !== 12) hour += 12;
          if (period === 'AM' && hour === 12) hour = 0;
          
          const absoluteDateTime = new Date(aptDate);
          absoluteDateTime.setHours(hour, minutes, 0, 0);
          return absoluteDateTime;
        };
        
        // Filter for upcoming appointments (absolute datetime >= now)
        const upcomingAppointments = weekAppointments
          .filter(apt => getAbsoluteDateTime(apt) >= now)
          .sort((a, b) => getAbsoluteDateTime(a).getTime() - getAbsoluteDateTime(b).getTime());
        
        if (upcomingAppointments.length > 0) {
          // Scroll to the earliest upcoming appointment
          const firstUpcoming = upcomingAppointments[0];
          const [time, period] = firstUpcoming.startTime.split(' ');
          const [hours, minutes] = time.split(':').map(Number);
          let hour = hours;
          if (period === 'PM' && hour !== 12) hour += 12;
          if (period === 'AM' && hour === 12) hour = 0;
          scrollToMinutes = hour * 60 + minutes;
        } else {
          // No upcoming appointments in the week, scroll to top (0 AM)
          scrollToMinutes = 0;
        }
      }
      
      // Calculate scroll position
      // For week view, position appointment at top with minimal offset; for day view, show more context above
      const offset = viewMode === 'week' ? 20 : 150;
      const scrollPosition = scrollToMinutes * pixelsPerMinute - offset;
      
      // Smooth scroll to target position with a small delay to ensure DOM is ready
      setTimeout(() => {
        if (calendarContainerRef.current) {
          calendarContainerRef.current.scrollTo({
            top: Math.max(0, scrollPosition),
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [viewMode, pixelsPerMinute, calendarViewDate, appointmentsState]);

  // Auto-Fit & Scroll: Find earliest gap and auto-fill times when service/guests change
  React.useEffect(() => {
    // Only run when Create Appointment modal is open, we have services selected, AND auto-fit is enabled
    if (!showCreateAppointment || serviceCart.length === 0 || !autoFitGapEnabled) {
      setSuggestedGap(null);
      lastAutoFillConfig.current = '';
      return;
    }

    // Calculate total duration needed
    const mainClientDuration = calculateTotalDuration(serviceCart);
    const guestsDuration = createFormData.guests.reduce((sum, guest) => {
      return sum + guest.services.reduce((guestSum, s) => guestSum + (s.duration * s.quantity), 0);
    }, 0);
    const totalDuration = mainClientDuration + guestsDuration;

    if (totalDuration <= 0) {
      setSuggestedGap(null);
      lastAutoFillConfig.current = '';
      return;
    }

    // Create a unique key for this configuration to prevent duplicate processing
    const configKey = JSON.stringify({
      services: serviceCart.map(s => ({ service: s.service, quantity: s.quantity })),
      guests: createFormData.guests.map(g => ({ 
        name: g.name, 
        services: g.services.map(s => ({ service: s.service, quantity: s.quantity }))
      })),
      date: calendarViewDate.toISOString().split('T')[0]
    });

    // Skip if we've already processed this exact configuration
    if (configKey === lastAutoFillConfig.current) {
      return;
    }

    // Update the ref to prevent re-processing
    lastAutoFillConfig.current = configKey;

    // Find the earliest available gap
    const gap = findEarliestGap(totalDuration, calendarViewDate);

    if (gap) {
      // Gap found - update suggested gap state
      setSuggestedGap({ ...gap, date: calendarViewDate });
      setNextAvailableDate(null);
      setSplitSuggestions(null);

      // Convert 24-hour times to 12-hour format before auto-filling
      const convertTo12Hour = (time24: string) => {
        const [hours, minutes] = time24.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
        return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
      };

      // Auto-fill the form times
      setCreateFormData(prev => ({
        ...prev,
        startTime: convertTo12Hour(gap.startTime),
        endTime: convertTo12Hour(gap.endTime)
      }));

      // NOTE: No automatic scrolling - user must click "View" to navigate to the gap
    } else {
      // No gap found on current date - search for next available and check split options
      setSuggestedGap(null);
      
      // Search for next available date
      const nextAvailable = findNextAvailableDate(totalDuration, calendarViewDate);
      
      if (nextAvailable) {
        setNextAvailableDate(nextAvailable);
        
        // NOTE: No automatic navigation - user must click "View" to navigate to the next available date
      } else {
        setNextAvailableDate(null);
      }
      
      // Check if there are smaller gaps that could fit split appointments
      // Only suggest splitting if there are guests (multiple people getting services)
      if (createFormData.guests.length > 0) {
        const allGaps = findAllGapsOnDate(calendarViewDate, 30); // Find gaps of at least 30 minutes
        
        // Calculate individual service durations
        const mainClientDur = calculateTotalDuration(serviceCart);
        const guestDurations = createFormData.guests.map(g => 
          g.services.reduce((sum, s) => sum + (s.duration * s.quantity), 0)
        );
        
        // Check if we can fit the appointments across multiple gaps
        const allDurations = [mainClientDur, ...guestDurations].filter(d => d > 0);
        const canSplit = allDurations.every(dur => allGaps.some(gap => gap.durationMinutes >= dur));
        
        if (canSplit && allGaps.length >= 2) {
          setSplitSuggestions(allGaps);
        } else {
          setSplitSuggestions(null);
        }
      } else {
        setSplitSuggestions(null);
      }
    }
  }, [showCreateAppointment, serviceCart, createFormData.guests, calendarViewDate, findEarliestGap, findNextAvailableDate, findAllGapsOnDate, calculateTotalDuration, autoFitGapEnabled]);

  // Smart Gap Recommendations: Calculate all three recommendation modes
  React.useEffect(() => {
    // Only run when Create Appointment modal is open and we have services selected
    if (!showCreateAppointment || serviceCart.length === 0) {
      setSmartGapRecommendations({
        globalEarliest: null,
        currentDateEarliest: null,
        nextAvailable: null
      });
      return;
    }

    // Calculate total duration needed
    const mainClientDuration = calculateTotalDuration(serviceCart);
    const guestsDuration = createFormData.guests.reduce((sum, guest) => {
      return sum + guest.services.reduce((guestSum, s) => guestSum + (s.duration * s.quantity), 0);
    }, 0);
    const totalDuration = mainClientDuration + guestsDuration;

    if (totalDuration <= 0) {
      setSmartGapRecommendations({
        globalEarliest: null,
        currentDateEarliest: null,
        nextAvailable: null
      });
      return;
    }

    // Check what date we're viewing
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const viewingDate = new Date(calendarViewDate);
    viewingDate.setHours(0, 0, 0, 0);
    
    const isViewingToday = viewingDate.getTime() === today.getTime();
    const isViewingPast = viewingDate.getTime() < today.getTime();
    const isViewingFuture = viewingDate.getTime() > today.getTime();

    // CASE 1: Viewing a past date - don't show any recommendations
    if (isViewingPast) {
      setSmartGapRecommendations({
        globalEarliest: null,
        currentDateEarliest: null,
        nextAvailable: null
      });
      return;
    }

    // CASE 2: Viewing current day (today)
    if (isViewingToday) {
      // Show "Earliest Available" (global from now)
      const globalEarliest = findGlobalEarliestGap(totalDuration);
      
      // Don't show "Next Available" when viewing today - only show earliest
      
      setSmartGapRecommendations({
        globalEarliest,
        currentDateEarliest: null, // Don't show "Earliest on Today" - redundant with global
        nextAvailable: null // Not shown when viewing today
      });
      return;
    }

    // CASE 3: Viewing a future date
    if (isViewingFuture) {
      // Show "Earliest Available" (global from now)
      const globalEarliest = findGlobalEarliestGap(totalDuration);
      
      // Show "Earliest on [Future Date]"
      const currentDateEarliest = findEarliestGap(totalDuration, calendarViewDate);
      
      // If no gap on the future date, show "Next Available" from that date forward
      const nextAvailable = currentDateEarliest 
        ? null // If we found a gap on the selected date, don't show next available
        : findNextAvailableDate(totalDuration, calendarViewDate); // Search from selected date forward
      
      setSmartGapRecommendations({
        globalEarliest,
        currentDateEarliest,
        nextAvailable
      });
      return;
    }

    // Fallback (shouldn't reach here)
    setSmartGapRecommendations({
      globalEarliest: null,
      currentDateEarliest: null,
      nextAvailable: null
    });
  }, [showCreateAppointment, serviceCart, createFormData.guests, calendarViewDate, findEarliestGap, findNextAvailableDate, findGlobalEarliestGap, calculateTotalDuration]);

  // Initialize open block form when modal opens
  React.useEffect(() => {
    if (showAddOpenBlock && openBlockModalDate) {
      setOpenBlockFormData({
        date: openBlockModalDate.toISOString().split('T')[0],
        startTime: initialBlockStartTime || '',
        endTime: '',
        label: '',
        reason: '',
        notes: ''
      });
      setOpenBlockStartTimeSearch('');
      setOpenBlockEndTimeSearch('');
      
      // Clear the initial start time after using it
      setInitialBlockStartTime(null);
    }
  }, [showAddOpenBlock, openBlockModalDate, initialBlockStartTime]);

  // Initialize closed block form when modal opens
  React.useEffect(() => {
    if (showAddClosedBlock) {
      setClosedBlockFormData({
        date: selectedDate.toISOString().split('T')[0],
        startTime: initialBlockStartTime || '',
        endTime: '',
        reason: '',
        notes: ''
      });
      setClosedBlockStartTimeSearch('');
      setClosedBlockEndTimeSearch('');
      
      // Clear the initial start time after using it
      setInitialBlockStartTime(null);
    }
  }, [showAddClosedBlock, selectedDate, initialBlockStartTime]);

  // Auto-scroll start time dropdown to selected time or earliest slot
  React.useEffect(() => {
    if (showStartTimeDropdown && startTimeDropdownRef.current) {
      const dropdown = startTimeDropdownRef.current;
      const selectedTime = createFormData.startTime;
      
      if (selectedTime) {
        // Find the button for the selected time and scroll to it
        const selectedButton = dropdown.querySelector(`button[data-time="${selectedTime}"]`) as HTMLElement;
        if (selectedButton) {
          // Scroll the selected item into view, centered in the dropdown
          selectedButton.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
      } else {
        // No time selected, scroll to the top (earliest time slot)
        dropdown.scrollTop = 0;
      }
    }
  }, [showStartTimeDropdown, createFormData.startTime]);

  // Auto-scroll end time dropdown to selected time or earliest slot
  React.useEffect(() => {
    if (showEndTimeDropdown && endTimeDropdownRef.current) {
      const dropdown = endTimeDropdownRef.current;
      const selectedTime = createFormData.endTime;
      
      if (selectedTime) {
        // Find the button for the selected time and scroll to it
        const selectedButton = dropdown.querySelector(`button[data-time="${selectedTime}"]`) as HTMLElement;
        if (selectedButton) {
          // Scroll the selected item into view, centered in the dropdown
          selectedButton.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
      } else {
        // No time selected, scroll to the top (earliest time slot)
        dropdown.scrollTop = 0;
      }
    }
  }, [showEndTimeDropdown, createFormData.endTime]);

  // Auto-scroll to highlighted service when dropdown opens
  React.useEffect(() => {
    if (showServiceDropdown && editingServiceId && serviceDropdownRef.current) {
      const dropdown = serviceDropdownRef.current;
      const editingItem = serviceCart.find(item => item.id === editingServiceId);
      
      if (editingItem) {
        const serviceIndex = serviceOptions.findIndex(opt => opt.label === editingItem.service);
        
        if (serviceIndex !== -1) {
          // Each service item is approximately 60px tall (adjust based on actual height)
          const itemHeight = 60;
          const scrollPosition = serviceIndex * itemHeight;
          
          // Scroll with some offset to show context
          dropdown.scrollTop = Math.max(0, scrollPosition - dropdown.clientHeight / 2 + itemHeight / 2);
        }
      }
    }
  }, [showServiceDropdown, editingServiceId, serviceCart]);

  // Close service dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // Check if clicking outside the add service container
      if (showServiceDropdown && !editingServiceId && addServiceContainerRef.current) {
        if (!addServiceContainerRef.current.contains(target)) {
          setShowServiceDropdown(false);
        }
      }
      
      // Check if clicking outside a cart item's dropdown
      if (showServiceDropdown && editingServiceId && serviceDropdownRef.current) {
        // Get the parent container of the dropdown (the cart item)
        const cartItemContainer = serviceDropdownRef.current.parentElement;
        if (cartItemContainer && !cartItemContainer.contains(target)) {
          setShowServiceDropdown(false);
          setEditingServiceId(null);
        }
      }
    };

    if (showServiceDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showServiceDropdown, editingServiceId]);

  // Check for overlaps when editing appointment times
  React.useEffect(() => {
    if (showEditAppointment && selectedAppointment && editFormData.startTime && editFormData.endTime) {
      // Convert time to minutes for comparison (handles both 12-hour and 24-hour formats)
      const timeToMinutes = (timeStr: string) => {
        const [time, period] = timeStr.includes('M') ? timeStr.split(' ') : [timeStr, ''];
        const [hours, minutes] = time.split(':').map(Number);
        if (period) {
          // 12-hour format
          let hour24 = hours;
          if (period === 'PM' && hours !== 12) hour24 += 12;
          if (period === 'AM' && hours === 12) hour24 = 0;
          return hour24 * 60 + minutes;
        } else {
          // 24-hour format
          return hours * 60 + minutes;
        }
      };

      const conflicts = appointmentsState.filter(apt => {
        if (apt.id === selectedAppointment.id) return false;
        const aptDate = apt.date.toISOString().split('T')[0];
        if (aptDate !== editFormData.date) return false;
        
        const newStartMinutes = timeToMinutes(editFormData.startTime);
        const newEndMinutes = timeToMinutes(editFormData.endTime);
        const aptStartMinutes = timeToMinutes(apt.startTime);
        const aptEndMinutes = timeToMinutes(apt.endTime);
        
        // Check if times overlap (using < instead of <= to allow back-to-back appointments)
        return (newStartMinutes < aptEndMinutes && newEndMinutes > aptStartMinutes);
      });
      setEditOverlappingAppts(conflicts);
      setEditOverlap(conflicts.length > 0);
    }
  }, [showEditAppointment, selectedAppointment, editFormData.date, editFormData.startTime, editFormData.endTime, appointmentsState]);

  // Mock client database (could come from API)
  const mockClients = [
    { id: '1', name: 'Marcus Johnson', username: '@marcus_j', phone: '+1 (555) 123-4567', email: 'marcus.j@email.com' },
    { id: '2', name: 'David Kim', username: '@davidk', phone: '+1 (555) 234-5678', email: 'david.k@email.com' },
    { id: '3', name: 'Sarah Mitchell', username: '@sarahm', phone: '+1 (555) 345-6789', email: 'sarah.m@email.com' },
    { id: '4', name: 'James Taylor', username: '@jamest', phone: '+1 (555) 456-7890', email: 'james.t@email.com' },
    { id: '5', name: 'Emily Chen', username: '@emilyc', phone: '+1 (555) 567-8901', email: 'emily.c@email.com' },
  ];

  // Filter clients based on search
  const filteredClients = React.useMemo(() => {
    if (!clientSearchQuery) return [];
    const query = clientSearchQuery.toLowerCase();
    return mockClients.filter(client => 
      client.name.toLowerCase().includes(query) ||
      client.username.toLowerCase().includes(query)
    );
  }, [clientSearchQuery]);

  // Helper functions to check if forms have been modified
  const hasCreateAppointmentChanges = () => {
    // Check if client name has been entered
    if (createFormData.clientName.trim() !== '') return true;
    
    // Check if any services have been added to cart
    if (serviceCart.length > 0) return true;
    
    // Check if any guests have been added
    if (createFormData.guests.length > 0) return true;
    
    // Check if notes have been entered
    if (createFormData.notes.trim() !== '') return true;
    
    // Check if phone or email have been entered
    if (createFormData.phone.trim() !== '' || createFormData.email.trim() !== '') return true;
    
    return false;
  };

  const hasOpenBlockChanges = () => {
    // Check if any field has been filled
    if (openBlockFormData.label.trim() !== '') return true;
    if (openBlockFormData.reason.trim() !== '') return true;
    if (openBlockFormData.notes.trim() !== '') return true;
    if (openBlockFormData.startTime !== '') return true;
    if (openBlockFormData.endTime !== '') return true;
    
    return false;
  };

  const hasClosedBlockChanges = () => {
    // Check if any field has been filled
    if (closedBlockFormData.reason.trim() !== '') return true;
    if (closedBlockFormData.notes.trim() !== '') return true;
    if (closedBlockFormData.startTime !== '') return true;
    if (closedBlockFormData.endTime !== '') return true;
    
    return false;
  };

  // Handler functions
  const handleCreateAppointment = () => {
    console.log('Creating appointment with data:', createFormData);
    console.log('Service cart:', serviceCart);
    
    // Validate required fields and highlight if empty
    const errors: {[key: string]: boolean} = {};
    
    if (!createFormData.clientName.trim()) {
      errors.clientName = true;
    }
    if (serviceCart.length === 0) {
      errors.service = true;
    }
    if (!createFormData.date) {
      errors.date = true;
    }
    if (!createFormData.startTime) {
      errors.startTime = true;
    }
    if (!createFormData.endTime) {
      errors.endTime = true;
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    
    // Clear validation errors if all fields are valid
    setValidationErrors({});

    // Convert 24-hour time to 12-hour format for display
    const convertTo12Hour = (time24: string) => {
      const [hours, minutes] = time24.split(':');
      const h = parseInt(hours);
      const period = h >= 12 ? 'PM' : 'AM';
      const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
      return `${hour12}:${minutes} ${period}`;
    };

    // Convert time to minutes for comparison
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.includes('M') ? timeStr.split(' ') : [timeStr, ''];
      const [hours, minutes] = time.split(':').map(Number);
      if (period) {
        // 12-hour format
        let hour24 = hours;
        if (period === 'PM' && hours !== 12) hour24 += 12;
        if (period === 'AM' && hours === 12) hour24 = 0;
        return hour24 * 60 + minutes;
      } else {
        // 24-hour format
        return hours * 60 + minutes;
      }
    };

    // Check for conflicts with existing appointments on the same date
    const newStartMinutes = timeToMinutes(createFormData.startTime);
    const newEndMinutes = timeToMinutes(createFormData.endTime);
    const newDate = createFormData.date;

    // Check for lunch break conflict (12:00 PM - 12:30 PM)
    // BUT: If there's an ACTIVE open block covering lunch break, allow appointments
    const lunchStart = 12 * 60; // 12:00 PM
    const lunchEnd = 12 * 60 + 30; // 12:30 PM
    const overlapsWithLunch = newStartMinutes < lunchEnd && newEndMinutes > lunchStart;
    
    // Check if there's an ACTIVE open block on this date that covers the APPOINTMENT TIME
    const appointmentDateForLunch = new Date(newDate + 'T00:00:00');
    const activeOpenBlocks = getActiveBlocksForDate(appointmentDateForLunch, 'open') as any[];
    const openBlockCoveringAppointment = activeOpenBlocks.some(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      // Check if open block overlaps with ANY part of the appointment time (not just complete coverage)
      return blockStart < newEndMinutes && blockEnd > newStartMinutes;
    });
    
    if (overlapsWithLunch && !openBlockCoveringAppointment) {
      alert(
        'Cannot create appointment. This time conflicts with the lunch break (12:00 PM - 12:30 PM).\n\nPlease choose a different time or create an open block during lunch to allow appointments.'
      );
      return;
    }

    // Check operating hours (8 AM - 6 PM) unless covered by an open block
    const operatingStart = 8 * 60;
    const operatingEnd = 18 * 60;
    if (newStartMinutes < operatingStart || newEndMinutes > operatingEnd) {
      // Check if there's an open block covering this time
      const appointmentDate = new Date(newDate + 'T00:00:00');
      const activeOpenBlocks = getActiveBlocksForDate(appointmentDate, 'open') as any[];
      const coveredByOpenBlock = activeOpenBlocks.some(openBlock => {
        const openStart = timeToMinutes(openBlock.startTime);
        const openEnd = timeToMinutes(openBlock.endTime);
        return openStart <= newStartMinutes && openEnd >= newEndMinutes;
      });
      
      if (!coveredByOpenBlock) {
        alert(
          'Cannot create appointment outside operating hours (8:00 AM - 6:00 PM).\n\nTo book this time, create an open block to extend your availability.'
        );
        return;
      }
    }

    // Check for conflicts with ACTIVE closed blocks on the same date
    // Use getActiveBlocksForDate to respect the override system
    const appointmentDate = new Date(newDate + 'T00:00:00');
    const activeBlocksOnDate = getActiveBlocksForDate(appointmentDate, 'closed') as any[];
    
    const conflictingClosedBlocks = activeBlocksOnDate.filter(block => {
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);

      // Check if appointment overlaps with this ACTIVE closed block
      const overlaps = (newStartMinutes < blockEnd && newEndMinutes > blockStart);
      
      // Also check if there's an open block covering this part of the appointment
      const activeOpenBlocks = getActiveBlocksForDate(appointmentDate, 'open') as any[];
      const coveredByOpenBlock = activeOpenBlocks.some(openBlock => {
        const openStart = timeToMinutes(openBlock.startTime);
        const openEnd = timeToMinutes(openBlock.endTime);
        return openStart < blockEnd && openEnd > blockStart;
      });
      
      // Only conflict if overlaps AND not covered by open block
      return overlaps && !coveredByOpenBlock;
    });

    if (conflictingClosedBlocks.length > 0) {
      const blockDetails = conflictingClosedBlocks
        .map(block => {
          const reason = block.reason === 'lunch' ? 'Lunch Break' :
                        block.reason === 'personal' ? 'Personal Time' :
                        block.reason === 'meeting' ? 'Meeting' :
                        block.reason === 'vacation' ? 'Vacation' :
                        'Blocked Time';
          return `• ${reason} (${block.startTime} - ${block.endTime})`;
        })
        .join('\n');
      
      alert(
        `Cannot create appointment. Time conflict with closed block(s):\n\n${blockDetails}\n\nPlease choose a different time or delete the closed block.`
      );
      return;
    }

    const conflictingAppointments = appointmentsState.filter(apt => {
      // Only check appointments on the same date
      const aptDate = apt.date instanceof Date ? apt.date.toISOString().split('T')[0] : apt.date;
      if (aptDate !== newDate) return false;

      const aptStartMinutes = timeToMinutes(apt.startTime);
      const aptEndMinutes = timeToMinutes(apt.endTime);

      // Check if times overlap
      return (newStartMinutes < aptEndMinutes && newEndMinutes > aptStartMinutes);
    });

    if (conflictingAppointments.length > 0) {
      const conflictDetails = conflictingAppointments
        .map(apt => `• ${apt.clientName} - ${apt.service} (${apt.startTime}-${apt.endTime})`)
        .join('\n');
      
      alert(
        `Cannot create appointment. Time conflict detected:\n\n${conflictDetails}\n\nPlease cancel the conflicting appointment(s) first or choose a different time.`
      );
      return;
    }

    // Calculate total price from cart (including guests)
    const mainClientPrice = serviceCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const guestsPrice = createFormData.guests.reduce((sum, guest) => 
      sum + guest.services.reduce((guestSum, s) => guestSum + (s.price * s.quantity), 0), 0
    );
    const totalPrice = mainClientPrice + guestsPrice;
    
    // Combine all services into a single string with quantities
    const combinedService = serviceCart.map(item => 
      item.quantity > 1 ? `${item.service} (×${item.quantity})` : item.service
    ).join(', ');

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      clientName: createFormData.clientName,
      service: combinedService,
      price: totalPrice,
      startTime: convertTo12Hour(createFormData.startTime),
      endTime: convertTo12Hour(createFormData.endTime),
      date: new Date(createFormData.date + 'T00:00:00'),
      status: 'confirmed',
      phone: createFormData.phone,
      email: createFormData.email,
      notes: createFormData.notes,
      clientImage: createFormData.clientImage,
      clientAvatar: createFormData.clientAvatar,
      guests: createFormData.guests
    };

    console.log('Adding new appointment:', newAppointment);
    console.log('Selected date:', selectedDate);
    console.log('New appointment date:', newAppointment.date);
    console.log('Are they same day?', isSameDay(newAppointment.date, selectedDate));
    
    // APPOINTMENTS CONSUME OPEN BLOCKS: When an appointment is booked, remove overlapping open blocks entirely.
    // This is intentional - the open block's purpose was to make time available for appointments.
    // Once booked, the time is consumed and the open block is no longer needed.
    // Note: Block-to-block partial overrides work differently (handled by getActiveBlocksForDate).
    const apptStart12Hour = convertTo12Hour(createFormData.startTime);
    const apptEnd12Hour = convertTo12Hour(createFormData.endTime);
    const apptStartMinutes = timeToMinutes(apptStart12Hour);
    const apptEndMinutes = timeToMinutes(apptEnd12Hour);
    const apptDateString = createFormData.date;
    
    // Helper to normalize date to YYYY-MM-DD
    const normalizeDateString = (date: Date | string): string => {
      const d = date instanceof Date ? date : new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    // APPOINTMENTS PARTIALLY OVERRIDE OPEN BLOCKS: Split open blocks when partially overlapped
    // Same logic as block-to-block partial overrides - keep non-overlapping segments
    console.log(`🔄 Checking for open blocks to split due to new appointment at ${apptStart12Hour}-${apptEnd12Hour}`);
    
    const overlappingOpenBlocks = openBlocks.filter(block => {
      const blockDateString = normalizeDateString(block.date);
      if (blockDateString !== apptDateString) return false;
      
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return apptStartMinutes < blockEnd && apptEndMinutes > blockStart;
    });
    
    if (overlappingOpenBlocks.length > 0) {
      console.log(`🔄 Permanently splitting ${overlappingOpenBlocks.length} open block(s) due to new appointment`);
      
      const minutesToTime = (minutes: number): string => {
        let hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        if (hours > 12) hours -= 12;
        if (hours === 0) hours = 12;
        return `${hours}:${mins.toString().padStart(2, '0')} ${period}`;
      };
      
      // Split overlapping open blocks permanently
      setOpenBlocks(prev => {
        const newOpenBlocks = [...prev];
        
        overlappingOpenBlocks.forEach(openBlock => {
          // Remove the original block
          const index = newOpenBlocks.findIndex(b => b.id === openBlock.id);
          if (index === -1) return;
          
          newOpenBlocks.splice(index, 1);
          
          const openStart = timeToMinutes(openBlock.startTime);
          const openEnd = timeToMinutes(openBlock.endTime);
          
          // Calculate segments
          const segments: Array<{start: number, end: number}> = [];
          
          // Part before the appointment
          if (openStart < apptStartMinutes) {
            segments.push({ start: openStart, end: apptStartMinutes });
          }
          
          // Part after the appointment
          if (openEnd > apptEndMinutes) {
            segments.push({ start: apptEndMinutes, end: openEnd });
          }
          
          // Add split segments
          segments.forEach((segment, segIndex) => {
            console.log(`  ✂️ Created permanent segment ${segIndex + 1}/${segments.length}: ${minutesToTime(segment.start)}-${minutesToTime(segment.end)}`);
            newOpenBlocks.push({
              ...openBlock,
              id: `${openBlock.id}-split-${Date.now()}-${segIndex}`,
              startTime: minutesToTime(segment.start),
              endTime: minutesToTime(segment.end),
              isPartialOverride: true,
              originalBlockId: openBlock.id
            });
          });
        });
        
        return newOpenBlocks;
      });
    }
    
    setAppointmentsState(prev => {
      const updated = [...prev, newAppointment];
      console.log('Updated appointments:', updated);
      return updated;
    });
    setShowCreateAppointment(false);
    
    // Reset form
    setCreateFormData({
      clientName: '',
      date: new Date().toISOString().split('T')[0],
      startTime: '',
      endTime: '',
      phone: '',
      email: '',
      notes: '',
      clientImage: undefined,
      clientAvatar: undefined,
      guests: []
    });
    setServiceCart([]);
    setClientSearchQuery('');
  };

  const handleEditAppointment = () => {
    if (!selectedAppointment) return;
    if (!editFormData.clientName || !editFormData.service || !editFormData.startTime || !editFormData.endTime || !editFormData.price) {
      alert('Please fill in all required fields.');
      return;
    }

    // NOTE: Editing appointments doesn't currently restore/re-split open blocks.
    // If time/date changes, the old open block segments remain split, and new overlapping
    // open blocks won't be automatically split. For complex edits, delete and recreate.
    
    if (editOverlap) {
      const proceed = window.confirm(
        `This time slot overlaps with ${editOverlappingAppts.length} other appointment(s):\n\n` +
        editOverlappingAppts.map(apt => `• ${apt.clientName} - ${apt.service} (${apt.startTime}-${apt.endTime})`).join('\n') +
        `\n\nAre you sure you want to save? This may cause scheduling conflicts.`
      );
      
      if (!proceed) return;
    }

    const updatedAppointment: Appointment = {
      ...selectedAppointment,
      clientName: editFormData.clientName,
      service: editFormData.service,
      price: parseFloat(editFormData.price),
      startTime: editFormData.startTime,
      endTime: editFormData.endTime,
      date: new Date(editFormData.date),
      phone: editFormData.phone,
      email: editFormData.email,
      notes: editFormData.notes,
      status: editFormData.status
    };

    setAppointmentsState(prev => 
      prev.map(apt => apt.id === selectedAppointment.id ? updatedAppointment : apt)
    );
    setSelectedAppointment(updatedAppointment);
    setShowEditAppointment(false);
  };

  const handleAddOpenBlock = () => {
    if (!openBlockFormData.startTime || !openBlockFormData.endTime) {
      alert('Please fill in start and end times');
      return;
    }

    // Convert 24-hour time to 12-hour format
    const convertTo12Hour = (time24: string) => {
      const [hours, minutes] = time24.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    // Create date object in local timezone to avoid timezone issues
    const [year, month, day] = openBlockFormData.date.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    
    const newOpenBlock = {
      id: `open-${Date.now()}`,
      date: localDate,
      startTime: convertTo12Hour(openBlockFormData.startTime),
      endTime: convertTo12Hour(openBlockFormData.endTime),
      label: openBlockFormData.label || 'Available',
      reason: openBlockFormData.reason,
      notes: openBlockFormData.notes
    };

    // Helper to convert time to minutes
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    // Helper to normalize date to YYYY-MM-DD
    const toLocalDateString = (date: Date | string): string => {
      const d = date instanceof Date ? date : new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const newStartMinutes = timeToMinutes(newOpenBlock.startTime);
    const newEndMinutes = timeToMinutes(newOpenBlock.endTime);
    const newDateString = toLocalDateString(newOpenBlock.date);

    // Edge Case 1: Check for partial appointment overlaps - appointments cannot be partially overridden
    const appointmentConflicts = appointmentsState.filter(apt => {
      const aptDate = apt.date.toISOString().split('T')[0];
      if (aptDate !== newDateString) return false;
      
      const aptStart = timeToMinutes(apt.startTime);
      const aptEnd = timeToMinutes(apt.endTime);
      
      // Check for any overlap
      return (newStartMinutes < aptEnd && newEndMinutes > aptStart);
    });
    
    const partialAppointmentConflicts = appointmentConflicts.filter(apt => {
      const aptStart = timeToMinutes(apt.startTime);
      const aptEnd = timeToMinutes(apt.endTime);
      
      // Partial overlap: open block doesn't completely cover the appointment
      return !(newStartMinutes <= aptStart && newEndMinutes >= aptEnd);
    });
    
    if (partialAppointmentConflicts.length > 0) {
      const conflictDetails = partialAppointmentConflicts
        .map(apt => `• ${apt.clientName} - ${apt.service} (${apt.startTime}-${apt.endTime})`)
        .join('\n');
      
      alert(
        `Cannot create open block. Appointments cannot be partially overridden.\n\n` +
        `The following appointment(s) are PARTIALLY overlapped by this block:\n\n${conflictDetails}\n\n` +
        `Please adjust the block time to either:\n` +
        `1. Completely cover the appointment(s) (not recommended), OR\n` +
        `2. Avoid overlapping with the appointment(s)`
      );
      return;
    }

    // VALIDATION: Open blocks can ONLY be created:
    // 1. On closed days (weekends/closed days) - to open availability
    // 2. Outside operating hours (before 8 AM, after 6 PM) on open days
    // 3. Over lunch break (12:00 PM - 12:30 PM) on open days
    // 4. Over closed blocks (unavailable time) on open days
    
    // Check if this day is normally closed (weekend or closed day)
    const businessHours = getBusinessHoursForDate(localDate);
    const isDayClosed = businessHours === null;
    
    // Define operating hours
    const operatingStart = timeToMinutes('8:00 AM');
    const operatingEnd = timeToMinutes('6:00 PM');
    const lunchStart = timeToMinutes('12:00 PM');
    const lunchEnd = timeToMinutes('12:30 PM');
    
    // Check if overlaps with lunch break (allowed - opening up lunch)
    const overlapsLunch = newStartMinutes < lunchEnd && newEndMinutes > lunchStart;
    
    // Check if there's a closed block at this time
    const hasClosedBlock = closedBlocks.some(block => {
      const blockDateString = toLocalDateString(block.date);
      if (blockDateString !== newDateString) return false;
      
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return newStartMinutes < blockEnd && newEndMinutes > blockStart;
    });
    
    // Check overlap with other open blocks (already available)
    const overlapsOpenBlock = openBlocks.some(block => {
      const blockDateString = toLocalDateString(block.date);
      if (blockDateString !== newDateString) return false;
      
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return newStartMinutes < blockEnd && newEndMinutes > blockStart;
    });

    if (overlapsOpenBlock) {
      alert('Cannot add open block over already available time.');
      return;
    }

    // If day is CLOSED (weekend/closed day), allow open blocks at any time
    // This is the primary use case - opening availability on normally closed days
    if (isDayClosed) {
      // No additional validation needed - closed days can have open blocks at any time
    } else {
      // Day is normally OPEN - apply stricter validation
      // Check if block is fully within normal operating hours (excluding lunch)
      const isEntirelyInOperatingHours = newStartMinutes >= operatingStart && newEndMinutes <= operatingEnd;
      const isOutsideLunch = !(newStartMinutes < lunchEnd && newEndMinutes > lunchStart);
      
      // If block is during operating hours and NOT overlapping lunch or closed blocks, reject it
      if (isEntirelyInOperatingHours && isOutsideLunch && !hasClosedBlock) {
        alert('Cannot add open block during normal operating hours (8 AM - 6 PM). Open blocks extend availability outside set schedule or override breaks/closed blocks.');
        return;
      }
    }

    // PARTIAL OVERRIDE: Permanently split overlapping closed blocks
    // Find closed blocks that overlap with this new open block
    const overlappingClosedBlocks = closedBlocks.filter(block => {
      const blockDateString = toLocalDateString(block.date);
      if (blockDateString !== newDateString) return false;
      
      const blockStart = timeToMinutes(block.startTime);
      const blockEnd = timeToMinutes(block.endTime);
      return newStartMinutes < blockEnd && newEndMinutes > blockStart;
    });
    
    if (overlappingClosedBlocks.length > 0) {
      console.log(`🔄 Permanently splitting ${overlappingClosedBlocks.length} closed block(s) due to new open block`);
      
      const minutesToTime = (minutes: number): string => {
        let hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        const period = hours >= 12 ? 'PM' : 'AM';
        if (hours > 12) hours -= 12;
        if (hours === 0) hours = 12;
        return `${hours}:${mins.toString().padStart(2, '0')} ${period}`;
      };
      
      // Split overlapping closed blocks permanently
      setClosedBlocks(prev => {
        const newClosedBlocks = [...prev];
        
        overlappingClosedBlocks.forEach(closedBlock => {
          // Remove the original block
          const index = newClosedBlocks.findIndex(b => b.id === closedBlock.id);
          if (index === -1) return;
          
          newClosedBlocks.splice(index, 1);
          
          const closedStart = timeToMinutes(closedBlock.startTime);
          const closedEnd = timeToMinutes(closedBlock.endTime);
          
          // Calculate segments
          const segments: Array<{start: number, end: number}> = [];
          
          // Part before the open block
          if (closedStart < newStartMinutes) {
            segments.push({ start: closedStart, end: newStartMinutes });
          }
          
          // Part after the open block
          if (closedEnd > newEndMinutes) {
            segments.push({ start: newEndMinutes, end: closedEnd });
          }
          
          // Add split segments
          segments.forEach((segment, segIndex) => {
            console.log(`  ✂️ Created permanent segment ${segIndex + 1}/${segments.length}: ${minutesToTime(segment.start)}-${minutesToTime(segment.end)}`);
            newClosedBlocks.push({
              ...closedBlock,
              id: `${closedBlock.id}-split-${Date.now()}-${segIndex}`,
              startTime: minutesToTime(segment.start),
              endTime: minutesToTime(segment.end),
              isPartialOverride: true,
              originalBlockId: closedBlock.id
            });
          });
        });
        
        return newClosedBlocks;
      });
    }
    
    // Add the new open block
    setOpenBlocks(prev => [...prev, newOpenBlock]);
    setShowAddOpenBlock(false);
  };

  const handleAddClosedBlock = () => {
    if (!closedBlockFormData.startTime || !closedBlockFormData.endTime || !closedBlockFormData.reason) {
      alert('Please fill in all required fields');
      return;
    }

    // Convert 24-hour time to 12-hour format
    const convertTo12Hour = (time24: string) => {
      const [hours, minutes] = time24.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
      return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    const startTime12 = convertTo12Hour(closedBlockFormData.startTime);
    const endTime12 = convertTo12Hour(closedBlockFormData.endTime);

    // Check for conflicts using 12-hour format
    const timeToMinutes = (time: string) => {
      const [timePart, period] = time.split(' ');
      const [hours, minutes] = timePart.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + minutes;
    };

    const conflicts = appointmentsState.filter(apt => {
      const aptDate = apt.date.toISOString().split('T')[0];
      if (aptDate !== closedBlockFormData.date) return false;
      
      const blockStart = timeToMinutes(startTime12);
      const blockEnd = timeToMinutes(endTime12);
      const aptStart = timeToMinutes(apt.startTime);
      const aptEnd = timeToMinutes(apt.endTime);
      
      return (blockStart < aptEnd && blockEnd > aptStart);
    });
    
    // Check for PARTIAL overlaps (Edge Case 1: appointments cannot be partially overridden)
    const partialConflicts = conflicts.filter(apt => {
      const blockStart = timeToMinutes(startTime12);
      const blockEnd = timeToMinutes(endTime12);
      const aptStart = timeToMinutes(apt.startTime);
      const aptEnd = timeToMinutes(apt.endTime);
      
      // Partial overlap: block doesn't completely cover the appointment
      return !(blockStart <= aptStart && blockEnd >= aptEnd);
    });
    
    if (partialConflicts.length > 0) {
      // Show warning about partial conflicts
      const partialConflictDetails = partialConflicts
        .map(apt => `• ${apt.clientName} - ${apt.service} (${apt.startTime}-${apt.endTime})`)
        .join('\n');
      
      alert(
        `Cannot create closed block. Appointments cannot be partially overridden.\n\n` +
        `The following appointment(s) are PARTIALLY covered by this block:\n\n${partialConflictDetails}\n\n` +
        `Please adjust the block time to either:\n` +
        `1. Completely cover the appointment(s) (which will prompt you to cancel them), OR\n` +
        `2. Avoid overlapping with the appointment(s)`
      );
      return;
    }
    
    if (conflicts.length > 0) {
      const pendingBlock = {
        id: `closed-${Date.now()}`,
        date: new Date(closedBlockFormData.date + 'T00:00:00'),
        startTime: startTime12,
        endTime: endTime12,
        reason: closedBlockFormData.reason,
        notes: closedBlockFormData.notes
      };
      setPendingClosedBlock(pendingBlock);
      setConflictingAppointments(conflicts);
      setShowConflictModal(true);
    } else {
      const newClosedBlock = {
        id: `closed-${Date.now()}`,
        date: new Date(closedBlockFormData.date + 'T00:00:00'),
        startTime: startTime12,
        endTime: endTime12,
        reason: closedBlockFormData.reason,
        notes: closedBlockFormData.notes
      };

      // Helper to normalize date to YYYY-MM-DD
      const toLocalDateString = (date: Date | string): string => {
        const d = date instanceof Date ? date : new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      const newStartMinutes = timeToMinutes(newClosedBlock.startTime);
      const newEndMinutes = timeToMinutes(newClosedBlock.endTime);
      const newDateString = toLocalDateString(newClosedBlock.date);

      // VALIDATION: Closed blocks can ONLY close available time
      // They cannot close breaks or other closed blocks (already unavailable)
      
      // Define operating hours and lunch
      const operatingStart = timeToMinutes('8:00 AM');
      const operatingEnd = timeToMinutes('6:00 PM');
      const lunchStart = timeToMinutes('12:00 PM');
      const lunchEnd = timeToMinutes('12:30 PM');
      
      // Check overlap with lunch break (already unavailable)
      const overlapsLunch = newStartMinutes < lunchEnd && newEndMinutes > lunchStart;
      
      // Check overlap with other closed blocks on same date (already unavailable)
      const overlapsClosedBlock = closedBlocks.some(block => {
        const blockDateString = toLocalDateString(block.date);
        if (blockDateString !== newDateString) return false;
        
        const blockStart = timeToMinutes(block.startTime);
        const blockEnd = timeToMinutes(block.endTime);
        return newStartMinutes < blockEnd && newEndMinutes > blockStart;
      });

      // Check if block is outside operating hours (not available time)
      const isBeforeOperatingHours = newEndMinutes <= operatingStart;
      const isAfterOperatingHours = newStartMinutes >= operatingEnd;
      const isOutsideOperatingHours = isBeforeOperatingHours || isAfterOperatingHours;

      if (overlapsLunch) {
        alert('Cannot add closed block over lunch break (already unavailable). Closed blocks can only close available hours.');
        setShowAddClosedBlock(false);
        return;
      }

      if (overlapsClosedBlock) {
        alert('Cannot add closed block over already unavailable time. Closed blocks can only close available hours.');
        setShowAddClosedBlock(false);
        return;
      }

      if (isOutsideOperatingHours) {
        alert('Cannot add closed block outside operating hours (8 AM - 6 PM). Time outside operating hours is already unavailable.');
        setShowAddClosedBlock(false);
        return;
      }

      // Check for overlap with open blocks (should delete open block first)
      const overlappingOpenBlocks = openBlocks.filter(block => {
        const blockDateString = toLocalDateString(block.date);
        if (blockDateString !== newDateString) return false;
        
        const blockStart = timeToMinutes(block.startTime);
        const blockEnd = timeToMinutes(block.endTime);
        return newStartMinutes < blockEnd && newEndMinutes > blockStart;
      });

      if (overlappingOpenBlocks.length > 0) {
        showValidationMessage(
          'Open Block Conflict',
          'Cannot add closed block over open block time.\n\nTo close this time, simply delete the open block first and the underlying schedule will be revealed.',
          'info'
        );
        setShowAddClosedBlock(false);
        return;
      }

      // Add the new closed block
      setClosedBlocks(prev => [...prev, newClosedBlock]);
      setShowAddClosedBlock(false);
    }
  };

  // Expanded appointments with more dummy clients
  const appointments: Appointment[] = [
    // Monday Jan 5
    {
      id: '1a',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Quick Consultation',
      price: 20,
      startTime: '12:30 PM',
      endTime: '12:40 PM',
      date: new Date(2026, 0, 5),
      status: 'completed',
      tags: ['Quick Service'],
      notes: 'Quick beard trim consultation',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
      clientNotes: 'New client referred by Marcus. Works in tech, usually running late from meetings.',
    },
    {
      id: '1b',
      clientName: 'Emily Chen',
      clientImage: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Beard Trim',
      price: 25,
      startTime: '12:45 PM',
      endTime: '1:00 PM',
      date: new Date(2026, 0, 5),
      status: 'completed',
      tags: [],
      notes: 'Walk-in client',
      phone: '+1 (555) 567-8901',
      email: 'emily.c@email.com',
    },
    // Gap from 1:00 PM to 1:15 PM
    {
      id: '1c',
      clientName: 'James Taylor',
      clientImage: 'https://images.unsplash.com/photo-1580643375398-5174902ebcec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Quick Touch-up',
      price: 20,
      startTime: '1:15 PM',
      endTime: '1:30 PM',
      date: new Date(2026, 0, 5),
      status: 'completed',
      tags: ['Hearing Loss'],
      notes: 'Quick neck cleanup',
      phone: '+1 (555) 456-7890',
      email: 'james.t@email.com',
    },
    {
      id: '1d',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Beard Shape-up',
      price: 20,
      startTime: '1:35 PM',
      endTime: '1:50 PM',
      date: new Date(2026, 0, 5),
      status: 'confirmed',
      tags: [],
      notes: 'Quick beard shape-up',
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
    },
    {
      id: '2',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Full Haircut',
      price: 45,
      startTime: '2:30 PM',
      endTime: '3:15 PM',
      date: new Date(2026, 0, 5),
      status: 'completed',
      tags: ['First Visit'],
      notes: 'First time client.',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
      clientNotes: 'New client referred by Marcus. Works in tech, usually running late from meetings.',
    },
    {
      id: '3',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Balayage Color',
      price: 120,
      startTime: '4:00 PM',
      endTime: '5:30 PM',
      date: new Date(2026, 0, 5),
      status: 'confirmed',
      tags: ['Regular'],
      notes: 'Regular client, comes every 6 weeks.',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    {
      id: '4',
      clientName: 'James Taylor',
      clientImage: 'https://images.unsplash.com/photo-1580643375398-5174902ebcec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Quick Trim',
      price: 30,
      startTime: '6:00 PM',
      endTime: '6:30 PM',
      date: new Date(2026, 0, 5),
      status: 'confirmed',
      tags: ['Hearing Loss'],
      notes: 'Walk-in welcome.',
      phone: '+1 (555) 456-7890',
      email: 'james.t@email.com',
    },
    {
      id: '5',
      clientName: 'Emily Chen',
      clientImage: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Hair Styling',
      price: 55,
      startTime: '7:00 PM',
      endTime: '7:45 PM',
      date: new Date(2026, 0, 5),
      status: 'confirmed',
      tags: [],
      notes: 'No show history - 2 times this month.',
      phone: '+1 (555) 567-8901',
      email: 'emily.c@email.com',
    },
    
    // Tuesday Jan 6
    {
      id: '6',
      clientName: 'Robert Wilson',
      clientAvatar: 'RW',
      service: 'Haircut & Style',
      price: 50,
      startTime: '1:00 PM',
      endTime: '2:00 PM',
      date: new Date(2026, 0, 6),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 111-2222',
      email: 'robert.w@email.com',
    },
    {
      id: '7',
      clientName: 'Lisa Anderson',
      clientAvatar: 'LA',
      service: 'Color Treatment',
      price: 140,
      startTime: '2:30 PM',
      endTime: '4:00 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: ['Quiet Mode'],
      phone: '+1 (555) 222-3333',
      email: 'lisa.a@email.com',
    },
    {
      id: '8',
      clientName: 'Thomas Wright',
      clientAvatar: 'TW',
      service: 'Beard Grooming',
      price: 40,
      startTime: '4:30 PM',
      endTime: '5:00 PM',
      date: new Date(2026, 0, 6),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 333-4444',
      email: 'thomas.w@email.com',
    },
    {
      id: '9',
      clientName: 'Amanda Scott',
      clientAvatar: 'AS',
      service: 'Haircut',
      price: 55,
      startTime: '5:30 PM',
      endTime: '6:30 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 444-5555',
      email: 'amanda.s@email.com',
    },
    {
      id: '9b',
      clientName: 'Kevin Martinez',
      clientImage: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Buzz Cut',
      price: 25,
      startTime: '7:00 PM',
      endTime: '7:30 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 555-6666',
      email: 'kevin.m@email.com',
    },
    {
      id: '9c',
      clientName: 'Nicole Rodriguez',
      clientImage: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Blowout',
      price: 45,
      startTime: '8:00 PM',
      endTime: '8:45 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 666-7777',
      email: 'nicole.r@email.com',
    },
    {
      id: '9d',
      clientName: 'Brandon Lee',
      clientAvatar: 'BL',
      service: 'Fade',
      price: 40,
      startTime: '9:00 PM',
      endTime: '9:45 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 777-8888',
      email: 'brandon.l@email.com',
    },
    {
      id: '9e',
      clientName: 'Crystal Wang',
      clientImage: 'https://images.unsplash.com/photo-1619895092538-128341789043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Trim & Style',
      price: 60,
      startTime: '10:00 PM',
      endTime: '10:45 PM',
      date: new Date(2026, 0, 6),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 888-9999',
      email: 'crystal.w@email.com',
    },
    
    // Wednesday Jan 7
    {
      id: '10',
      clientName: 'Michael Brown',
      clientAvatar: 'MB',
      service: 'Beard Trim',
      price: 35,
      startTime: '1:00 PM',
      endTime: '1:30 PM',
      date: new Date(2026, 0, 7),
      status: 'cancelled',
      tags: [],
      phone: '+1 (555) 333-4444',
      email: 'michael.b@email.com',
    },
    {
      id: '11',
      clientName: 'Jennifer Davis',
      clientAvatar: 'JD',
      service: 'Full Service',
      price: 95,
      startTime: '2:00 PM',
      endTime: '3:30 PM',
      date: new Date(2026, 0, 7),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 444-5555',
      email: 'jennifer.d@email.com',
    },
    {
      id: '12',
      clientName: 'Christopher Lee',
      clientAvatar: 'CL',
      service: 'Hair Design',
      price: 75,
      startTime: '4:00 PM',
      endTime: '5:00 PM',
      date: new Date(2026, 0, 7),
      status: 'confirmed',
      tags: ['First Visit'],
      phone: '+1 (555) 555-6666',
      email: 'chris.l@email.com',
    },
    {
      id: '13',
      clientName: 'Patricia Moore',
      clientAvatar: 'PM',
      service: 'Color & Cut',
      price: 130,
      startTime: '5:30 PM',
      endTime: '7:00 PM',
      date: new Date(2026, 0, 7),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 666-7777',
      email: 'patricia.m@email.com',
    },
    
    // Thursday Jan 8
    {
      id: '14',
      clientName: 'Daniel Garcia',
      clientAvatar: 'DG',
      service: 'Quick Trim',
      price: 30,
      startTime: '1:00 PM',
      endTime: '1:30 PM',
      date: new Date(2026, 0, 8),
      status: 'completed',
      tags: [],
      phone: '+1 (555) 777-8888',
      email: 'daniel.g@email.com',
    },
    {
      id: '15',
      clientName: 'Nancy Martinez',
      clientAvatar: 'NM',
      service: 'Blowout',
      price: 45,
      startTime: '2:00 PM',
      endTime: '2:45 PM',
      date: new Date(2026, 0, 8),
      status: 'confirmed',
      tags: ['Quiet Mode'],
      phone: '+1 (555) 888-9999',
      email: 'nancy.m@email.com',
    },
    {
      id: '16',
      clientName: 'Kevin Anderson',
      clientAvatar: 'KA',
      service: 'Fade Haircut',
      price: 55,
      startTime: '3:00 PM',
      endTime: '4:00 PM',
      date: new Date(2026, 0, 8),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 999-0000',
      email: 'kevin.a@email.com',
    },
    {
      id: '17',
      clientName: 'Susan Thomas',
      clientAvatar: 'ST',
      service: 'Highlights',
      price: 110,
      startTime: '4:30 PM',
      endTime: '6:00 PM',
      date: new Date(2026, 0, 8),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 000-1111',
      email: 'susan.t@email.com',
    },
    {
      id: '18',
      clientName: 'Brian Jackson',
      clientAvatar: 'BJ',
      service: 'Beard & Hair',
      price: 70,
      startTime: '6:30 PM',
      endTime: '7:30 PM',
      date: new Date(2026, 0, 8),
      status: 'no-show',
      tags: [],
      phone: '+1 (555) 111-2222',
      email: 'brian.j@email.com',
    },
    
    // Friday Jan 9
    {
      id: '19',
      clientName: 'Michelle White',
      clientAvatar: 'MW',
      service: 'Full Color',
      price: 150,
      startTime: '1:00 PM',
      endTime: '3:00 PM',
      date: new Date(2026, 0, 9),
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 222-3333',
      email: 'michelle.w@email.com',
    },
    {
      id: '20',
      clientName: 'Paul Harris',
      clientAvatar: 'PH',
      service: 'Executive Cut',
      price: 65,
      startTime: '3:30 PM',
      endTime: '4:30 PM',
      date: new Date(2026, 0, 9),
      status: 'confirmed',
      tags: ['Regular', 'Quiet Mode'],
      phone: '+1 (555) 333-4444',
      email: 'paul.h@email.com',
    },
    {
      id: '21',
      clientName: 'Laura Clark',
      clientAvatar: 'LC',
      service: 'Keratin Treatment',
      price: 180,
      startTime: '5:00 PM',
      endTime: '7:00 PM',
      date: new Date(2026, 0, 9),
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 444-5555',
      email: 'laura.c@email.com',
    },
    
    // Saturday Jan 10
    {
      id: '22',
      clientName: 'George Lewis',
      clientAvatar: 'GL',
      service: 'Haircut',
      price: 50,
      startTime: '1:00 PM',
      endTime: '2:00 PM',
      date: new Date(2026, 0, 10),
      status: 'completed',
      tags: [],
      phone: '+1 (555) 555-6666',
      email: 'george.l@email.com',
    },
    {
      id: '23',
      clientName: 'Karen Young',
      clientAvatar: 'KY',
      service: 'Hair Extensions',
      price: 200,
      startTime: '2:30 PM',
      endTime: '4:30 PM',
      date: new Date(2026, 0, 10),
      status: 'cancelled',
      tags: [],
      phone: '+1 (555) 666-7777',
      email: 'karen.y@email.com',
    },
    {
      id: '24',
      clientName: 'Steven King',
      clientAvatar: 'SK',
      service: 'Fade + Lineup',
      price: 60,
      startTime: '5:00 PM',
      endTime: '6:00 PM',
      date: new Date(2026, 0, 10),
      status: 'confirmed',
      tags: ['Hearing Loss'],
      phone: '+1 (555) 777-8888',
      email: 'steven.k@email.com',
    },
    {
      id: '25',
      clientName: 'Betty Hall',
      clientAvatar: 'BH',
      service: 'Styling',
      price: 50,
      startTime: '6:30 PM',
      endTime: '7:30 PM',
      date: new Date(2026, 0, 10),
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 888-9999',
      email: 'betty.h@email.com',
    },
    
    // Sunday Jan 11
    {
      id: '26',
      clientName: 'Edward Allen',
      clientAvatar: 'EA',
      service: 'Haircut',
      price: 45,
      startTime: '2:00 PM',
      endTime: '3:00 PM',
      date: new Date(2026, 0, 11),
      status: 'completed',
      tags: [],
      phone: '+1 (555) 999-0000',
      email: 'edward.a@email.com',
    },
    {
      id: '27',
      clientName: 'Dorothy Wright',
      clientAvatar: 'DW',
      service: 'Perm',
      price: 120,
      startTime: '3:30 PM',
      endTime: '5:30 PM',
      date: new Date(2026, 0, 11),
      status: 'confirmed',
      tags: ['First Visit'],
      phone: '+1 (555) 000-1111',
      email: 'dorothy.w@email.com',
    },

    // Monday Jan 12 - Busy Schedule
    {
      id: 'mon12-1',
      clientName: 'Robert Wilson',
      clientAvatar: 'RW',
      service: 'Haircut & Beard Trim',
      price: 55,
      startTime: '9:00 AM',
      endTime: '10:00 AM',
      date: new Date(2026, 0, 12),
      status: 'completed',
      tags: ['Regular'],
      notes: 'Prefers fade on sides',
      phone: '+1 (555) 111-2222',
      email: 'robert.w@email.com',
    },
    {
      id: 'mon12-2',
      clientName: 'Carlos Rivera',
      clientImage: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Quick Trim',
      price: 30,
      startTime: '10:00 AM',
      endTime: '10:25 AM',
      date: new Date(2026, 0, 12),
      status: 'completed',
      tags: [],
      notes: 'Walk-in client',
      phone: '+1 (555) 201-3456',
      email: 'carlos.r@email.com',
    },
    {
      id: 'mon12-5',
      clientName: 'Tyler Brooks',
      clientAvatar: 'TB',
      service: 'Buzz Cut',
      price: 25,
      startTime: '1:00 PM',
      endTime: '1:20 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: [],
      notes: 'Simple buzz, #2 all over',
      phone: '+1 (555) 403-5678',
      email: 'tyler.b@email.com',
    },
    {
      id: 'mon12-6',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Full Haircut & Style',
      price: 50,
      startTime: '1:30 PM',
      endTime: '2:30 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: ['Regular'],
      notes: 'Business professional style',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
    },
    {
      id: 'mon12-7',
      clientName: 'Antonio Martinez',
      clientImage: 'https://images.unsplash.com/photo-1608174386344-80898cec6bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Beard Sculpting',
      price: 35,
      startTime: '2:45 PM',
      endTime: '3:15 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: ['First Visit'],
      notes: 'Referred by Carlos',
      phone: '+1 (555) 504-6789',
      email: 'antonio.m@email.com',
    },
    {
      id: 'mon12-8',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Highlights & Tone',
      price: 95,
      startTime: '3:30 PM',
      endTime: '5:00 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: ['Regular'],
      notes: 'Balayage technique, honey tones',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
    },
    {
      id: 'mon12-9',
      clientName: 'Michael Chang',
      clientAvatar: 'MC',
      service: 'Kids Haircut',
      price: 25,
      startTime: '5:15 PM',
      endTime: '5:40 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: [],
      notes: 'Age 8, patient with clippers',
      phone: '+1 (555) 605-7890',
      email: 'michael.c@email.com',
    },
    {
      id: 'mon12-10',
      clientName: 'James Taylor',
      clientImage: 'https://images.unsplash.com/photo-1580643375398-5174902ebcec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut & Shave',
      price: 65,
      startTime: '6:00 PM',
      endTime: '7:00 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: ['Hearing Loss'],
      notes: 'Communicate via notes/gestures',
      phone: '+1 (555) 456-7890',
      email: 'james.t@email.com',
    },
    {
      id: 'mon12-11',
      clientName: 'Emily Chen',
      clientImage: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Express Blowout',
      price: 40,
      startTime: '7:15 PM',
      endTime: '7:45 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: [],
      notes: 'Quick evening appointment',
      phone: '+1 (555) 567-8901',
      email: 'emily.c@email.com',
    },
    {
      id: 'mon12-12',
      clientName: 'Kevin Martinez',
      clientImage: 'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Edge Up',
      price: 20,
      startTime: '8:00 PM',
      endTime: '8:20 PM',
      date: new Date(2026, 0, 12),
      status: 'confirmed',
      tags: [],
      notes: 'Line up and shape-up only',
      phone: '+1 (555) 706-8901',
      email: 'kevin.m@email.com',
    },

    // Historical appointments for Marcus Johnson (for analytics)
    {
      id: '28',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Skin Fade + Beard Trim',
      price: 65,
      startTime: '1:00 PM',
      endTime: '2:00 PM',
      date: new Date(2025, 11, 15), // Dec 15, 2025
      status: 'completed',
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'VIP client. Always tips well. Prefers same barber. Allergic to certain hair products - use hypoallergenic only.',
    },
    {
      id: '29',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Skin Fade + Beard Trim',
      price: 65,
      startTime: '2:00 PM',
      endTime: '3:00 PM',
      date: new Date(2025, 11, 1), // Dec 1, 2025
      status: 'completed',
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'VIP client. Always tips well. Prefers same barber. Allergic to certain hair products - use hypoallergenic only.',
    },
    {
      id: '30',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut',
      price: 45,
      startTime: '3:00 PM',
      endTime: '4:00 PM',
      date: new Date(2025, 10, 18), // Nov 18, 2025
      status: 'completed',
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'VIP client. Always tips well. Prefers same barber. Allergic to certain hair products - use hypoallergenic only.',
    },
    {
      id: '31',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Skin Fade',
      price: 55,
      startTime: '1:30 PM',
      endTime: '2:30 PM',
      date: new Date(2025, 10, 4), // Nov 4, 2025
      status: 'completed',
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'VIP client. Always tips well. Prefers same barber. Allergic to certain hair products - use hypoallergenic only.',
    },

    // Historical appointments for David Kim (with one cancellation)
    {
      id: '32',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Full Haircut',
      price: 45,
      startTime: '2:00 PM',
      endTime: '3:00 PM',
      date: new Date(2025, 11, 20), // Dec 20, 2025
      status: 'completed',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
      clientNotes: 'New client referred by Marcus. Works in tech, usually running late from meetings.',
    },
    {
      id: '33',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Haircut + Beard',
      price: 60,
      startTime: '3:00 PM',
      endTime: '4:00 PM',
      date: new Date(2025, 11, 5), // Dec 5, 2025
      status: 'cancelled',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
      clientNotes: 'New client referred by Marcus. Works in tech, usually running late from meetings.',
    },

    // Historical appointments for Sarah Mitchell (with one no-show)
    {
      id: '34',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Balayage Color',
      price: 120,
      startTime: '4:00 PM',
      endTime: '5:30 PM',
      date: new Date(2025, 11, 23), // Dec 23, 2025
      status: 'completed',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    {
      id: '35',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Hair Treatment',
      price: 85,
      startTime: '3:00 PM',
      endTime: '4:30 PM',
      date: new Date(2025, 11, 9), // Dec 9, 2025
      status: 'completed',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    {
      id: '36',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Balayage Color',
      price: 120,
      startTime: '4:00 PM',
      endTime: '5:30 PM',
      date: new Date(2025, 10, 25), // Nov 25, 2025
      status: 'completed',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    {
      id: '37',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Balayage Color',
      price: 120,
      startTime: '2:00 PM',
      endTime: '3:30 PM',
      date: new Date(2025, 10, 11), // Nov 11, 2025
      status: 'no-show',
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    
    // Tuesday Jan 13, 2026 (TODAY)
    {
      id: '38',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut',
      price: 45,
      startTime: '10:00 AM',
      endTime: '10:45 AM',
      date: new Date(2026, 0, 13), // Jan 13, 2026
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'Regular client, very punctual.',
    },
    {
      id: '39',
      clientName: 'Emily Chen',
      clientImage: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Color Treatment',
      price: 95,
      startTime: '2:00 PM',
      endTime: '3:30 PM',
      date: new Date(2026, 0, 13), // Jan 13, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 567-8901',
      email: 'emily.c@email.com',
    },
    {
      id: '40',
      clientName: 'David Kim',
      clientAvatar: 'DK',
      service: 'Beard Trim',
      price: 25,
      startTime: '5:00 PM',
      endTime: '5:30 PM',
      date: new Date(2026, 0, 13), // Jan 13, 2026
      status: 'confirmed',
      tags: ['First Visit'],
      notes: 'New client, first appointment',
      phone: '+1 (555) 234-5678',
      email: 'david.k@email.com',
      clientNotes: 'New client referred by Marcus. Works in tech, usually running late from meetings.',
    },
    
    // Wednesday Jan 14, 2026
    {
      id: '41',
      clientName: 'James Taylor',
      clientImage: 'https://images.unsplash.com/photo-1580643375398-5174902ebcec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut',
      price: 45,
      startTime: '9:00 AM',
      endTime: '9:45 AM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Hearing Loss'],
      phone: '+1 (555) 456-7890',
      email: 'james.t@email.com',
    },
    {
      id: '42',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Quick Touch-up',
      price: 30,
      startTime: '1:00 PM',
      endTime: '1:30 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
      clientNotes: 'Books 6 weeks in advance. Prefers afternoon appointments. Very particular about color tone.',
    },
    {
      id: '43',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Styling',
      price: 50,
      startTime: '4:00 PM',
      endTime: '5:00 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Regular', 'VIP'],
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
      clientNotes: 'Regular client, very punctual.',
    },
    {
      id: 'jan14-4',
      clientName: 'Olivia Anderson',
      clientImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Hair Color & Style',
      price: 110,
      startTime: '10:00 AM',
      endTime: '12:00 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 789-0123',
      email: 'olivia.a@email.com',
      clientNotes: 'Regular color client, prefers natural tones.',
    },
    {
      id: 'jan14-6',
      clientName: 'Jessica Brown',
      clientAvatar: 'JB',
      service: 'Blowout',
      price: 35,
      startTime: '2:00 PM',
      endTime: '2:45 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 890-1234',
      email: 'jessica.b@email.com',
    },
    {
      id: 'jan14-7',
      clientName: 'Antonio Martinez',
      clientImage: 'https://images.unsplash.com/photo-1608174386344-80898cec6bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut & Beard',
      price: 60,
      startTime: '3:00 PM',
      endTime: '3:45 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['First Visit'],
      phone: '+1 (555) 504-6789',
      email: 'antonio.m@email.com',
    },
    {
      id: 'jan14-8',
      clientName: 'Rachel Williams',
      clientImage: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Highlights',
      price: 120,
      startTime: '5:30 PM',
      endTime: '7:30 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Regular', 'VIP'],
      phone: '+1 (555) 901-2345',
      email: 'rachel.w@email.com',
      clientNotes: 'VIP client, prefers late afternoon slots.',
    },
    {
      id: 'jan14-9',
      clientName: 'Tyler Brooks',
      clientAvatar: 'TB',
      service: 'Fade',
      price: 40,
      startTime: '7:45 PM',
      endTime: '8:30 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 403-5678',
      email: 'tyler.b@email.com',
    },
    {
      id: 'jan14-10',
      clientName: 'Sophia Davis',
      clientImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Deep Conditioning Treatment',
      price: 75,
      startTime: '8:45 PM',
      endTime: '9:45 PM',
      date: new Date(2026, 0, 14), // Jan 14, 2026
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 012-3456',
      email: 'sophia.d@email.com',
      clientNotes: 'Regular client, books evening slots.',
    },
    
    // Thursday Jan 15, 2026 - Small appointments for hover testing
    {
      id: '50',
      clientName: 'Sarah Mitchell',
      clientImage: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Quick Consultation',
      price: 15,
      startTime: '1:00 PM',
      endTime: '1:15 PM',  // 15 minutes
      date: new Date(2026, 0, 15), // Jan 15, 2026
      status: 'confirmed',
      tags: ['Regular'],
      phone: '+1 (555) 345-6789',
      email: 'sarah.m@email.com',
    },
    {
      id: '51',
      clientName: 'Jessica Brown',
      clientImage: 'https://images.unsplash.com/photo-1618868380187-c8d77ebb3d7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Bang Trim',
      price: 12,
      startTime: '1:30 PM',
      endTime: '1:40 PM',  // 10 minutes
      date: new Date(2026, 0, 15), // Jan 15, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 789-0123',
      email: 'jessica.b@email.com',
    },
    {
      id: '52',
      clientName: 'Antonia Martinez',
      clientImage: 'https://images.unsplash.com/photo-1664575602554-2087b04935a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Beard Touch-up',
      price: 20,
      startTime: '2:00 PM',
      endTime: '2:30 PM',  // 30 minutes
      date: new Date(2026, 0, 15), // Jan 15, 2026
      status: 'confirmed',
      tags: ['First Visit'],
      phone: '+1 (555) 456-1234',
      email: 'antonia.m@email.com',
    },
    {
      id: '53',
      clientName: 'Marcus Johnson',
      clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Hair Lineup',
      price: 18,
      startTime: '3:15 PM',
      endTime: '3:25 PM',  // 10 minutes
      date: new Date(2026, 0, 15), // Jan 15, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 123-4567',
      email: 'marcus.j@email.com',
    },
    {
      id: '54',
      clientName: 'Emily Chen',
      clientImage: 'https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Style Consultation',
      price: 25,
      startTime: '4:00 PM',
      endTime: '4:15 PM',  // 15 minutes
      date: new Date(2026, 0, 15), // Jan 15, 2026
      status: 'confirmed',
      tags: [],
      phone: '+1 (555) 567-8901',
      email: 'emily.c@email.com',
    },

    // Friday Jan 16, 2026 - Mixed statuses for color testing
    {
      id: '60',
      clientName: 'Rachel Green',
      clientImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Haircut & Style',
      price: 65,
      startTime: '9:00 AM',
      endTime: '10:00 AM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'confirmed',
      tags: ['VIP'],
      phone: '+1 (555) 111-2222',
      email: 'rachel.g@email.com',
      notes: 'Confirmed appointment - arriving on time',
    },
    {
      id: '61',
      clientName: 'Monica Geller',
      clientAvatar: 'MG',
      service: 'Color Treatment',
      price: 120,
      startTime: '10:30 AM',
      endTime: '12:00 PM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 222-3333',
      email: 'monica.g@email.com',
      notes: 'Completed - left happy with results',
    },
    {
      id: '62',
      clientName: 'Phoebe Buffay',
      clientImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Highlights',
      price: 150,
      startTime: '1:00 PM',
      endTime: '3:00 PM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'cancelled',
      tags: [],
      phone: '+1 (555) 333-4444',
      email: 'phoebe.b@email.com',
      notes: 'Client cancelled - rescheduled to next week',
    },
    {
      id: '63',
      clientName: 'Ross Geller',
      clientAvatar: 'RG',
      service: 'Haircut',
      price: 45,
      startTime: '3:30 PM',
      endTime: '4:15 PM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'confirmed',
      tags: ['First Visit'],
      phone: '+1 (555) 444-5555',
      email: 'ross.g@email.com',
      notes: 'New client - confirmed via phone',
    },
    {
      id: '64',
      clientName: 'Chandler Bing',
      clientImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200&q=80',
      service: 'Beard Trim',
      price: 30,
      startTime: '4:30 PM',
      endTime: '5:00 PM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'completed',
      tags: ['Regular'],
      phone: '+1 (555) 555-6666',
      email: 'chandler.b@email.com',
      notes: 'Completed service - tipped well',
    },
    {
      id: '65',
      clientName: 'Joey Tribbiani',
      clientAvatar: 'JT',
      service: 'Full Haircut',
      price: 50,
      startTime: '5:15 PM',
      endTime: '6:00 PM',
      date: new Date(2026, 0, 16), // Jan 16, 2026
      status: 'cancelled',
      tags: [],
      phone: '+1 (555) 666-7777',
      email: 'joey.t@email.com',
      notes: 'Last minute cancellation - no show',
    },
  ];

  // Initialize appointments state
  React.useEffect(() => {
    if (appointmentsState.length === 0) {
      setAppointmentsState(appointments);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Use appointmentsState for filtering
  const activeAppointments = appointmentsState.length > 0 ? appointmentsState : appointments;

  // Calculate client analytics
  const getClientAnalytics = (clientName: string) => {
    const clientAppointments = activeAppointments.filter(apt => apt.clientName === clientName);
    const totalAppointments = clientAppointments.length;
    const completedAppointments = clientAppointments.filter(apt => apt.status === 'completed');
    const cancelledAppointments = clientAppointments.filter(apt => apt.status === 'cancelled');
    const noShowAppointments = clientAppointments.filter(apt => apt.status === 'no-show');
    
    const totalRevenue = completedAppointments.reduce((sum, apt) => sum + apt.price, 0);
    const showRate = totalAppointments > 0 
      ? Math.round((completedAppointments.length / totalAppointments) * 100) 
      : 0;
    const cancellationRate = totalAppointments > 0
      ? Math.round(((cancelledAppointments.length + noShowAppointments.length) / totalAppointments) * 100)
      : 0;

    return {
      totalRevenue,
      showRate,
      cancellationRate,
      totalAppointments,
      completedCount: completedAppointments.length,
      cancelledCount: cancelledAppointments.length,
      noShowCount: noShowAppointments.length,
      totalVisits: totalAppointments,
      totalSpent: totalRevenue,
    };
  };

  // ESC key handler for discard confirmation modal
  React.useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showDiscardConfirm) {
        setShowDiscardConfirm(false);
        setDiscardAction(null);
      }
    };

    if (showDiscardConfirm) {
      window.addEventListener('keydown', handleEscKey);
      return () => window.removeEventListener('keydown', handleEscKey);
    }
  }, [showDiscardConfirm]);

  const handleCancelAppointment = () => {
    if (selectedAppointment) {
      // NOTE: When an appointment is deleted, split open block segments remain split.
      // They are now independent blocks and won't automatically merge back together.
      // This is intentional - the provider can manually delete unwanted segments if needed.
      setAppointmentsState(prev => prev.filter(apt => apt.id !== selectedAppointment.id));
      setShowCancelConfirm(false);
      setSelectedAppointment(null);
    }
  };

  const handleBusinessNameClick = () => {
    setTempBusinessName(businessName);
    setIsEditingBusinessName(true);
  };

  const handleBusinessNameSave = () => {
    if (tempBusinessName.trim()) {
      setBusinessName(tempBusinessName.trim());
    }
    setIsEditingBusinessName(false);
  };

  const handleBusinessNameCancel = () => {
    setIsEditingBusinessName(false);
    setTempBusinessName('');
  };

  // Focus input when editing starts
  React.useEffect(() => {
    if (isEditingBusinessName && businessNameInputRef.current) {
      businessNameInputRef.current.focus();
      businessNameInputRef.current.select();
    }
  }, [isEditingBusinessName]);

  const formatDate = (date: Date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
  };

  // Helper: Convert Date to local date string (YYYY-MM-DD) without timezone shifts
  const formatDateToLocalString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getWeekDates = (date: Date) => {
    // Start from the selected date (current day on the left)
    const week = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(date);
      d.setDate(date.getDate() + i);
      week.push(d);
    }
    return week;
  };

  const weekDates = getWeekDates(new Date(selectedDate));

  // Generate calendar grid
  const generateCalendar = () => {
    const year = calendarViewDate.getFullYear();
    const month = calendarViewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, isCurrentMonth: false, date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, isCurrentMonth: true, date: new Date(year, month, i) });
    }
    // Next month days to fill the grid
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ day: i, isCurrentMonth: false, date: new Date(year, month + 1, i) });
    }

    return days;
  };

  const calendarDays = generateCalendar();

  const goToPreviousMonth = () => {
    setCalendarViewDate(new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCalendarViewDate(new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setSelectedDate(new Date());
    setViewMode('day'); // Switch to day view when clicking Today
  };

  // Range picker navigation functions
  const goToRangePickerPreviousMonth = () => {
    setRangePickerMonth(new Date(rangePickerMonth.getFullYear(), rangePickerMonth.getMonth() - 1, 1));
  };

  const goToRangePickerNextMonth = () => {
    setRangePickerMonth(new Date(rangePickerMonth.getFullYear(), rangePickerMonth.getMonth() + 1, 1));
  };

  // Generate calendar for range picker dropdown
  const generateRangePickerCalendar = () => {
    const year = rangePickerMonth.getFullYear();
    const month = rangePickerMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, isCurrentMonth: false, date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, isCurrentMonth: true, date: new Date(year, month, i) });
    }
    // Next month days to fill the grid
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ day: i, isCurrentMonth: false, date: new Date(year, month + 1, i) });
    }

    return days;
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  };

  // Check if a date is in the past (before today)
  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset to start of day
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  // Helper functions for date dropdown calendar
  const generateDateDropdownCalendar = (referenceDate: Date) => {
    const year = referenceDate.getFullYear();
    const month = referenceDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, isCurrentMonth: false, date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, isCurrentMonth: true, date: new Date(year, month, i) });
    }
    // Next month days to fill the grid
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ day: i, isCurrentMonth: false, date: new Date(year, month + 1, i) });
    }

    return days;
  };

  const formatDateForDisplay = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString + 'T00:00:00');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  // Helper function to calculate time range from appointments
  const getTimeRangeFromAppointments = () => {
    let earliestHour = 12; // Default start
    let latestHour = 20; // Default end (8 PM)
    
    // Filter appointments for the current view
    const relevantAppointments = activeAppointments.filter(apt => {
      if (viewMode === 'day') {
        return isSameDay(apt.date, calendarViewDate);
      } else if (viewMode === 'week') {
        // Get start of week (Sunday)
        const weekStart = new Date(calendarViewDate);
        weekStart.setDate(calendarViewDate.getDate() - calendarViewDate.getDay());
        weekStart.setHours(0, 0, 0, 0);
        
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        weekEnd.setHours(23, 59, 59, 999);
        
        return apt.date >= weekStart && apt.date <= weekEnd;
      }
      return false;
    });
    
    // Parse appointment times to find earliest and latest
    relevantAppointments.forEach(apt => {
      // Parse start time
      const [timeStr, period] = apt.startTime.split(' ');
      let hour = parseInt(timeStr.split(':')[0]);
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      
      // Parse end time
      const [endTimeStr, endPeriod] = apt.endTime.split(' ');
      let endHour = parseInt(endTimeStr.split(':')[0]);
      if (endPeriod === 'PM' && endHour !== 12) endHour += 12;
      if (endPeriod === 'AM' && endHour === 12) endHour = 0;
      
      if (hour < earliestHour) earliestHour = hour;
      if (endHour > latestHour) latestHour = endHour;
    });
    
    return { earliestHour, latestHour };
  };

  // Time slots - show full 24-hour day (0-23 hours) so calendar can be scrolled to see all hours
  const { earliestHour, latestHour } = getTimeRangeFromAppointments();
  const timeSlots = [];
  for (let hour = 0; hour <= 23; hour++) {
    const h = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    const period = hour >= 12 ? 'PM' : 'AM';
    timeSlots.push(`${h} ${period}`);
  }

  const timeToPosition = (timeStr: string) => {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let hour = hours;
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
    
    // Get the starting hour from timeSlots
    const firstSlot = timeSlots[0];
    if (!firstSlot) return 0;
    
    const [hourStr, slotPeriod] = firstSlot.split(' ');
    let baseHour = parseInt(hourStr);
    if (slotPeriod === 'PM' && baseHour !== 12) baseHour += 12;
    if (slotPeriod === 'AM' && baseHour === 12) baseHour = 0;
    
    const minutesSinceStart = (hour - baseHour) * 60 + (minutes || 0);
    return minutesSinceStart * pixelsPerMinute;
  };

  const calculateAppointmentHeight = (startTime: string, endTime: string) => {
    const start = timeToPosition(startTime);
    const end = timeToPosition(endTime);
    return end - start;
  };

  // Calculate overlapping appointments and assign columns (Tetris algorithm)
  const calculateAppointmentColumns = (appointments: Appointment[]) => {
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + (minutes || 0);
    };

    // Sort by start time
    const sorted = [...appointments].sort((a, b) => 
      timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
    );

    const columns: Map<string, { column: number; totalColumns: number; left: string; width: string }> = new Map();
    const columnEnds: number[] = []; // Track when each column becomes free

    sorted.forEach(apt => {
      const startMinutes = timeToMinutes(apt.startTime);
      const endMinutes = timeToMinutes(apt.endTime);

      // Find the first available column
      let column = 0;
      for (let i = 0; i < columnEnds.length; i++) {
        if (columnEnds[i] <= startMinutes) {
          column = i;
          break;
        }
        column = i + 1;
      }

      // Update column end time
      if (column >= columnEnds.length) {
        columnEnds.push(endMinutes);
      } else {
        columnEnds[column] = endMinutes;
      }

      // Find all overlapping appointments to determine total columns
      const overlapping = sorted.filter(other => {
        const otherStart = timeToMinutes(other.startTime);
        const otherEnd = timeToMinutes(other.endTime);
        return otherStart < endMinutes && otherEnd > startMinutes;
      });

      const totalColumns = Math.max(
        column + 1,
        ...overlapping.map(other => {
          const existingColumn = columns.get(other.id);
          return existingColumn ? existingColumn.column + 1 : 1;
        })
      );

      columns.set(apt.id, {
        column,
        totalColumns,
        left: `${(column / totalColumns) * 100}%`,
        width: `${(1 / totalColumns) * 100}%`
      });
    });

    // Update all overlapping appointments with correct totalColumns
    columns.forEach((value, aptId) => {
      const apt = appointments.find(a => a.id === aptId);
      if (!apt) return;

      const startMinutes = timeToMinutes(apt.startTime);
      const endMinutes = timeToMinutes(apt.endTime);

      const overlapping = appointments.filter(other => {
        const otherStart = timeToMinutes(other.startTime);
        const otherEnd = timeToMinutes(other.endTime);
        return otherStart < endMinutes && otherEnd > startMinutes;
      });

      const maxColumns = Math.max(...overlapping.map(o => columns.get(o.id)?.column ?? 0)) + 1;

      columns.set(aptId, {
        ...value,
        totalColumns: maxColumns,
        left: `calc(${(value.column / maxColumns) * 100}% + 1rem)`,
        width: `calc(${(1 / maxColumns) * 100}% - ${maxColumns > 1 ? '1.25rem' : '2rem'})`
      });
    });

    return columns;
  };

  // Calculate scaled time position when an appointment is hovered
  // This accounts for the time ruler scaling FROM the appointment's END time onwards
  const timeToPositionScaled = (timeStr: string) => {
    const basePosition = timeToPosition(timeStr);
    
    if (!hoveredAppointmentId) {
      return basePosition;
    }
    
    const hoveredApt = filteredAppointments.find(a => a.id === hoveredAppointmentId);
    if (!hoveredApt || !isSameDay(hoveredApt.date, selectedDate)) {
      return basePosition;
    }
    
    const hoveredAptEndPos = timeToPosition(hoveredApt.endTime);
    const hoveredAptStartPos = timeToPosition(hoveredApt.startTime);
    const hoveredAptHeight = hoveredAptEndPos - hoveredAptStartPos;
    const targetExpandedHeight = 140;
    const expansionAmount = Math.max(0, targetExpandedHeight - hoveredAptHeight);
    
    // CRITICAL: The end time marker and ALL markers after it must shift down by expansion amount
    // Only times BEFORE the end time stay in their original position
    if (basePosition < hoveredAptEndPos) {
      return basePosition;  // Times before the end time stay static
    }
    
    // The end time marker itself AND all times after it shift down by expansion amount
    // This keeps the end time marker perfectly aligned with the bottom of the expanded card
    return basePosition + expansionAmount;
  };

  // Helper to check if expanding this appointment would overlap with elements below
  const wouldOverlapElementsBelow = (apt: Appointment) => {
    const aptTop = timeToPosition(apt.startTime);
    const aptHeight = calculateAppointmentHeight(apt.startTime, apt.endTime);
    const expandedHeight = Math.max(140, aptHeight); // Increased from 100 to 140
    const expandedBottom = aptTop + expandedHeight;
    
    // Check for appointments that would overlap with the expanded view
    const hasOverlappingAppointment = filteredAppointments.some(otherApt => {
      if (otherApt.id === apt.id || !isSameDay(otherApt.date, selectedDate)) return false;
      const otherTop = timeToPosition(otherApt.startTime);
      // Check if the other appointment starts before the expanded bottom
      return otherTop < expandedBottom && otherTop >= aptTop + aptHeight;
    });
    
    if (hasOverlappingAppointment) return true;
    
    // Check for closed blocks that would overlap
    const hasOverlappingClosedBlock = closedBlocks.some(block => {
      if (!block || !block.date) return false;
      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
      if (!isSameDay(blockDate, selectedDate)) return false;
      const blockTop = timeToPosition(block.startTime);
      return blockTop < expandedBottom && blockTop >= aptTop + aptHeight;
    });
    
    if (hasOverlappingClosedBlock) return true;
    
    // Check for open blocks that would overlap
    const hasOverlappingOpenBlock = openBlocks.some(block => {
      if (!block || !block.date) return false;
      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
      if (!isSameDay(blockDate, selectedDate)) return false;
      const blockTop = timeToPosition(block.startTime);
      return blockTop < expandedBottom && blockTop >= aptTop + aptHeight;
    });
    
    return hasOverlappingOpenBlock;
  };

  // Helper to calculate cumulative offset from time slot expansions
  const calculateCumulativeOffset = (baseTop: number) => {
    let cumulativeOffset = 0;
    
    // If there's a hovered appointment, check if it's above this element
    if (hoveredAppointmentId) {
      const hoveredApt = filteredAppointments.find(a => a.id === hoveredAppointmentId);
      if (hoveredApt && isSameDay(hoveredApt.date, calendarViewDate)) {
        const hoveredTop = timeToPosition(hoveredApt.startTime);
        const hoveredHeight = calculateAppointmentHeight(hoveredApt.startTime, hoveredApt.endTime);
        
        // Check if expansion would overlap with elements below
        const wouldOverlap = wouldOverlapElementsBelow(hoveredApt);
        
        // Only push elements down if they would overlap with the expanded appointment
        if (hoveredTop < baseTop && wouldOverlap && hoveredHeight < 140) { // Changed from 100 to 140
          const expandedHeight = Math.max(140, hoveredHeight); // Changed from 100 to 140
          const expansionAmount = expandedHeight - hoveredHeight;
          
          // Only apply offset if this element would be affected by the expansion
          const hoveredBottom = hoveredTop + hoveredHeight;
          const expandedBottom = hoveredTop + expandedHeight;
          
          if (baseTop < expandedBottom && baseTop >= hoveredBottom) {
            cumulativeOffset += expansionAmount;
          }
        }
      }
    }
    
    return cumulativeOffset;
  };

  // Helper to calculate scaled position and height for accordion behavior
  const calculateAccordionScaling = (startTime: string, endTime: string) => {
    const baseTop = timeToPosition(startTime);
    const baseBottom = timeToPosition(endTime);
    const baseHeight = baseBottom - baseTop;
    
    if (!hoveredAppointmentId) {
      return { top: baseTop, height: baseHeight };
    }
    
    const hoveredApt = filteredAppointments.find(a => a.id === hoveredAppointmentId);
    if (!hoveredApt || !isSameDay(hoveredApt.date, selectedDate)) {
      return { top: baseTop, height: baseHeight };
    }
    
    const hoveredAptStartPos = timeToPosition(hoveredApt.startTime);
    const hoveredAptEndPos = timeToPosition(hoveredApt.endTime);
    const hoveredAptHeight = calculateAppointmentHeight(hoveredApt.startTime, hoveredApt.endTime);
    
    // Calculate appointment duration in minutes
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + (minutes || 0);
    };
    const hoveredAptStartMinutes = timeToMinutes(hoveredApt.startTime);
    const hoveredAptEndMinutes = timeToMinutes(hoveredApt.endTime);
    const hoveredAptDuration = hoveredAptEndMinutes - hoveredAptStartMinutes;
    
    
    const targetExpandedHeight = 140;
    // Only expand if appointment is currently smaller than target
    const expansionAmount = Math.max(0, targetExpandedHeight - hoveredAptHeight);
    
    // If this is the hovered appointment itself
    if (startTime === hoveredApt.startTime && endTime === hoveredApt.endTime) {
      return {
        top: baseTop,  // Stay in original position
        height: Math.max(hoveredAptHeight, targetExpandedHeight)  // Expand to at least target height, or keep current if larger
      };
    }
    
    // If this appointment starts at or after the hovered appointment's END time, push it down
    if (baseTop >= hoveredAptEndPos) {
      return { 
        top: baseTop + expansionAmount,  // Push down by the expansion amount (0 if no expansion needed)
        height: baseHeight  // Keep original height
      };
    }
    
    // Otherwise, use original position and height
    return { top: baseTop, height: baseHeight };
  };

  // Helper function to check if two appointments are close to each other (within 15 minutes)
  const checkAppointmentsClose = (apt1: Appointment, apt2: Appointment) => {
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + (minutes || 0);
    };

    const apt1Start = timeToMinutes(apt1.startTime);
    const apt1End = timeToMinutes(apt1.endTime);
    const apt2Start = timeToMinutes(apt2.startTime);
    const apt2End = timeToMinutes(apt2.endTime);

    // Check if they overlap OR are within 15 minutes of each other
    const overlap = apt1Start < apt2End && apt1End > apt2Start;
    const closeAfter = Math.abs(apt2Start - apt1End) <= 15;
    const closeBefore = Math.abs(apt1Start - apt2End) <= 15;
    
    return overlap || closeAfter || closeBefore;
  };

  const getCurrentTimePosition = () => {
    const now = new Date(currentTime);
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    // Get the starting hour from timeSlots
    const firstSlot = timeSlots[0];
    if (!firstSlot) return 0;
    
    const [hourStr, period] = firstSlot.split(' ');
    let startHour = parseInt(hourStr);
    if (period === 'PM' && startHour !== 12) startHour += 12;
    if (period === 'AM' && startHour === 12) startHour = 0;
    
    const totalMinutes = (hours - startHour) * 60 + minutes; // Relative to start hour
    return totalMinutes * pixelsPerMinute;
  };

  const filteredAppointments = activeAppointments.filter(apt => {
    const matchesSearch = searchQuery === '' || 
      apt.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.service.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = selectedStatusFilters.length === 0 || 
      selectedStatusFilters.includes(apt.status);
    
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return 'bg-sky-100 border border-sky-200 text-sky-600';
      case 'cancelled':
        return 'bg-red-100 border border-red-200 text-red-700';
      case 'no-show':
        return 'bg-red-100 border border-red-200 text-red-700';
      case 'completed':
        return 'bg-green-100 border border-green-200 text-green-700';
    }
  };

  // Get subtle background tint for appointment cards
  const getStatusBackground = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed':
        return 'bg-sky-100/80';
      case 'completed':
        return 'bg-green-100/80';
      case 'cancelled':
        return 'bg-red-100/80';
      case 'no-show':
        return 'bg-red-100/80';
      default:
        return 'bg-white';
    }
  };

  // Calculate appointment duration in minutes
  const calculateDurationMinutes = (startTime: string, endTime: string) => {
    const timeToMinutes = (timeStr: string) => {
      const [time, period] = timeStr.split(' ');
      const [hours, minutes] = time.split(':').map(Number);
      let hour = hours;
      if (period === 'PM' && hour !== 12) hour += 12;
      if (period === 'AM' && hour === 12) hour = 0;
      return hour * 60 + (minutes || 0);
    };
    
    return timeToMinutes(endTime) - timeToMinutes(startTime);
  };

  /**
   * RESPONSIVE APPOINTMENT CARD SYSTEM
   * 
   * Pixel-Based Conditional Rendering:
   * - Uses actual displayHeight (in pixels) instead of duration
   * - Adapts automatically to zoom level changes
   * - Tier 1 (< 80px): Avatar + Name only
   * - Tier 2 (80px - 120px): + Service Name
   * - Tier 3 (120px+): + Price, Time Range, Notes
   * 
   * Mobile/Touch Optimization:
   * - Tap to expand: First tap expands card, second tap opens modal
   * - Responsive text sizes using Tailwind breakpoints (text-xs md:text-sm)
   * - Elements hide on mobile using hidden md:flex for better space usage
   * - Click-outside handler auto-closes expanded appointments
   */

  // Calculate stats based on current view mode and date
  const getDateFilteredAppointments = () => {
    if (viewMode === 'appointments') {
      // Use list filter mode when in appointments view
      if (listFilterMode === 'day') {
        return appointmentsState.filter(apt => isSameDay(apt.date, calendarViewDate));
      } else if (listFilterMode === 'week') {
        const weekStart = new Date(calendarViewDate);
        weekStart.setDate(calendarViewDate.getDate() - calendarViewDate.getDay());
        weekStart.setHours(0, 0, 0, 0);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);
        return appointmentsState.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= weekStart && aptDate < weekEnd;
        });
      } else { // month
        const monthStart = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth(), 1);
        const monthEnd = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 0, 23, 59, 59);
        return appointmentsState.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= monthStart && aptDate <= monthEnd;
        });
      }
    } else if (viewMode === 'day') {
      // Day view - show stats for the current day
      return appointmentsState.filter(apt => isSameDay(apt.date, calendarViewDate));
    } else if (viewMode === 'week') {
      // Week view - show stats for the current week
      const weekStart = new Date(calendarViewDate);
      weekStart.setDate(calendarViewDate.getDate() - calendarViewDate.getDay());
      weekStart.setHours(0, 0, 0, 0);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);
      return appointmentsState.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= weekStart && aptDate < weekEnd;
      });
    } else if (viewMode === 'month') {
      // Month view - show stats for the current month
      const monthStart = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth(), 1);
      const monthEnd = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 0, 23, 59, 59);
      return appointmentsState.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= monthStart && aptDate <= monthEnd;
      });
    } else {
      // Fallback to current day
      return appointmentsState.filter(apt => isSameDay(apt.date, calendarViewDate));
    }
  };

  const dateFilteredAppointments = getDateFilteredAppointments();
  const totalAppointments = dateFilteredAppointments.length;
  const completedCount = dateFilteredAppointments.filter(apt => apt.status === 'completed').length;
  const confirmedCount = dateFilteredAppointments.filter(apt => apt.status === 'confirmed').length;
  const noShowCount = dateFilteredAppointments.filter(apt => apt.status === 'no-show').length;
  
  // Get appointments filtered by list filter mode with advanced filters
  const getListFilteredAppointments = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let filteredAppointments = [];
    
    if (listFilterMode === 'day') {
      // Show all appointments for the selected day
      filteredAppointments = appointmentsState.filter(apt => isSameDay(apt.date, calendarViewDate));
    } else if (listFilterMode === 'week') {
      // Show all appointments for the selected week
      const weekStart = new Date(calendarViewDate);
      weekStart.setDate(calendarViewDate.getDate() - calendarViewDate.getDay());
      weekStart.setHours(0, 0, 0, 0);
      
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);
      
      filteredAppointments = appointmentsState.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= weekStart && aptDate < weekEnd;
      });
    } else {
      // Show all appointments for the selected month
      const monthStart = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth(), 1);
      const monthEnd = new Date(calendarViewDate.getFullYear(), calendarViewDate.getMonth() + 1, 0, 23, 59, 59);
      
      filteredAppointments = appointmentsState.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= monthStart && aptDate <= monthEnd;
      });
    }
    
    // Apply status filters if any are selected
    if (selectedStatusFilters.length > 0) {
      filteredAppointments = filteredAppointments.filter(apt => 
        selectedStatusFilters.includes(apt.status)
      );
    }
    
    // Apply search filter
    if (appointmentSearchQuery) {
      const searchLower = appointmentSearchQuery.toLowerCase();
      filteredAppointments = filteredAppointments.filter(apt =>
        apt.clientName.toLowerCase().includes(searchLower) ||
        apt.service?.toLowerCase().includes(searchLower) ||
        apt.email?.toLowerCase().includes(searchLower) ||
        apt.phone?.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply service filter
    if (selectedServices.length > 0) {
      filteredAppointments = filteredAppointments.filter(apt => 
        apt.service && selectedServices.some(service => 
          apt.service!.toLowerCase().includes(service.toLowerCase())
        )
      );
    }
    
    // Apply sorting
    filteredAppointments.sort((a, b) => {
      let comparison = 0;
      
      switch (appointmentSortBy) {
        case 'date':
          const dateCompare = new Date(a.date).getTime() - new Date(b.date).getTime();
          if (dateCompare !== 0) {
            comparison = dateCompare;
          } else {
            // If dates are equal, sort by time
            const timeToMinutes = (timeStr: string) => {
              const [time, period] = timeStr.split(' ');
              const [hours, minutes] = time.split(':').map(Number);
              let hour = hours;
              if (period === 'PM' && hour !== 12) hour += 12;
              if (period === 'AM' && hour === 12) hour = 0;
              return hour * 60 + minutes;
            };
            comparison = timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
          }
          break;
        case 'client':
          comparison = a.clientName.localeCompare(b.clientName);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'service':
          comparison = (a.service || '').localeCompare(b.service || '');
          break;
      }
      
      return appointmentSortOrder === 'asc' ? comparison : -comparison;
    });
    
    return filteredAppointments;
  };
  const cancelledCount = dateFilteredAppointments.filter(apt => apt.status === 'cancelled').length;
  
  // Revenue excludes no-shows (only completed and confirmed appointments count)
  const totalRevenue = dateFilteredAppointments
    .filter(apt => apt.status === 'completed' || apt.status === 'confirmed')
    .reduce((sum, apt) => sum + apt.price, 0);
  
  const occupancyPercentage = totalAppointments > 0 ? Math.round((completedCount / totalAppointments) * 100) : 0;

  // Get all unique services for filter dropdown
  const getAllUniqueServices = () => {
    const services = new Set<string>();
    appointmentsState.forEach(apt => {
      if (apt.service) {
        // Split multi-service appointments
        apt.service.split(',').forEach(s => {
          const trimmed = s.trim().replace(/\s*\(x\d+\)/, ''); // Remove quantity indicators
          if (trimmed) services.add(trimmed);
        });
      }
    });
    return Array.from(services).sort();
  };

  const getTagIcon = (tag: string) => {
    if (tag.toLowerCase().includes('quiet')) return <VolumeX className="w-3 h-3 text-white" />;
    if (tag.toLowerCase().includes('hearing')) return <Ear className="w-3 h-3 text-white" />;
    return null;
  };

  // Theme helpers
  const isDark = themeMode !== 'light';
  const isAbsolute = themeMode === 'absolute';
  const isDarkMode = isDark; // Compatibility shim for legacy references

  return (
    <>
    <div className="flex h-screen bg-white text-gray-900 overflow-hidden">
      {/* Minimal Left Sidebar - Hidden on mobile */}
      <div className={`${isSidebarExpanded ? 'w-56' : 'w-16'} hidden md:flex flex-col z-50 relative transition-all duration-300 border-r ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-gray-50 border-gray-200'}`}>
        {/* Hamburger Menu */}
        <div className={`p-3 border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          <button 
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
            className={`h-10 w-10 flex items-center justify-center rounded-lg transition-all ${isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-[#2d3545]') : 'hover:bg-gray-200'}`}
          >
            <Menu className={`w-5 h-5 ${isDark ? 'text-[#e8eaed]' : 'text-gray-700'}`} />
          </button>
        </div>

        {/* Top Navigation Icons */}
        <div className="p-3 space-y-3">
          <div className="relative group/nav">
            <button 
              onClick={() => {
                setActiveView('appointments');
                setShowDatePicker(!showDatePicker);
              }}
              className={`relative flex items-center py-3 ${
                activeView === 'appointments' 
                  ? (isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white')
                  : (isDark ? (isAbsolute ? 'bg-transparent text-[#9ba3af] hover:bg-white/10 hover:text-white' : 'bg-transparent text-[#9ba3af] hover:bg-[#2d3545]/50 hover:text-[#e8eaed]') : 'bg-transparent text-gray-600 hover:bg-gray-100')
              } rounded-lg transition-all duration-300 ${
                !isSidebarExpanded 
                  ? 'w-full justify-center px-0' 
                  : 'w-full gap-3 px-4'
              }`}>
              <Calendar className="w-5 h-5 flex-shrink-0" />
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                !isSidebarExpanded ? 'w-0 opacity-0' : 'w-auto'
              }`}>Appointments</span>
            </button>
          </div>

          <div className="relative group/nav">
            <button 
              onClick={() => setActiveView('profile')}
              className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
                !isSidebarExpanded 
                  ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
                  : 'w-full gap-3 px-4'
              } ${
                activeView === 'profile' 
                  ? (isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white') 
                  : (isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-[#2d3545]/50') : 'hover:bg-gray-100')
              }`}>
              <User className={`w-5 h-5 flex-shrink-0 ${
                activeView === 'profile' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-[#9ba3af] group-hover:text-white' : 'text-[#9ba3af] group-hover:text-[#e8eaed]') : 'text-gray-600 group-hover:text-gray-900')
              }`} />
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                !isSidebarExpanded ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
              } ${
                activeView === 'profile' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-white' : 'text-[#e8eaed]') : 'text-gray-700')
              }`}>Profile</span>
            </button>
          </div>

          {/* Analytics */}
          <div className="relative group/nav">
            <button 
              onClick={() => setActiveView('analytics')}
              className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
                !isSidebarExpanded 
                  ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
                  : 'w-full gap-3 px-4'
              } ${
                activeView === 'analytics' 
                  ? (isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white') 
                  : (isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-[#2d3545]/50') : 'hover:bg-gray-100')
              }`}>
              <BarChart2 className={`w-5 h-5 flex-shrink-0 ${
                activeView === 'analytics' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-[#9ba3af] group-hover:text-white' : 'text-[#9ba3af] group-hover:text-[#e8eaed]') : 'text-gray-600 group-hover:text-gray-900')
              }`} />
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                !isSidebarExpanded ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
              } ${
                activeView === 'analytics' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-white' : 'text-[#e8eaed]') : 'text-gray-700')
              }`}>Analytics</span>
            </button>
          </div>

          {/* Clients */}
          <div className="relative group/nav">
            <button 
              onClick={() => setActiveView('clients')}
              className={`relative flex items-center py-3 rounded-lg transition-all duration-300 group ${
                !isSidebarExpanded 
                  ? 'w-full justify-center px-0 hover:w-[180px] hover:justify-start hover:px-4 hover:z-50' 
                  : 'w-full gap-3 px-4'
              } ${
                activeView === 'clients' 
                  ? (isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white') 
                  : (isDark ? (isAbsolute ? 'hover:bg-white/10' : 'hover:bg-[#2d3545]/50') : 'hover:bg-gray-100')
              }`}>
              <Users className={`w-5 h-5 flex-shrink-0 ${
                activeView === 'clients' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-[#9ba3af] group-hover:text-white' : 'text-[#9ba3af] group-hover:text-[#e8eaed]') : 'text-gray-600 group-hover:text-gray-900')
              }`} />
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                !isSidebarExpanded ? 'w-0 opacity-0 group-hover:w-auto group-hover:opacity-100 group-hover:ml-3' : 'w-auto'
              } ${
                activeView === 'clients' ? (isDark ? 'text-black' : 'text-white') : (isDark ? (isAbsolute ? 'text-white' : 'text-[#e8eaed]') : 'text-gray-700')
              }`}>Clients</span>
            </button>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Bottom Icons */}
        <div className={`p-3 space-y-3 border-t ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
          {/* Global Settings Button */}
          <div className="relative group/nav">
            <button 
              onClick={() => setActiveView('settings')}
              className={`h-10 flex items-center justify-start transition-all duration-300 w-full rounded-lg ${
                activeView === 'settings'
                  ? (isDark ? 'bg-white text-gray-900' : 'bg-gray-900 text-white')
                  : (isDark ? (isAbsolute ? 'text-[#9ba3af] hover:text-white hover:bg-white/10' : 'text-[#9ba3af] hover:text-[#e8eaed] hover:bg-[#2d3545]/50') : 'text-gray-600 hover:text-gray-900')
              }`}
            >
              <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
                <Settings className="w-5 h-5" />
              </div>
              {isSidebarExpanded && (
                <span className="text-sm font-medium whitespace-nowrap ml-2">
                  Global Settings
                </span>
              )}
            </button>
            {/* Tooltip when collapsed */}
            {!isSidebarExpanded && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-2 bg-[#232938] text-[#e8eaed] text-sm rounded-lg opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 whitespace-nowrap shadow-xl z-[70] border border-white/10">
                Global Settings
              </div>
            )}
          </div>
          
          <div className="relative group/nav">
            <button className={`h-10 flex items-center justify-start transition-all duration-300 w-full rounded-lg ${
              isDark ? 'text-[#9ba3af] hover:text-[#e8eaed] hover:bg-[#2d3545]/50' : 'text-gray-600 hover:text-gray-900'
            }`}>
              <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
                <LogOut className="w-5 h-5" />
              </div>
              {isSidebarExpanded && (
                <span className="text-sm font-medium whitespace-nowrap ml-2">
                  Log Out
                </span>
              )}
            </button>
            {/* Tooltip when collapsed */}
            {!isSidebarExpanded && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-2 bg-[#232938] text-[#e8eaed] text-sm rounded-lg opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 whitespace-nowrap shadow-xl z-[70] border border-white/10">
                Log Out
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 flex flex-col overflow-hidden transition-colors duration-300 pb-14 md:pb-0 ${isDark && activeView === 'appointments' ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'}`}>
        {/* Top Bar */}
        <div className={`border-b px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between md:justify-center relative h-[48px] md:h-[56px] transition-colors duration-300 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/10') : 'bg-white border-gray-200'}`}>
          {/* Left spacer for mobile to balance the right buttons */}
          <div className="md:hidden w-16"></div>
          
          {/* Center: View Name */}
          <div className="flex items-center gap-2 md:absolute md:left-1/2 md:-translate-x-1/2">
            <span className={`text-sm md:text-base font-semibold transition-colors duration-300 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {activeView === 'appointments' ? 'Appointments' : activeView === 'profile' ? 'Profile' : activeView === 'analytics' ? 'Analytics' : activeView === 'clients' ? 'Clients' : 'Settings'}
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 md:gap-2 md:absolute right-4 md:right-6">
            {/* Desktop Create Button - Only for Appointments View */}
            {activeView === 'appointments' && (
              <button 
                onClick={() => {
                  if (isPastDate(calendarViewDate)) {
                    toast.error('Cannot create appointments on past dates', {
                      description: 'Please select today or a future date.',
                      duration: 3000
                    });
                    return;
                  }
                  setShowCreateAppointment(true);
                  setSelectedAppointment(null);
                }}
                className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-medium text-sm ${
                  isDark 
                    ? 'bg-white text-gray-900 hover:bg-gray-100' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Create</span>
              </button>
            )}

            {/* Global Settings Button */}
            <button 
              onClick={() => {
                if (activeView === 'appointments' || activeView === 'profile') {
                  setShowSettings(true);
                }
              }}
              className={`p-1.5 md:p-1.5 rounded-lg transition-all ${
                (activeView === 'appointments' || activeView === 'profile')
                  ? (isDark ? 'hover:bg-[#2d3545]/50' : 'hover:bg-gray-100')
                  : 'opacity-50 cursor-not-allowed'
              }`}
              title={(activeView === 'appointments' || activeView === 'profile') ? 'Settings' : 'Settings not available'}
            >
              <Settings className={`w-4 h-4 md:w-4 md:h-4 transition-colors duration-300 ${isDark ? 'text-[#9ba3af]' : 'text-gray-600'}`} />
            </button>

            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`p-1.5 md:p-1.5 rounded-lg transition-all relative ${
              isDark ? 'hover:bg-[#2d3545]/50' : 'hover:bg-gray-100'
            }`}>
              <Bell className={`w-4 h-4 md:w-4 md:h-4 transition-colors duration-300 ${isDark ? 'text-[#9ba3af]' : 'text-gray-600'}`} />
              <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-sky-400 rounded-full"></div>
            </button>
          </div>
        </div>

        {/* Notification Panel */}
        {showNotifications && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-40"
              onClick={() => setShowNotifications(false)}
            ></div>
            
            {/* Panel */}
            <div className="absolute top-12 md:top-16 right-2 md:right-6 w-[calc(100vw-1rem)] md:w-96 max-h-[600px] z-50 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className={`rounded-xl shadow-2xl border overflow-hidden ${
              isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#252a38] border-white/10') : 'bg-white border-gray-200'
            }`}>
              {/* Header */}
              <div className={`px-4 py-3 border-b flex items-center justify-between ${
                isDark ? (isAbsolute ? 'border-white/10 bg-black' : 'border-white/10 bg-[#1a1f2e]') : 'border-gray-200 bg-gray-50'
              }`}>
                <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Notifications
                </h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className={`text-xs font-medium ${
                    isDark ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'
                  }`}
                >
                  Mark all read
                </button>
              </div>

              {/* Notification List */}
              <div className="overflow-y-auto max-h-[520px]">
                {/* New Appointment */}
                <div className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                  isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-100 hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        New appointment booked
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Sarah Johnson - Haircut on Jan 15 at 2:00 PM
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        5 minutes ago
                      </p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-1.5"></div>
                  </div>
                </div>

                {/* Appointment Reminder */}
                <div className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                  isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-100 hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-4 h-4 text-sky-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Upcoming appointment reminder
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Michael Chen - Color Treatment in 30 minutes
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        15 minutes ago
                      </p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-sky-400 flex-shrink-0 mt-1.5"></div>
                  </div>
                </div>

                {/* Cancellation */}
                <div className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                  isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-100 hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <X className="w-4 h-4 text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Appointment cancelled
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Emily Davis cancelled their Jan 14 appointment
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        2 hours ago
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reschedule Request */}
                <div className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                  isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-100 hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Reschedule request
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Alex Thompson wants to reschedule from Jan 16 to Jan 18
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        Yesterday
                      </p>
                    </div>
                  </div>
                </div>

                {/* Payment Received */}
                <div className={`px-4 py-3 border-b cursor-pointer transition-colors ${
                  isDark ? 'border-white/5 hover:bg-white/5' : 'border-gray-100 hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-4 h-4 text-purple-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Payment received
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        $125.00 from Jessica Moore - Highlights
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        2 days ago
                      </p>
                    </div>
                  </div>
                </div>

                {/* Review Posted */}
                <div className={`px-4 py-3 cursor-pointer transition-colors ${
                  isDark ? 'hover:bg-white/5' : 'hover:bg-gray-50'
                }`}>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                      <Star className="w-4 h-4 text-yellow-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        New 5-star review
                      </p>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        "Amazing service! Highly recommend!" - Maria Garcia
                      </p>
                      <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                        3 days ago
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className={`px-4 py-3 border-t ${
                isDark ? 'border-white/10 bg-[#1a1f2e]' : 'border-gray-200 bg-gray-50'
              }`}>
                <button className={`w-full text-center text-xs font-medium ${
                  isDark ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'
                }`}>
                  View all notifications
                </button>
              </div>
            </div>
          </div>
          </>
        )}

        {activeView === 'appointments' ? (
          <>
        {/* Analytics Bar - Enhanced with Date Range */}
        <div className={`border-b px-6 py-3 flex-shrink-0 transition-all duration-300 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/10') : 'bg-white border-gray-200'}`}>
          <div className="max-w-7xl mx-auto">
            {/* Date Range Label */}
            <div className="text-center mb-2">
              <p className={`text-xs ${isDark ? 'text-[#9ba3af]' : 'text-gray-500'}`}>
                Analytics for{' '}
                {viewMode === 'appointments' ? (
                  <span className={`font-medium ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    {listFilterMode === 'day' && formatDateForDisplay(formatDateToLocalString(calendarViewDate))}
                    {listFilterMode === 'week' && `Week of ${formatDateForDisplay(formatDateToLocalString(calendarViewDate))}`}
                    {listFilterMode === 'month' && calendarViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                ) : viewMode === 'day' ? (
                  <span className={`font-medium ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    {formatDateForDisplay(formatDateToLocalString(calendarViewDate))}
                  </span>
                ) : viewMode === 'week' ? (
                  <span className={`font-medium ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    Week of {formatDateForDisplay(formatDateToLocalString(calendarViewDate))}
                  </span>
                ) : viewMode === 'month' ? (
                  <span className={`font-medium ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    {calendarViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </span>
                ) : (
                  <span className={`font-medium ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    {formatDateForDisplay(formatDateToLocalString(calendarViewDate))}
                  </span>
                )}
              </p>
            </div>

            {/* Stats Grid - Centered */}
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-[#9ba3af]' : 'text-gray-500'}`}>Total</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>{totalAppointments}</div>
              </div>

              <div className={`h-6 w-px ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-[#9ba3af]' : 'text-gray-500'}`}>Completed</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>{completedCount}</div>
              </div>

              <div className={`h-6 w-px ${isDark ? 'bg-white/10' : 'bg-gray-200'}`}></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-[#9ba3af]' : 'text-gray-500'}`}>Confirmed</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>{confirmedCount}</div>
              </div>

              <div className="h-6 w-px bg-gray-200"></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-[#9ba3af]' : 'text-gray-400'}`}>Revenue</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-[#e8eaed]' : 'text-gray-900'}`}>${totalRevenue}</div>
              </div>

              <div className="h-6 w-px bg-gray-200"></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-white/70' : 'text-gray-500'}`}>No Shows</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{noShowCount}</div>
              </div>

              <div className="h-6 w-px bg-gray-200"></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-white/70' : 'text-gray-500'}`}>Cancelled</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{cancelledCount}</div>
              </div>

              <div className="h-6 w-px bg-gray-200"></div>

              <div className="flex items-center gap-2">
                <div className={`text-xs ${isDark ? 'text-white/70' : 'text-gray-500'}`}>Occupancy</div>
                <div className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{occupancyPercentage}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Date Range Picker Bar - Below Analytics */}
        <div className={`border-b py-3 transition-all duration-300 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/10') : 'bg-white border-gray-200'} ${
          (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'pr-[420px]' : ''
        }`}>
          <div className="flex items-center gap-6 px-6">
            {/* Section 1: View Mode, Today, Filter, Reset - Left side */}
            <div className="flex items-center gap-3">
              {/* View Mode Dropdown */}
              <div className="relative" ref={viewDropdownRef}>
                <button
                  onClick={() => setShowViewDropdown(!showViewDropdown)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-sm min-w-[100px] cursor-pointer ${
                    isDark ? 'bg-[#232938] hover:bg-[#2d3545] text-[#e8eaed]' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <span className="capitalize font-medium">{viewMode}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {showViewDropdown && (
                  <div className={`absolute top-full mt-1.5 left-0 border rounded-lg shadow-xl py-1 z-[70] min-w-[140px] ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'}`}>
                    {['day', 'week', 'month'].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => {
                          setViewMode(mode as 'day' | 'week' | 'month' | 'appointments');
                          setShowViewDropdown(false);
                        }}
                        className={`w-full px-3 py-1.5 text-left text-sm transition-all capitalize ${
                          isDark 
                            ? `hover:bg-[#2d3545] ${viewMode === mode ? 'bg-[#2d3545] text-[#7dd3fc] font-medium' : 'text-[#e8eaed]'}`
                            : `hover:bg-gray-50 ${viewMode === mode ? 'bg-gray-50 text-sky-600 font-medium' : ''}`
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                    {/* Divider */}
                    <div className={`h-px my-1 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} />
                    {/* Appointments List Option */}
                    <button
                      onClick={() => {
                        setViewMode('appointments');
                        setShowViewDropdown(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left text-sm transition-all flex items-center gap-2 ${
                        isDark 
                          ? `hover:bg-[#2d3545] ${viewMode === 'appointments' ? 'bg-[#2d3545] text-[#7dd3fc] font-medium' : 'text-[#e8eaed]'}`
                          : `hover:bg-gray-50 ${viewMode === 'appointments' ? 'bg-gray-50 text-sky-600 font-medium' : ''}`
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      Appointments
                    </button>
                  </div>
                )}
              </div>

              {/* Filter Button */}
              <div className="relative" ref={filtersRef}>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-sm cursor-pointer ${
                    selectedStatusFilters.length > 0 
                      ? (isDark ? 'bg-[#7dd3fc] text-black' : 'bg-sky-400 text-white')
                      : (isDark ? 'bg-[#232938] hover:bg-[#2d3545] text-[#e8eaed]' : 'bg-gray-100 hover:bg-gray-200')
                  }`}
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span className="font-medium">Filter</span>
                  {selectedStatusFilters.length > 0 && (
                    <span className={`ml-0.5 px-1.5 py-0.5 text-xs rounded-full font-semibold ${
                      isDark ? 'bg-[#1a1f2e] text-[#7dd3fc]' : 'bg-white text-sky-500'
                    }`}>
                      {selectedStatusFilters.length}
                    </span>
                  )}
                </button>

                {showFilters && (
                  <div className={`absolute top-full mt-2 right-0 border rounded-lg shadow-xl p-4 z-[70] min-w-[240px] ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'}`}>
                    <div className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? 'text-[#9ba3af]' : 'text-gray-500'}`}>Status</div>
                    <div className="space-y-2">
                      {[
                        { value: 'confirmed' as AppointmentStatus, label: 'Confirmed' },
                        { value: 'completed' as AppointmentStatus, label: 'Completed' },
                        { value: 'cancelled' as AppointmentStatus, label: 'Cancelled' },
                        { value: 'no-show' as AppointmentStatus, label: 'No Show' },
                      ].map((filter) => (
                        <label key={filter.value} className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-all ${
                          isDark ? 'hover:bg-[#2d3545]' : 'hover:bg-gray-50'
                        }`}>
                          <input
                            type="checkbox"
                            checked={selectedStatusFilters.includes(filter.value)}
                            onChange={() => {
                              if (selectedStatusFilters.includes(filter.value)) {
                                setSelectedStatusFilters(selectedStatusFilters.filter(f => f !== filter.value));
                              } else {
                                setSelectedStatusFilters([...selectedStatusFilters, filter.value]);
                              }
                            }}
                            className={`rounded ${isDark ? 'border-[#9ba3af] text-[#7dd3fc] focus:ring-[#7dd3fc]' : 'border-gray-300 text-sky-500 focus:ring-sky-400'}`}
                          />
                          <span className={`text-sm font-medium ${isDark ? 'text-[#e8eaed]' : ''}`}>{filter.label}</span>
                        </label>
                      ))}
                    </div>
                    {selectedStatusFilters.length > 0 && (
                      <div className="mt-4 pt-3 border-t space-y-2" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgb(229, 231, 235)' }}>
                        <button
                          onClick={() => setSelectedStatusFilters([])}
                          className={`w-full px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                            isDark ? 'text-[#e8eaed] hover:bg-[#2d3545]' : 'text-gray-700 hover:bg-gray-100'
                          }`}
                        >
                          Clear Status Filters
                        </button>
                        <button
                          onClick={() => {
                            setSelectedStatusFilters([]);
                            setStartDate(null);
                            setEndDate(null);
                          }}
                          className={`w-full px-3 py-2 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                            isDark ? 'bg-[#7dd3fc]/10 text-[#7dd3fc] hover:bg-[#7dd3fc]/20' : 'bg-sky-50 text-sky-600 hover:bg-sky-100'
                          }`}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Clear All Filters
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Clear All Button - Always visible but subtle */}
              <div className="relative group">
                <button
                  onClick={() => {
                    setSelectedStatusFilters([]);
                    setStartDate(null);
                    setEndDate(null);
                  }}
                  disabled={selectedStatusFilters.length === 0 && !startDate && !endDate}
                  className={`p-2 rounded-lg transition-all ${
                    selectedStatusFilters.length > 0 || startDate || endDate
                      ? (isDark ? 'hover:bg-[#2d3545] text-[#e8eaed]' : 'hover:bg-gray-100 text-gray-700')
                      : (isDark ? 'text-[#2d3545] cursor-not-allowed' : 'text-gray-300 cursor-not-allowed')
                  }`}
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Clear all filters
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                </div>
              </div>
            </div>

            {/* Section 2: Date Navigation - Center */}
            <div className={`flex items-center gap-2 flex-1 justify-center relative transition-all duration-300 ${
              (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'scale-90' : ''
            }`}>
              <button
                onClick={() => {
                  if (viewMode === 'day') {
                    setCalendarViewDate(new Date(calendarViewDate.getTime() - 24 * 60 * 60 * 1000));
                  } else if (viewMode === 'week') {
                    setCalendarViewDate(new Date(calendarViewDate.getTime() - 7 * 24 * 60 * 60 * 1000));
                  } else if (viewMode === 'month') {
                    goToPreviousMonth();
                  } else if (viewMode === 'appointments') {
                    if (listFilterMode === 'day') {
                      setCalendarViewDate(new Date(calendarViewDate.getTime() - 24 * 60 * 60 * 1000));
                    } else if (listFilterMode === 'week') {
                      setCalendarViewDate(new Date(calendarViewDate.getTime() - 7 * 24 * 60 * 60 * 1000));
                    } else {
                      goToPreviousMonth();
                    }
                  }
                }}
                className={`p-1.5 rounded-lg transition-all ${
                  isDark ? 'hover:bg-[#2d3545] text-[#e8eaed]' : 'hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {/* Today Button */}
              <button
                onClick={() => {
                  setCalendarViewDate(new Date());
                  setViewMode('day'); // Return to day view
                  setStartDate(null); // Clear date range
                  setEndDate(null); // Clear date range
                  setRangeError(null); // Clear any range errors
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  isDark ? 'hover:bg-[#2d3545] text-[#e8eaed]' : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                Today
              </button>
              
              <button
                ref={rangePickerTriggerRef}
                onClick={() => setShowRangePicker(!showRangePicker)}
                className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg transition-all ${
                  (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'min-w-[140px]' : 'min-w-[200px]'
                } ${
                  isDark ? 'border-white/10 hover:border-white/20 text-[#e8eaed]' : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <div className="flex-1 text-center">
                  <div className="font-medium text-xs truncate">
                    {viewMode === 'month' 
                      ? calendarViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                      : viewMode === 'appointments' 
                        ? listFilterMode === 'month'
                          ? calendarViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                          : listFilterMode === 'week'
                            ? startDate ? `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}` : formatDate(calendarViewDate)
                            : formatDate(calendarViewDate)
                        : startDate && startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    {viewMode !== 'month' && viewMode !== 'appointments' && endDate && ` - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                    {viewMode !== 'month' && viewMode !== 'appointments' && !startDate && !endDate && formatDate(calendarViewDate)}
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => {
                  if (viewMode === 'day') {
                    setCalendarViewDate(new Date(calendarViewDate.getTime() + 24 * 60 * 60 * 1000));
                  } else if (viewMode === 'week') {
                    setCalendarViewDate(new Date(calendarViewDate.getTime() + 7 * 24 * 60 * 60 * 1000));
                  } else if (viewMode === 'month') {
                    goToNextMonth();
                  } else if (viewMode === 'appointments') {
                    if (listFilterMode === 'day') {
                      setCalendarViewDate(new Date(calendarViewDate.getTime() + 24 * 60 * 60 * 1000));
                    } else if (listFilterMode === 'week') {
                      setCalendarViewDate(new Date(calendarViewDate.getTime() + 7 * 24 * 60 * 60 * 1000));
                    } else {
                      goToNextMonth();
                    }
                  }
                }}
                className={`p-2 rounded-lg transition-all ${
                  isDark ? 'hover:bg-[#2d3545] text-[#e8eaed]' : 'hover:bg-gray-100'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </div>

            {/* Section 3: Search and Add Appointment - Right side */}
            <div className={`flex items-center gap-3 ${(showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'relative z-[60]' : ''}`}>
              {/* Search Bar */}
              {activeView === 'appointments' && (
                <div className="relative">
                  <Search className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isDark ? 'text-[#9ba3af]' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    placeholder={(showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? "Search..." : "Search appointments..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`pl-8 pr-3 py-1.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'w-32' : 'w-52'
                    } ${
                      isDark 
                        ? 'border-white/10 bg-[#232938] text-[#e8eaed] placeholder-[#9ba3af] focus:ring-[#7dd3fc] focus:border-transparent' 
                        : 'border-gray-300 bg-white focus:ring-sky-400 focus:border-transparent'
                    }`}
                  />
                </div>
              )}

              {/* Add Appointment Button */}
              {!showCreateAppointment && !showAddOpenBlock && !showAddClosedBlock && (
              <div className="relative group" ref={createDropdownRef}>
                <button 
                  onClick={() => {
                    setDropdownPosition(null); // Reset position for button click
                    setShowCreateDropdown(!showCreateDropdown);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all duration-200 text-sm font-medium h-[34px] ${
                    isDark ? 'bg-white hover:bg-gray-50 text-gray-900' : 'bg-gray-900 hover:bg-gray-800 text-white'
                  }`}
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <Plus className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <span>Create</span>
                </button>

                {showCreateDropdown && (
                  <>
                    {/* Backdrop */}
                    <div 
                      className="fixed inset-0 bg-black/40 z-40"
                      onClick={() => {
                        setShowCreateDropdown(false);
                        setDropdownPosition(null);
                      }}
                      style={{ bottom: 0, right: 0, left: 0, top: 0 }}
                    />
                    
                    {/* Dropdown Menu - Full screen on mobile, dropdown on desktop */}
                    <div 
                      className={`border shadow-xl overflow-hidden z-[70] ${ 
                        dropdownPosition ? 'fixed w-[280px] rounded-lg' : 'md:absolute md:top-full md:mt-2 md:right-0 md:w-[280px] md:rounded-lg fixed inset-x-0 bottom-0 rounded-t-3xl'
                      } ${
                        isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'
                      }`}
                      style={dropdownPosition ? (() => {
                        const dropdownWidth = 280;
                        const dropdownHeight = 300; // Approximate height
                        const padding = 5;
                        const timeRulerWidth = 80; // w-20 = 80px
                        
                        // Start by positioning to the right of the click
                        let leftPos = dropdownPosition.x + padding;
                        
                        // Check if dropdown would overflow right edge
                        if (leftPos + dropdownWidth > window.innerWidth - padding) {
                          // Position to the left of click instead
                          leftPos = dropdownPosition.x - dropdownWidth - padding;
                        }
                        
                        // Ensure it doesn't overlap with the time ruler on the left
                        // The time ruler is sticky at left: 0, so we need to avoid that area
                        const minLeftPos = timeRulerWidth + padding;
                        if (leftPos < minLeftPos) {
                          // Force it to the right of the time ruler
                          leftPos = minLeftPos;
                        }
                        
                        // Check if dropdown would overflow bottom edge
                        let topPos = dropdownPosition.y;
                        if (topPos + dropdownHeight > window.innerHeight - padding) {
                          topPos = window.innerHeight - dropdownHeight - padding;
                        }
                        
                        // Ensure it doesn't go off the top edge
                        if (topPos < padding) {
                          topPos = padding;
                        }
                        
                        return {
                          left: `${leftPos}px`,
                          top: `${topPos}px`
                        };
                      })() : {}}
                    >
                      {/* Mobile handle for bottom sheet */}
                      <div className="md:hidden flex justify-center pt-2 pb-1">
                        <div className={`w-10 h-1 rounded-full ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                      </div>

                      <div className={`px-4 py-4 border-b ${
                        isDark ? 'border-white/10' : 'border-gray-200'
                      }`}>
                        <div className={`text-xs font-medium tracking-wide uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Create New</div>
                      </div>
                      
                      <div className="p-3 pb-6">
                        <button
                          onClick={() => {
                            if (isPastDate(calendarViewDate)) {
                              toast.error('Cannot create appointments on past dates', {
                                description: 'Please select today or a future date.',
                                duration: 3000
                              });
                              setShowCreateDropdown(false);
                              setDropdownPosition(null);
                              return;
                            }
                            setShowCreateDropdown(false);
                            setDropdownPosition(null);
                            setShowCreateAppointment(true);
                            setSelectedAppointment(null);
                          }}
                          className={`group w-full px-4 py-4 text-left transition-all duration-200 rounded-md flex items-center gap-3 ${
                            isDark 
                              ? 'hover:bg-white/5' 
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <Calendar className={`w-[18px] h-[18px] flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Appointment</div>
                            <div className={`text-[11px] mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Book a client session</div>
                          </div>
                          <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-30 transition-opacity duration-200 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                        </button>
                        
                        <button
                          onClick={() => {
                            if (isPastDate(selectedDate)) {
                              toast.error('Cannot create blocks on past dates', {
                                description: 'Please select today or a future date.',
                                duration: 3000
                              });
                              setShowCreateDropdown(false);
                              setDropdownPosition(null);
                              return;
                            }
                            setShowCreateDropdown(false);
                            setDropdownPosition(null);
                            setOpenBlockModalDate(selectedDate); // Lock the date when opening modal
                            setShowAddOpenBlock(true);
                            setSelectedAppointment(null);
                          }}
                          className={`group w-full px-4 py-4 text-left transition-all duration-200 rounded-md flex items-center gap-3 ${
                            isDark 
                              ? 'hover:bg-white/5' 
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <Unlock className={`w-[18px] h-[18px] flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Open Blocks</div>
                            <div className={`text-[11px] mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Set available times</div>
                          </div>
                          <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-30 transition-opacity duration-200 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                        </button>
                        
                        <button
                          onClick={() => {
                            if (isPastDate(selectedDate)) {
                              toast.error('Cannot create blocks on past dates', {
                                description: 'Please select today or a future date.',
                                duration: 3000
                              });
                              setShowCreateDropdown(false);
                              setDropdownPosition(null);
                              return;
                            }
                            setShowCreateDropdown(false);
                            setDropdownPosition(null);
                            setShowAddClosedBlock(true);
                            setSelectedAppointment(null);
                          }}
                          className={`group w-full px-4 py-4 text-left transition-all duration-200 rounded-md flex items-center gap-3 ${
                            isDark 
                              ? 'hover:bg-white/5' 
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <Lock className={`w-[18px] h-[18px] flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                          <div className="flex-1 min-w-0">
                            <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Closed Blocks</div>
                            <div className={`text-[11px] mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Block unavailable time</div>
                          </div>
                          <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-30 transition-opacity duration-200 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
              )}
            </div>
          </div>
        </div>

        {/* Calendar View with Details Panel */}
        <div className={`flex-1 overflow-hidden relative flex transition-all duration-300 ${
          (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) ? 'pr-[420px]' : ''
        }`}>
          {/* Floating Zoom Controls - Google Earth Style */}
          {activeView === 'appointments' && viewMode === 'day' && !showSettings && (
            <div 
              className={`absolute bottom-6 z-[60] flex flex-col items-center backdrop-blur-md border rounded-xl shadow-lg transition-all duration-300 ${
                isDarkMode ? 'bg-[#232938]/90 border-white/10' : 'bg-white/40 border-white/60'
              }`}
              style={{ 
                right: (showCreateAppointment || showAddOpenBlock || showAddClosedBlock) 
                  ? 'calc(420px + 1.5rem)' 
                  : '1.5rem' 
              }}
            >
              {/* Zoom In */}
              <button
                onClick={() => setPixelsPerMinute(Math.min(8, pixelsPerMinute + 0.5))}
                disabled={pixelsPerMinute >= 8}
                className={`p-2.5 transition-all flex items-center justify-center border-b rounded-t-xl ${
                  isDarkMode 
                    ? 'hover:bg-[#2d3545]/50 border-white/10' 
                    : 'hover:bg-white/50 border-white/40'
                } ${
                  pixelsPerMinute >= 8 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
                }`}
                title="Zoom in"
              >
                <ZoomIn className={`w-4 h-4 ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-700'}`} />
              </button>
              
              {/* Zoom Level Indicator */}
              <button
                onClick={() => setPixelsPerMinute(3)}
                className={`px-3 py-2 transition-all cursor-pointer flex items-center justify-center border-b ${
                  isDarkMode ? 'hover:bg-[#2d3545]/30 border-white/10' : 'hover:bg-white/30 border-white/40'
                }`}
                title="Reset to default zoom (3x)"
              >
                <span className={`text-xs font-semibold min-w-[28px] text-center ${
                  isDarkMode ? 'text-[#e8eaed]' : 'text-gray-700'
                }`}>
                  {pixelsPerMinute}x
                </span>
              </button>
              
              {/* Zoom Out */}
              <button
                onClick={() => setPixelsPerMinute(Math.max(1, pixelsPerMinute - 0.5))}
                disabled={pixelsPerMinute <= 1}
                className={`p-2.5 transition-all flex items-center justify-center rounded-b-xl ${
                  isDarkMode ? 'hover:bg-[#2d3545]/50' : 'hover:bg-white/50'
                } ${
                  pixelsPerMinute <= 1 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'
                }`}
                title="Zoom out"
              >
                <ZoomOut className={`w-4 h-4 ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-700'}`} />
              </button>
            </div>
          )}
          
          <div 
            ref={calendarContainerRef} 
            className={`flex-1 overflow-auto transition-colors duration-300 ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#232938]') : 'bg-white'}`}
          >
            {viewMode === 'day' && (
              <div className="flex" style={{ minHeight: '100vh' }}>
                {/* Time Column */}
                <div 
                  ref={timeColumnRef}
                  className={`w-20 flex-shrink-0 border-r sticky left-0 z-30 relative pt-4 transition-colors duration-300 h-full ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/10') : 'bg-gray-50 border-gray-200'}`}
                  onMouseMove={(e) => {
                    if (timeColumnRef.current) {
                      const rect = timeColumnRef.current.getBoundingClientRect();
                      setTimeColumnMouseY(e.clientY - rect.top);
                    }
                  }}
                  onMouseEnter={() => setTimeColumnHovered(true)}
                  onMouseLeave={() => {
                    setTimeColumnHovered(false);
                    setTimeColumnMouseY(null);
                  }}
                >
                  {timeSlots.map((time, idx) => {
                    // Calculate if this hour slot needs extra height due to time ruler scaling
                    let slotHeight = pixelsPerMinute * 60;
                    
                    if (hoveredAppointmentId) {
                      const hoveredApt = filteredAppointments.find(apt => apt.id === hoveredAppointmentId);
                      if (hoveredApt && isSameDay(hoveredApt.date, calendarViewDate)) {
                        const pixelsPerHour = pixelsPerMinute * 60;
                        const slotStartPos = idx * pixelsPerHour;
                        const slotEndPos = (idx + 1) * pixelsPerHour;
                        
                        const hoveredStartPos = timeToPosition(hoveredApt.startTime);
                        const hoveredEndPos = timeToPosition(hoveredApt.endTime);
                        const hoveredAptHeight = hoveredEndPos - hoveredStartPos;
                        const targetExpandedHeight = 140;
                        const expansionAmount = Math.max(0, targetExpandedHeight - hoveredAptHeight);
                        
                        // Add expansion to the slot that contains the appointment's end time
                        // This makes the time ruler grow by the same amount as the appointment
                        if (slotStartPos <= hoveredEndPos && slotEndPos > hoveredEndPos) {
                          slotHeight = pixelsPerHour + expansionAmount;
                        }
                      }
                    }
                    
                    return (
                    <div
                      key={time}
                      className={`border-b relative cursor-pointer transition-all ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}
                      style={{ height: `${slotHeight}px` }}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickY = e.clientY - rect.top;
                        const minutes = Math.floor((clickY / (pixelsPerMinute * 60)) * 60);
                        const roundedMinutes = Math.round(minutes / 10) * 10; // Round to nearest 10 minutes
                        
                        // Parse the hour from the time string
                        const [hourStr, period] = time.split(' ');
                        let hour = parseInt(hourStr.split(':')[0]);
                        if (period === 'PM' && hour !== 12) hour += 12;
                        if (period === 'AM' && hour === 12) hour = 0;
                        
                        // Format the new time
                        const displayHour = roundedMinutes === 60 ? (hour + 1 > 12 ? hour + 1 - 12 : hour + 1) : (hour > 12 ? hour - 12 : hour === 0 ? 12 : hour);
                        const displayMinutes = roundedMinutes === 60 ? 0 : roundedMinutes;
                        const displayPeriod = (hour + (roundedMinutes === 60 ? 1 : 0)) >= 12 ? 'PM' : 'AM';
                        
                        const timeSlot = `${displayHour}:${displayMinutes.toString().padStart(2, '0')} ${displayPeriod}`;
                        
                        // Store the clicked time slot and show the dropdown menu at click position
                        if (isPastDate(selectedDate)) {
                          toast.error('Cannot create appointments on past dates', {
                            description: 'Please select today or a future date.',
                            duration: 3000
                          });
                          return;
                        }
                        setInitialStartTime(timeSlot);
                        setDropdownPosition({ x: e.clientX, y: e.clientY });
                        setShowCreateDropdown(true);
                      }}
                    >
                      <div className="hidden flex items-start justify-end pr-3 pt-2">
                        <span className="text-xs text-gray-600 font-medium">{time}</span>
                      </div>
                      {/* 10-minute interval markers - use timeToPositionScaled for proper alignment */}
                      {(() => {
                        // Helper to format time label for markers
                        const formatMarkerTime = (minutesIntoHour: number) => {
                          const [hourStr, period] = time.split(' ');
                          let hour = parseInt(hourStr.split(':')[0]);
                          if (period === 'PM' && hour !== 12) hour += 12;
                          if (period === 'AM' && hour === 12) hour = 0;
                          
                          const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
                          return `${displayHour}:${minutesIntoHour.toString().padStart(2, '0')}`;
                        };
                        
                        // Helper to create time string for positioning
                        const createTimeString = (minutesIntoHour: number) => {
                          const [hourStr, period] = time.split(' ');
                          let hour = parseInt(hourStr.split(':')[0]);
                          if (period === 'PM' && hour !== 12) hour += 12;
                          if (period === 'AM' && hour === 12) hour = 0;
                          
                          const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
                          const displayPeriod = hour >= 12 ? 'PM' : 'AM';
                          return `${displayHour}:${minutesIntoHour.toString().padStart(2, '0')} ${displayPeriod}`;
                        };
                        
                        // Calculate positions using timeToPositionScaled for each marker
                        const pixelsPerHour = pixelsPerMinute * 60;
                        
                        // Calculate cumulative top position accounting for all previous expanded slots
                        let cumulativeTop = 0;
                        for (let i = 0; i < idx; i++) {
                          // Check if slot i was expanded
                          let prevSlotHeight = pixelsPerHour;
                          if (hoveredAppointmentId) {
                            const hoveredApt = filteredAppointments.find(apt => apt.id === hoveredAppointmentId);
                            if (hoveredApt && isSameDay(hoveredApt.date, calendarViewDate)) {
                              const prevSlotStartPos = i * pixelsPerHour;
                              const prevSlotEndPos = (i + 1) * pixelsPerHour;
                              const hoveredEndPos = timeToPosition(hoveredApt.endTime);
                              
                              const hoveredAptHeight = timeToPosition(hoveredApt.endTime) - timeToPosition(hoveredApt.startTime);
                              const targetExpandedHeight = 140;
                              const expansionAmount = Math.max(0, targetExpandedHeight - hoveredAptHeight);
                              
                              if (prevSlotStartPos <= hoveredEndPos && prevSlotEndPos > hoveredEndPos) {
                                prevSlotHeight = pixelsPerHour + expansionAmount;
                              }
                            }
                          }
                          cumulativeTop += prevSlotHeight;
                        }
                        
                        const getMarkerTop = (minutesIntoHour: number) => {
                          const timeStr = createTimeString(minutesIntoHour);
                          const absolutePos = timeToPositionScaled(timeStr);
                          return absolutePos - cumulativeTop; // Convert to relative position within this hour slot
                        };
                        
                        return (
                          <>
                            {/* 0 minute marker (whole hour) - highlighted */}
                            <div className="absolute right-0 flex items-center justify-end gap-1 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(0)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[10px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>{formatMarkerTime(0)}</span>
                              <div className={`w-6 h-px ${isDarkMode ? 'bg-[#2d3545]' : 'bg-gray-500'}`}></div>
                            </div>
                            
                            {/* 10 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(10)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(10)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 20 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(20)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(20)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 30 minute marker - highlighted */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(30)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[9px] font-semibold ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{formatMarkerTime(30)}</span>
                              <div className={`w-4 h-px ${isDarkMode ? 'bg-white/10' : 'bg-gray-400'}`}></div>
                            </div>
                            
                            {/* 40 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(40)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(40)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 50 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1 transition-all duration-200" style={{ top: `${getMarkerTop(50)}px`, transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(50)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                    );
                  })}
                  
                  {/* Floating plus sign with time that follows mouse */}
                  {timeColumnHovered && timeColumnMouseY !== null && (() => {
                    // Calculate the time being hovered over
                    const pixelsPerHour = pixelsPerMinute * 60;
                    const slotIndex = Math.floor(timeColumnMouseY / pixelsPerHour);
                    const minutesIntoSlot = ((timeColumnMouseY % pixelsPerHour) / pixelsPerHour) * 60;
                    const roundedMinutes = Math.round(minutesIntoSlot / 10) * 10; // Round to nearest 10 minutes
                    
                    // Start time is 12 PM (hour = 12)
                    let hour = 12 + slotIndex;
                    let minutes = roundedMinutes;
                    
                    if (minutes === 60) {
                      hour += 1;
                      minutes = 0;
                    }
                    
                    // Format for display
                    const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
                    const displayPeriod = hour >= 12 ? 'PM' : 'AM';
                    const timeString = `${displayHour}:${minutes.toString().padStart(2, '0')} ${displayPeriod}`;
                    
                    return (
                      <div 
                        className="absolute -right-24 pointer-events-none z-[60]"
                        style={{ top: `${timeColumnMouseY - 20}px` }}
                      >
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-xl ${
                          isDarkMode ? 'bg-[#232938] border border-white/10' : 'bg-gray-900'
                        }`}>
                          <Plus className={`w-4 h-4 ${isDarkMode ? 'text-[#7dd3fc]' : 'text-white'}`} />
                          <span className={`text-sm font-medium whitespace-nowrap ${isDarkMode ? 'text-[#e8eaed]' : 'text-white'}`}>{timeString}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Appointments Area */}
                <div 
                  className={`flex-1 relative transition-colors duration-300 ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#232938]') : 'bg-white'}`}
                >
                  {/* Header spacer - matches time column padding */}
                  <div className="h-4"></div>
                  
                  {/* Scrollable appointments container */}
                  <div 
                    ref={appointmentAreaRef}
                    className="relative"
                    onMouseMove={(e) => {
                      if (appointmentAreaRef.current) {
                        const rect = appointmentAreaRef.current.getBoundingClientRect();
                        setAppointmentAreaMouseY(e.clientY - rect.top);
                      }
                    }}
                    onMouseEnter={() => setAppointmentAreaHovered(true)}
                    onMouseLeave={() => {
                      setAppointmentAreaHovered(false);
                      setAppointmentAreaMouseY(null);
                    }}
                  >
                  {timeSlots.map((time, index) => {
                    // Calculate if this time slot contains a hovered appointment
                    const pixelsPerHour = pixelsPerMinute * 60;
                    let slotExpansion = 0;
                    if (hoveredAppointmentId) {
                      const hoveredApt = filteredAppointments.find(apt => apt.id === hoveredAppointmentId);
                      if (hoveredApt && isSameDay(hoveredApt.date, calendarViewDate)) {
                        const timeToMinutes = (timeStr: string) => {
                          const [time, period] = timeStr.split(' ');
                          const [hours, minutes] = time.split(':').map(Number);
                          let hour = hours;
                          if (period === 'PM' && hour !== 12) hour += 12;
                          if (period === 'AM' && hour === 12) hour = 0;
                          return hour * 60 + (minutes || 0);
                        };
                        
                        const aptStartMinutes = timeToMinutes(hoveredApt.startTime);
                        const aptEndMinutes = timeToMinutes(hoveredApt.endTime);
                        const aptStartPosition = timeToPosition(hoveredApt.startTime);
                        const aptEndPosition = timeToPosition(hoveredApt.endTime);
                        const aptHeight = calculateAppointmentHeight(hoveredApt.startTime, hoveredApt.endTime);
                        
                        const slotTop = index * pixelsPerHour;
                        const slotBottom = (index + 1) * pixelsPerHour;
                        
                        // Only expand if appointment is 30 minutes or less
                        const aptDuration = aptEndMinutes - aptStartMinutes;
                        const shouldExpand = aptDuration <= 30;
                        
                        // Check if this appointment overlaps with this time slot at all
                        const appointmentStartsInSlot = aptStartPosition >= slotTop && aptStartPosition < slotBottom;
                        const appointmentEndsInSlot = aptEndPosition > slotTop && aptEndPosition <= slotBottom;
                        const appointmentSpansSlot = aptStartPosition < slotTop && aptEndPosition > slotBottom;
                        
                        if (shouldExpand && (appointmentStartsInSlot || appointmentEndsInSlot || appointmentSpansSlot)) {
                          // Calculate expansion - this should match the time ruler expansion exactly
                          const targetHeight = 140; // Increased from 100 to 140
                          const totalExpansion = targetHeight - aptHeight;
                          
                          // The slot expansion is simply the total expansion amount
                          slotExpansion = totalExpansion;
                          
                          // Only add prompt space if this is the slot where the appointment ends
                          if (appointmentEndsInSlot || (appointmentStartsInSlot && aptEndPosition <= slotBottom)) {
                            const dayAppointments = filteredAppointments
                              .filter(apt => isSameDay(apt.date, calendarViewDate))
                              .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
                            
                            const aptIndex = dayAppointments.findIndex(a => a.id === hoveredAppointmentId);
                            const nextApt = aptIndex >= 0 && aptIndex < dayAppointments.length - 1 
                              ? dayAppointments[aptIndex + 1] 
                              : null;
                            
                            // If there's a gap and we should show the prompt, add extra space
                            if (nextApt) {
                              const nextStartMinutes = timeToMinutes(nextApt.startTime);
                              const gapMinutes = nextStartMinutes - aptEndMinutes;
                              if (gapMinutes >= 10) {
                                slotExpansion += 64; // Add space for the prompt (60px + 4px gap)
                              }
                            } else {
                              slotExpansion += 64; // Always add for last appointment
                            }
                          }
                        }
                      }
                    }
                    
                    return (
                    <div
                      key={time}
                      className={`border-b transition-all group relative ${isDark ? (isAbsolute ? 'border-white/10 hover:bg-white/5' : 'border-white/10 hover:bg-[#2d3545]/30') : 'border-gray-100 hover:bg-gray-50'}`}
                      style={{ height: `${pixelsPerHour + slotExpansion}px` }}
                      onClick={(e) => {
                        // Only open modal if clicking on empty space (not an appointment)
                        if ((e.target as HTMLElement).closest('.appointment-card')) return;
                        
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickY = e.clientY - rect.top;
                        const pixelsPerHour = pixelsPerMinute * 60;
                        const minutes = Math.floor((clickY / pixelsPerHour) * 60);
                        const roundedMinutes = Math.round(minutes / 10) * 10; // Round to nearest 10 minutes
                        
                        // Parse the hour from the time string
                        const [hourStr, period] = time.split(' ');
                        let hour = parseInt(hourStr.split(':')[0]);
                        if (period === 'PM' && hour !== 12) hour += 12;
                        if (period === 'AM' && hour === 12) hour = 0;
                        
                        // Format the new time
                        const displayHour = roundedMinutes === 60 ? (hour + 1 > 12 ? hour + 1 - 12 : hour + 1) : (hour > 12 ? hour - 12 : hour === 0 ? 12 : hour);
                        const displayMinutes = roundedMinutes === 60 ? 0 : roundedMinutes;
                        const displayPeriod = (hour + (roundedMinutes === 60 ? 1 : 0)) >= 12 ? 'PM' : 'AM';
                        
                        const timeSlot = `${displayHour}:${displayMinutes.toString().padStart(2, '0')} ${displayPeriod}`;
                        
                        // Store the clicked time slot and show the dropdown menu at click position
                        if (isPastDate(selectedDate)) {
                          toast.error('Cannot create appointments on past dates', {
                            description: 'Please select today or a future date.',
                            duration: 3000
                          });
                          return;
                        }
                        setInitialStartTime(timeSlot);
                        setDropdownPosition({ x: e.clientX, y: e.clientY });
                        setShowCreateDropdown(true);
                      }}
                    >
                      {/* 10-minute interval markers across the calendar - scale proportionally with expansion */}
                      {(() => {
                        const pixelsPerHour = pixelsPerMinute * 60;
                        const totalHeight = pixelsPerHour + slotExpansion;
                        const scale = totalHeight / pixelsPerHour;
                        // These need to match the time column markers: 10, 20, 30, 40, 50 minutes
                        const pixelsPer10Min = (pixelsPerHour / 60) * 10;
                        return (
                          <>
                            <div className={`absolute left-0 right-0 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`} style={{ top: `${pixelsPer10Min * scale}px` }}></div>
                            <div className={`absolute left-0 right-0 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`} style={{ top: `${pixelsPer10Min * 2 * scale}px` }}></div>
                            <div className={`absolute left-0 right-0 h-px ${isDarkMode ? 'bg-white/10' : 'bg-gray-100'}`} style={{ top: `${pixelsPer10Min * 3 * scale}px` }}></div>
                            <div className={`absolute left-0 right-0 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`} style={{ top: `${pixelsPer10Min * 4 * scale}px` }}></div>
                            <div className={`absolute left-0 right-0 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`} style={{ top: `${pixelsPer10Min * 5 * scale}px` }}></div>
                          </>
                        );
                      })()}
                    </div>
                    );
                  })}

                  {/* Business Hours Availability Overlay */}
                  {(() => {
                    const businessHours = getBusinessHoursForDate(selectedDate);
                    
                    // If closed all day, show a full-day overlay (no text, just grayed out)
                    if (!businessHours) {
                      return (
                        <div className="absolute inset-0 pointer-events-none z-[5]" style={{
                          background: isDarkMode 
                            ? 'repeating-linear-gradient(45deg, rgba(30, 41, 59, 0.4) 0px, rgba(30, 41, 59, 0.4) 10px, rgba(15, 23, 42, 0.4) 10px, rgba(15, 23, 42, 0.4) 20px)'
                            : 'repeating-linear-gradient(45deg, rgba(148, 163, 184, 0.15) 0px, rgba(148, 163, 184, 0.15) 10px, rgba(203, 213, 225, 0.15) 10px, rgba(203, 213, 225, 0.15) 20px)',
                        }} />
                      );
                    }
                    
                    // Otherwise, show before/after hours grayed out
                    const beforeHoursHeight = businessHours.startMinutes * pixelsPerMinute;
                    const afterHoursTop = businessHours.endMinutes * pixelsPerMinute;
                    
                    return (
                      <>
                        {/* Before business hours */}
                        {beforeHoursHeight > 0 && (
                          <div 
                            className="absolute left-0 right-0 pointer-events-none z-[5]"
                            style={{ 
                              top: 0, 
                              height: `${beforeHoursHeight}px`,
                              background: isDarkMode 
                                ? 'repeating-linear-gradient(45deg, rgba(30, 41, 59, 0.4) 0px, rgba(30, 41, 59, 0.4) 10px, rgba(15, 23, 42, 0.4) 10px, rgba(15, 23, 42, 0.4) 20px)'
                                : 'repeating-linear-gradient(45deg, rgba(148, 163, 184, 0.15) 0px, rgba(148, 163, 184, 0.15) 10px, rgba(203, 213, 225, 0.15) 10px, rgba(203, 213, 225, 0.15) 20px)',
                            }}
                          />
                        )}
                        
                        {/* After business hours */}
                        <div 
                          className="absolute left-0 right-0 pointer-events-none z-[5]"
                          style={{ 
                            top: `${afterHoursTop}px`, 
                            bottom: 0,
                            background: isDarkMode 
                              ? 'repeating-linear-gradient(45deg, rgba(30, 41, 59, 0.4) 0px, rgba(30, 41, 59, 0.4) 10px, rgba(15, 23, 42, 0.4) 10px, rgba(15, 23, 42, 0.4) 20px)'
                              : 'repeating-linear-gradient(45deg, rgba(148, 163, 184, 0.15) 0px, rgba(148, 163, 184, 0.15) 10px, rgba(203, 213, 225, 0.15) 10px, rgba(203, 213, 225, 0.15) 20px)',
                          }}
                        />
                      </>
                    );
                  })()}

                  {/* Closed Blocks - WITH PARTIAL SHRINKING FROM OPEN BLOCKS
                      
                      OVERRIDE RULES:
                      1. Open blocks can OVERRIDE (shrink) closed blocks → partial override allowed
                      2. Closed blocks can OVERRIDE (shrink) open blocks → partial override allowed
                      3. Closed blocks can COMPLETELY REMOVE appointments → NO partial override
                      4. Appointments cannot be partially overridden
                      5. When partially overridden, blocks split into remaining time segments
                      6. When completely overridden, blocks disappear entirely
                  */}
                  {(() => {
                    // Helper to normalize any date to YYYY-MM-DD string (local timezone)
                    const toLocalDateString = (date: Date | string): string => {
                      const d = date instanceof Date ? date : new Date(date);
                      const year = d.getFullYear();
                      const month = String(d.getMonth() + 1).padStart(2, '0');
                      const day = String(d.getDate()).padStart(2, '0');
                      return `${year}-${month}-${day}`;
                    };

                    // Helper function to convert time to minutes
                    const timeToMinutes = (timeStr: string) => {
                      const [time, period] = timeStr.split(' ');
                      const [hours, minutes] = time.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + minutes;
                    };

                    // Helper to convert minutes back to time string
                    const minutesToTime = (minutes: number): string => {
                      const hours = Math.floor(minutes / 60);
                      const mins = minutes % 60;
                      const period = hours >= 12 ? 'PM' : 'AM';
                      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                      return `${hour12}:${mins.toString().padStart(2, '0')} ${period}`;
                    };

                    // PRIMARY DATE GUARD: Get the selected date as YYYY-MM-DD string
                    const selectedDateString = toLocalDateString(calendarViewDate);
                    
                    // Get all appointments for this date
                    const dayAppointments = filteredAppointments.filter(apt => {
                      if (!apt || !apt.date) return false;
                      const aptDateString = toLocalDateString(apt.date);
                      return aptDateString === selectedDateString;
                    });

                    // Use centralized function to get ACTIVE blocks (after override filtering)
                    const activeBlocks = getActiveBlocksForDate(calendarViewDate, 'both') as { open: any[], closed: any[] };
                    const dayClosedBlocks = activeBlocks.closed;
                    const dayOpenBlocks = activeBlocks.open;
                    
                    // Render closed blocks (already filtered to show only active ones)
                    return dayClosedBlocks.map((block) => {
                      const baseTop = timeToPosition(block.startTime);
                      const height = calculateAppointmentHeight(block.startTime, block.endTime);
                      const scaling = calculateAccordionScaling(block.startTime, block.endTime);
                      
                      return (
                        <div
                          key={block.id}
                          onClick={(e) => e.stopPropagation()}
                          className={`absolute ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} shadow-md hover:shadow-xl transition-all duration-300 ease-out cursor-pointer overflow-hidden border-l-4 border-l-red-500 group`}
                          style={{
                            top: `${scaling.top}px`,
                            height: `${height}px`,
                            left: '0',
                            width: '100%',
                            zIndex: 30,
                            background: isDarkMode
                              ? 'rgba(239, 68, 68, 0.6)'
                              : '#fca5a5',
                          }}
                        >
                          <div className="h-full flex flex-col justify-center px-3 py-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 flex-1">
                                <div className="flex-1">
                                  <div className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {block.reason === 'lunch' ? 'Lunch Break - Unavailable' :
                                     block.reason === 'personal' ? 'Personal Time - Unavailable' :
                                     block.reason === 'meeting' ? 'Meeting - Unavailable' :
                                     block.reason === 'vacation' ? 'Vacation - Unavailable' :
                                     'Blocked Time - Unavailable'}
                                  </div>
                                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-white/90' : 'text-gray-700'}`}>{block.startTime} - {block.endTime}</div>
                                  {block.notes && (
                                    <div className={`text-xs italic mt-0.5 ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{block.notes}</div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 justify-end">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (confirm('Delete this closed block?')) {
                                      // Delete only this specific block (including split segments)
                                      // Do NOT delete all segments - keep splits permanent
                                      setClosedBlocks(prev => prev.filter(b => b.id !== block.id));
                                    }
                                  }}
                                  className="p-1 opacity-0 group-hover:opacity-100 bg-red-100 hover:bg-red-200 rounded transition-all"
                                >
                                  <X className="w-3 h-3 text-red-700" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    });
                  })()}

                  {/* Open Blocks - Render active open blocks (after override filtering) */}
                  {(() => {
                    // Helper to normalize any date to YYYY-MM-DD string (local timezone)
                    const toLocalDateString = (date: Date | string): string => {
                      const d = date instanceof Date ? date : new Date(date);
                      const year = d.getFullYear();
                      const month = String(d.getMonth() + 1).padStart(2, '0');
                      const day = String(d.getDate()).padStart(2, '0');
                      return `${year}-${month}-${day}`;
                    };

                    // Helper function to convert time to minutes
                    const timeToMinutes = (timeStr: string) => {
                      const [time, period] = timeStr.split(' ');
                      const [hours, minutes] = time.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + minutes;
                    };

                    // Use centralized function to get ACTIVE open blocks (after override filtering)
                    const activeBlocks = getActiveBlocksForDate(calendarViewDate, 'open') as any[];
                    const dayOpenBlocks = activeBlocks;

                    return dayOpenBlocks.map((block) => {
                      const baseTop = timeToPosition(block.startTime);
                      const height = calculateAppointmentHeight(block.startTime, block.endTime);
                      const scaling = calculateAccordionScaling(block.startTime, block.endTime);
                      
                      // Check if this block overlaps with lunch break (open blocks CAN override lunch)
                      const lunchStart = '12:00 PM';
                      const lunchEnd = '12:30 PM';
                      const lunchStartMinutes = timeToMinutes(lunchStart);
                      const lunchEndMinutes = timeToMinutes(lunchEnd);
                      const blockStart = timeToMinutes(block.startTime);
                      const blockEnd = timeToMinutes(block.endTime);
                      const overridesLunch = blockStart < lunchEndMinutes && blockEnd > lunchStartMinutes;
                      
                      return (
                        <div
                          key={block.id}
                          onClick={(e) => e.stopPropagation()}
                          className={`absolute ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} shadow-md hover:shadow-xl transition-all duration-300 ease-out cursor-pointer overflow-hidden border-l-4 border-l-green-500 group`}
                          style={{
                            top: `${scaling.top}px`,
                            height: `${height}px`,
                            left: '0',
                            width: '100%',
                            zIndex: 25,
                            background: isDarkMode
                              ? 'rgba(34, 197, 94, 0.6)'
                              : '#86efac',
                          }}
                        >
                          <div className="h-full flex flex-col justify-center px-3 py-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 flex-1">
                                <div className="flex-1">
                                  <div className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {overridesLunch ? 'BREAK - OPEN - Available' : 'Open Block - Available'}
                                  </div>
                                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-white/90' : 'text-gray-700'}`}>{block.startTime} - {block.endTime}</div>
                                  {block.label && (
                                    <div className={`text-xs italic mt-0.5 ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{block.label}</div>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (confirm('Delete this open block?')) {
                                      // Delete only this specific block (including split segments)
                                      // Do NOT delete all segments - keep splits permanent
                                      setOpenBlocks(prev => prev.filter(b => b.id !== block.id));
                                    }
                                  }}
                                  className="p-1 opacity-0 group-hover:opacity-100 bg-red-100 hover:bg-red-200 rounded transition-all"
                                >
                                  <X className="w-3 h-3 text-red-700" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    });
                  })()}

                  {/* Lunch Break Block (12:00 PM - 12:30 PM) - PRE-FILTERED WITH STRICT DATE GUARD */}
                  {(() => {
                    const lunchStart = '12:00 PM';
                    const lunchEnd = '12:30 PM';
                    
                    // Helper to normalize any date to YYYY-MM-DD string (local timezone)
                    const toLocalDateString = (date: Date | string): string => {
                      const d = date instanceof Date ? date : new Date(date);
                      const year = d.getFullYear();
                      const month = String(d.getMonth() + 1).padStart(2, '0');
                      const day = String(d.getDate()).padStart(2, '0');
                      return `${year}-${month}-${day}`;
                    };

                    // Helper function to convert time to minutes
                    const timeToMinutes = (timeStr: string) => {
                      const [time, period] = timeStr.split(' ');
                      const [hours, minutes] = time.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + minutes;
                    };
                    
                    const lunchStartMinutes = timeToMinutes(lunchStart);
                    const lunchEndMinutes = timeToMinutes(lunchEnd);
                    
                    // PRIMARY DATE GUARD: Get the selected date as YYYY-MM-DD string
                    const selectedDateString = toLocalDateString(calendarViewDate);
                    
                    // PRE-FILTER: Check if lunch overlaps with ANY appointment, closed block, or open block on SAME date
                    
                    // Check appointments on this EXACT date
                    const hasAppointmentOverlap = filteredAppointments.some(apt => {
                      if (!apt || !apt.date) return false;
                      const aptDateString = toLocalDateString(apt.date);
                      // PRIMARY DATE GUARD: Only check appointments from the selected date
                      if (aptDateString !== selectedDateString) return false;
                      
                      const aptStart = timeToMinutes(apt.startTime);
                      const aptEnd = timeToMinutes(apt.endTime);
                      // Any overlap formula: start1 < end2 && end1 > start2
                      return aptStart < lunchEndMinutes && aptEnd > lunchStartMinutes;
                    });
                    
                    // Check closed blocks on this EXACT date
                    const hasClosedBlockOverlap = closedBlocks.some(closedBlock => {
                      if (!closedBlock || !closedBlock.date) return false;
                      const blockDateString = toLocalDateString(closedBlock.date);
                      // PRIMARY DATE GUARD: Only check blocks from the selected date
                      if (blockDateString !== selectedDateString) return false;
                      
                      const blockStart = timeToMinutes(closedBlock.startTime);
                      const blockEnd = timeToMinutes(closedBlock.endTime);
                      // Any overlap formula: start1 < end2 && end1 > start2
                      return blockStart < lunchEndMinutes && blockEnd > lunchStartMinutes;
                    });
                    
                    // Check open blocks on this EXACT date
                    const hasOpenBlockOverlap = openBlocks.some(openBlock => {
                      if (!openBlock || !openBlock.date) return false;
                      const blockDateString = toLocalDateString(openBlock.date);
                      // PRIMARY DATE GUARD: Only check blocks from the selected date
                      if (blockDateString !== selectedDateString) return false;
                      
                      const blockStart = timeToMinutes(openBlock.startTime);
                      const blockEnd = timeToMinutes(openBlock.endTime);
                      // Any overlap formula: start1 < end2 && end1 > start2
                      return blockStart < lunchEndMinutes && blockEnd > lunchStartMinutes;
                    });
                    
                    // Don't render if ANY overlap exists on the same date
                    if (hasAppointmentOverlap || hasClosedBlockOverlap || hasOpenBlockOverlap) return null;
                    
                    const baseTop = timeToPosition(lunchStart);
                    const height = calculateAppointmentHeight(lunchStart, lunchEnd);
                    const scaling = calculateAccordionScaling(lunchStart, lunchEnd);
                    
                    return (
                      <div
                        className={`absolute ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} shadow-sm transition-all duration-300 ease-out overflow-hidden z-20`}
                        style={{
                          top: `${scaling.top}px`,
                          height: `${height}px`,
                          left: '0',
                          width: '100%',
                          background: isDarkMode
                            ? 'linear-gradient(135deg, rgba(254, 226, 226, 0.15) 0%, rgba(252, 165, 165, 0.15) 100%)'
                            : 'linear-gradient(135deg, rgba(254, 215, 215, 0.75) 0%, rgba(252, 165, 165, 0.6) 100%)',
                          backdropFilter: 'blur(8px)',
                          border: '2px dashed #ef4444',
                        }}
                      >
                        <div className="h-full flex flex-col justify-center px-3 py-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 flex-1">
                              <div className="flex-1">
                                <div className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-red-900'}`}>Lunch Break - Unavailable</div>
                                <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-white/90' : 'text-red-700'}`}>{lunchStart} - {lunchEnd}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Suggested Gap Overlay (Auto-Fit & Scroll or Preview Mode) */}
                  {showCreateAppointment && suggestedGap && isSameDay(suggestedGap.date, calendarViewDate) && (() => {
                    // Convert 24-hour time to 12-hour format for display
                    const time24ToTime12 = (time24: string) => {
                      const [hours, minutes] = time24.split(':').map(Number);
                      const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                      const period = hours >= 12 ? 'PM' : 'AM';
                      return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                    };

                    const startTime12 = time24ToTime12(suggestedGap.startTime);
                    const endTime12 = time24ToTime12(suggestedGap.endTime);

                    // Use accordion scaling to align with time ruler, same as gap prompts
                    const gapScaling = calculateAccordionScaling(startTime12, endTime12);

                    // Calculate duration
                    const [startHours, startMins] = suggestedGap.startTime.split(':').map(Number);
                    const [endHours, endMins] = suggestedGap.endTime.split(':').map(Number);
                    const durationMinutes = (endHours * 60 + endMins) - (startHours * 60 + startMins);

                    return (
                      <button
                        ref={suggestedGapRef}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Pre-fill the form with the suggested gap time (only if not in preview mode)
                          if (!isPreviewMode) {
                            setCreateFormData(prev => ({
                              ...prev,
                              date: calendarViewDate.toISOString().split('T')[0],
                              startTime: startTime12,
                              endTime: endTime12
                            }));
                          }
                        }}
                        className="absolute left-0 right-0 z-10 group/gap cursor-pointer"
                        style={{
                          top: `${gapScaling.top}px`,
                          height: `${gapScaling.height}px`
                        }}
                      >
                        <div className={`h-full border-2 ${
                          isPreviewMode 
                            ? 'border-dashed border-purple-500 bg-purple-500/25 group-hover/gap:border-purple-600 group-hover/gap:bg-purple-500/30 ring-2 ring-purple-400/30 animate-preview-pulse'
                            : 'border-dashed border-blue-500 bg-blue-50/30 group-hover/gap:border-blue-600 group-hover/gap:bg-blue-100/50 animate-subtle-pulse'
                        } ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} flex flex-col items-center justify-center gap-1 transition-all`}>
                          <div className={`${isPreviewMode ? 'bg-purple-600' : 'bg-blue-600'} text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1`}>
                            {isPreviewMode ? 'Previewing' : 'Recommended'}
                          </div>
                          <div className={`flex items-center gap-2 ${isPreviewMode ? 'text-purple-600 group-hover/gap:text-purple-700' : 'text-blue-600 group-hover/gap:text-blue-700'}`}>
                            {!isPreviewMode && <Plus className="w-4 h-4" />}
                            <span className="text-xs font-medium">{isPreviewMode ? 'Preview slot' : 'Add appointment here'}</span>
                          </div>
                          <div className={`${isPreviewMode ? 'text-purple-600' : 'text-blue-600'} text-[10px] opacity-75`}>
                            {startTime12} - {endTime12} ({durationMinutes} min)
                          </div>
                        </div>
                      </button>
                    );
                  })()}

                  {/* Appointments - WITH COMPLETE OVERRIDE BY CLOSED BLOCKS */}
                  {(() => {
                    // Helper function to convert time to minutes
                    const timeToMinutes = (timeStr: string) => {
                      const [time, period] = timeStr.split(' ');
                      const [hours, minutes] = time.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + (minutes || 0);
                    };

                    // Helper to normalize date
                    const toLocalDateString = (date: Date | string): string => {
                      const d = date instanceof Date ? date : new Date(date);
                      const year = d.getFullYear();
                      const month = String(d.getMonth() + 1).padStart(2, '0');
                      const day = String(d.getDate()).padStart(2, '0');
                      return `${year}-${month}-${day}`;
                    };

                    const selectedDateString = toLocalDateString(calendarViewDate);
                    
                    // Get closed blocks for this date
                    const dayClosedBlocks = closedBlocks.filter(block => {
                      if (!block || !block.date) return false;
                      const blockDateString = toLocalDateString(block.date);
                      return blockDateString === selectedDateString;
                    });

                    // Get appointments for the selected date, excluding those COMPLETELY overridden by closed blocks
                    const dayAppointments = filteredAppointments
                      .filter(apt => isSameDay(apt.date, calendarViewDate))
                      .filter(apt => {
                        // Check if this appointment is COMPLETELY covered by a closed block
                        const aptStart = timeToMinutes(apt.startTime);
                        const aptEnd = timeToMinutes(apt.endTime);
                        
                        const isCompletelyOverridden = dayClosedBlocks.some(block => {
                          const blockStart = timeToMinutes(block.startTime);
                          const blockEnd = timeToMinutes(block.endTime);
                          // Appointment is completely covered if: blockStart <= aptStart AND blockEnd >= aptEnd
                          return blockStart <= aptStart && blockEnd >= aptEnd;
                        });
                        
                        return !isCompletelyOverridden; // Keep only if NOT completely overridden
                      })
                      .sort((a, b) => {
                        return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
                      });
                    
                    // Calculate columns for overlapping appointments
                    const appointmentColumns = calculateAppointmentColumns(dayAppointments);
                    
                    return dayAppointments.map((apt, aptIndex) => {
                      const baseTop = timeToPosition(apt.startTime);
                      const baseHeight = calculateAppointmentHeight(apt.startTime, apt.endTime);
                      // const isHovered = hoveredAppointmentId === apt.id; // Disabled for fixed layout
                      
                      // Calculate appointment duration
                      const timeToMinutes = (timeStr: string) => {
                        const [time, period] = timeStr.split(' ');
                        const [hours, minutes] = time.split(':').map(Number);
                        let hour = hours;
                        if (period === 'PM' && hour !== 12) hour += 12;
                        if (period === 'AM' && hour === 12) hour = 0;
                        return hour * 60 + (minutes || 0);
                      };
                      const aptStartMinutes = timeToMinutes(apt.startTime);
                      const aptEndMinutes = timeToMinutes(apt.endTime);
                      const aptDuration = aptEndMinutes - aptStartMinutes;
                      
                      // SIMPLIFIED: Fixed height, no hover expansion, two-column layout
                      const COLUMN_GAP = 8;
                      
                      const top = baseTop;
                      const displayHeight = baseHeight; // Use actual calculated height based on duration
                      
                      // Two-column alternating layout
                      const columnIndex = aptIndex % 2; // 0 = left column, 1 = right column
                      const columnInfo = { column: columnIndex, totalColumns: 2 };

                      return (
                        <div
                          key={apt.id}
                          onMouseEnter={() => {
                            // Hover expansion disabled for fixed two-column layout
                            // setHoveredAppointmentId(apt.id);
                            // setHoveredGripId(apt.id);
                          }}
                          onMouseLeave={() => {
                            // setHoveredAppointmentId(null);
                            // setHoveredGripId(null);
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            // Direct click to open appointment details - no hover expansion
                            setSelectedAppointment(apt);
                            setShowCreateAppointment(false);
                            setShowAddOpenBlock(false);
                            setShowAddClosedBlock(false);
                          }}
                          className={`appointment-card absolute ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden border-l-4 ${
                            apt.status === 'completed' ? 'bg-green-100 border-l-green-500' :
                            apt.status === 'confirmed' ? 'bg-blue-100 border-l-blue-500' :
                            apt.status === 'cancelled' ? 'bg-red-100 border-l-red-500' :
                            'bg-red-100 border-l-red-500'
                          } z-40 hover:z-50 group`}
                          style={{
                            top: `${top}px`,
                            height: `${displayHeight}px`,
                            minHeight: `${displayHeight}px`,
                            left: columnIndex === 0 ? '0' : '50%',
                            width: `calc(50% - ${COLUMN_GAP / 2}px)`,
                            marginLeft: columnIndex === 1 ? `${COLUMN_GAP / 2}px` : '0',
                          }}
                        >
                          {/* TWO-COLUMN LAYOUT - Horizontal info display */}
                          <div 
                            className="h-full flex items-start gap-2 px-2 py-1.5"
                            style={{
                              gap: `${Math.max(4, pixelsPerMinute * 0.5)}px`,
                              padding: `${Math.max(4, pixelsPerMinute * 0.4)}px ${Math.max(6, pixelsPerMinute * 0.5)}px`
                            }}
                          >
                            {/* Avatar - Hidden below 4x zoom */}
                            {pixelsPerMinute >= 4 && (
                              <div className="flex-shrink-0">
                                {apt.clientImage ? (
                                  <ImageWithFallback
                                    src={apt.clientImage}
                                    alt={apt.clientName}
                                    className="rounded-full object-cover"
                                    style={{
                                      width: `${Math.max(20, pixelsPerMinute * 6)}px`,
                                      height: `${Math.max(20, pixelsPerMinute * 6)}px`
                                    }}
                                  />
                                ) : (
                                  <div 
                                    className="bg-gray-900 rounded-full flex items-center justify-center text-white font-semibold"
                                    style={{
                                      width: `${Math.max(20, pixelsPerMinute * 6)}px`,
                                      height: `${Math.max(20, pixelsPerMinute * 6)}px`,
                                      fontSize: `${Math.max(8, pixelsPerMinute * 2.5)}px`
                                    }}
                                  >
                                    {apt.clientAvatar}
                                  </div>
                                )}
                              </div>
                            )}
                            
                            {/* Name */}
                            <div 
                              className="font-semibold text-gray-900 truncate min-w-0 flex-shrink"
                              style={{ fontSize: `${Math.max(10, pixelsPerMinute * 3)}px` }}
                            >
                              {apt.clientName}
                            </div>
                            
                            {/* Tags */}
                            {apt.tags && apt.tags.length > 0 && (
                              <div 
                                className="bg-gray-700 text-white rounded font-medium whitespace-nowrap flex-shrink-0"
                                style={{
                                  padding: `${Math.max(1, pixelsPerMinute * 0.3)}px ${Math.max(4, pixelsPerMinute * 0.4)}px`,
                                  fontSize: `${Math.max(8, pixelsPerMinute * 2.2)}px`
                                }}
                              >
                                {apt.tags[0]}
                              </div>
                            )}
                            
                            {/* Time */}
                            <div 
                              className="text-gray-600 font-medium whitespace-nowrap flex-shrink-0"
                              style={{ fontSize: `${Math.max(9, pixelsPerMinute * 2.5)}px` }}
                            >
                              {apt.startTime}-{apt.endTime}
                            </div>
                            
                            {/* Service */}
                            <div 
                              className="text-gray-700 truncate min-w-0 flex-shrink"
                              style={{ fontSize: `${Math.max(9, pixelsPerMinute * 2.5)}px` }}
                            >
                              {apt.service}
                            </div>
                            
                            {/* Status */}
                            <div 
                              className={`rounded font-medium whitespace-nowrap flex-shrink-0 ml-auto ${getStatusBadge(apt.status)}`}
                              style={{
                                padding: `${Math.max(1, pixelsPerMinute * 0.3)}px ${Math.max(4, pixelsPerMinute * 0.4)}px`,
                                fontSize: `${Math.max(8, pixelsPerMinute * 2.2)}px`
                              }}
                            >
                              {apt.status === 'confirmed' ? 'Confirmed' : 
                               apt.status === 'completed' ? 'Completed' :
                               apt.status === 'cancelled' ? 'Cancelled' : 'No Show'}
                            </div>
                            
                            {/* Action Buttons - Show on hover, only at higher zoom levels */}
                            {pixelsPerMinute >= 3 && (
                              <div className="flex items-center gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    alert(`Message ${apt.clientName}\n\nThis would open a messaging interface to send a message to ${apt.clientName}.`);
                                  }}
                                  className="p-1 rounded bg-white/80 hover:bg-sky-100 transition-colors"
                                  title="Send message"
                                  style={{
                                    width: `${Math.max(20, pixelsPerMinute * 5)}px`,
                                    height: `${Math.max(20, pixelsPerMinute * 5)}px`,
                                  }}
                                >
                                  <MessageSquare 
                                    className="w-full h-full text-sky-600" 
                                  />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setAppointmentsToCancel([apt]);
                                    setShowCancelModal(true);
                                  }}
                                  className="p-1 rounded bg-white/80 hover:bg-red-100 transition-colors"
                                  title="Cancel appointment"
                                  style={{
                                    width: `${Math.max(20, pixelsPerMinute * 5)}px`,
                                    height: `${Math.max(20, pixelsPerMinute * 5)}px`,
                                  }}
                                >
                                  <X 
                                    className="w-full h-full text-red-600" 
                                  />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    });
                  })()}
                  
                  {/* "Add appointment here" prompts in gaps between appointments */}
                  {showAddAppointmentPrompts && (() => {
                    // Show prompts for ALL gaps, not just when hovering
                    
                    // Helper to convert time to minutes
                    const timeToMinutes = (timeStr: string) => {
                      const [time, period] = timeStr.split(' ');
                      const [hours, minutes] = time.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + (minutes || 0);
                    };
                    
                    // Calculate suggested gap position if it exists
                    let suggestedGapPosition: { top: number; bottom: number } | null = null;
                    if (showCreateAppointment && suggestedGap) {
                      const time24ToTime12 = (time24: string) => {
                        const [hours, minutes] = time24.split(':').map(Number);
                        const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                        const period = hours >= 12 ? 'PM' : 'AM';
                        return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                      };
                      const startTime12 = time24ToTime12(suggestedGap.startTime);
                      const endTime12 = time24ToTime12(suggestedGap.endTime);
                      const gapScaling = calculateAccordionScaling(startTime12, endTime12);
                      
                      suggestedGapPosition = {
                        top: gapScaling.top,
                        bottom: gapScaling.top + gapScaling.height
                      };
                    }
                    
                    const dayAppointments = filteredAppointments
                      .filter(apt => isSameDay(apt.date, calendarViewDate))
                      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
                    
                    const gaps = [];
                    
                    // Show gap between ALL consecutive appointments
                    for (let i = 0; i < dayAppointments.length - 1; i++) {
                      const currentApt = dayAppointments[i];
                      const nextApt = dayAppointments[i + 1];
                      
                      const currentEndMinutes = timeToMinutes(currentApt.endTime);
                      const nextStartMinutes = timeToMinutes(nextApt.startTime);
                      const gapMinutes = nextStartMinutes - currentEndMinutes;
                      
                      // Only show prompt for gaps of 15 minutes or more
                      if (gapMinutes >= 15) {
                        const gapTop = timeToPosition(currentApt.endTime);
                        const gapHeight = calculateAppointmentHeight(currentApt.endTime, nextApt.startTime);
                        
                        // Apply accordion scaling to gap position to align with time ruler
                        const gapScaling = calculateAccordionScaling(currentApt.endTime, nextApt.startTime);
                        
                        // Check for overlap with suggested gap
                        const gapBottom = gapScaling.top + gapScaling.height;
                        const overlapsWithSuggested = suggestedGapPosition && 
                          gapScaling.top < suggestedGapPosition.bottom && 
                          suggestedGapPosition.top < gapBottom;
                        
                        // Don't skip rendering - just hide text if overlapping
                        // (removed the continue statement to keep the box visible)
                        
                        gaps.push(
                          <button
                            key={`gap-${i}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isPastDate(calendarViewDate)) {
                                toast.error('Cannot create appointments on past dates', {
                                  description: 'Please select today or a future date.',
                                  duration: 3000
                                });
                                return;
                              }
                              // Pre-fill the form with the gap time
                              setCreateFormData(prev => ({
                                ...prev,
                                date: calendarViewDate.toISOString().split('T')[0],
                                startTime: currentApt.endTime,
                                endTime: nextApt.startTime
                              }));
                              setShowCreateAppointment(true);
                              setSelectedAppointment(null);
                            }}
                            className="absolute left-0 right-0 z-10 group/gap cursor-pointer"
                            style={{
                              top: `${gapScaling.top}px`,
                              height: `${gapScaling.height}px` // Use full scaled height to cover entire gap
                            }}
                          >
                            <div className={`h-full border-2 border-dashed ${isDarkMode ? 'border-white/10 bg-transparent group-hover/gap:border-white/30 group-hover/gap:bg-white/[0.02]' : 'border-sky-400/50 bg-sky-50/20 group-hover/gap:border-sky-500 group-hover/gap:bg-sky-100/40'} ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} flex items-center justify-center transition-all`}>
                              {/* Hide text content when overlapping with recommended gap */}
                              {!overlapsWithSuggested && (
                                <div className={`flex items-center gap-2 opacity-0 group-hover/gap:opacity-100 transition-opacity ${isDarkMode ? 'text-gray-300' : 'text-sky-600 group-hover/gap:text-sky-700'}`}>
                                  <Plus className="w-4 h-4" />
                                  <span className="text-xs font-medium">Add appointment here</span>
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      }
                    }
                    
                    return gaps;
                  })()}
                  
                  {/* Floating plus sign with time that follows mouse in appointment area */}
                  {appointmentAreaHovered && appointmentAreaMouseY !== null && (() => {
                    // Check if mouse Y position overlaps with any appointment using accordion-scaled positions
                    const isOverAppointment = filteredAppointments.some(apt => {
                      if (!isSameDay(apt.date, calendarViewDate)) return false;
                      const height = calculateAppointmentHeight(apt.startTime, apt.endTime);
                      const scaling = calculateAccordionScaling(apt.startTime, apt.endTime);
                      return appointmentAreaMouseY >= scaling.top && appointmentAreaMouseY < (scaling.top + height);
                    });
                    
                    // Check if mouse is over any closed block
                    const isOverClosedBlock = closedBlocks.some(block => {
                      if (!block.date) return false;
                      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
                      if (!isSameDay(blockDate, calendarViewDate)) return false;
                      const height = calculateAppointmentHeight(block.startTime, block.endTime);
                      const scaling = calculateAccordionScaling(block.startTime, block.endTime);
                      return appointmentAreaMouseY >= scaling.top && appointmentAreaMouseY < (scaling.top + height);
                    });
                    
                    // Check if mouse is over any open block
                    const isOverOpenBlock = openBlocks.some(block => {
                      if (!block.date) return false;
                      const blockDate = block.date instanceof Date ? block.date : new Date(block.date);
                      if (!isSameDay(blockDate, calendarViewDate)) return false;
                      const height = calculateAppointmentHeight(block.startTime, block.endTime);
                      const scaling = calculateAccordionScaling(block.startTime, block.endTime);
                      return appointmentAreaMouseY >= scaling.top && appointmentAreaMouseY < (scaling.top + height);
                    });
                    
                    // Check if mouse is over lunch break (12:00 PM - 12:30 PM)
                    const lunchStart = '12:00 PM';
                    const lunchEnd = '12:30 PM';
                    const lunchHeight = calculateAppointmentHeight(lunchStart, lunchEnd);
                    const lunchScaling = calculateAccordionScaling(lunchStart, lunchEnd);
                    const isInLunchTimeRange = appointmentAreaMouseY >= lunchScaling.top && appointmentAreaMouseY < (lunchScaling.top + lunchHeight);
                    const isOverLunchBreak = isInLunchTimeRange && !isOverOpenBlock;
                    
                    // Don't show hover indicator if over any occupied slot
                    if (isOverAppointment || isOverClosedBlock || isOverOpenBlock || isOverLunchBreak) {
                      return null;
                    }
                    
                    // Calculate the time being hovered over for display
                    const pixelsPerHour = pixelsPerMinute * 60;
                    const slotIndex = Math.floor(appointmentAreaMouseY / pixelsPerHour);
                    const minutesIntoSlot = ((appointmentAreaMouseY % pixelsPerHour) / pixelsPerHour) * 60;
                    const roundedMinutes = Math.round(minutesIntoSlot / 10) * 10; // Round to nearest 10 minutes
                    
                    // Start time is 12 PM (hour = 12)
                    let hour = 12 + slotIndex;
                    let minutes = roundedMinutes;
                    
                    // Handle minute overflow
                    if (minutes >= 60) {
                      hour += 1;
                      minutes = 0;
                    }
                    
                    // Convert to 12-hour format
                    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
                    const displayPeriod = hour >= 12 && hour < 24 ? 'PM' : 'AM';
                    const timeString = `${displayHour}:${minutes.toString().padStart(2, '0')} ${displayPeriod}`;
                    
                    return (
                      <div 
                        className="absolute right-4 pointer-events-none z-[60]"
                        style={{ top: `${appointmentAreaMouseY - 20}px` }}
                      >
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-xl ${
                          isDarkMode ? 'bg-[#232938] border border-white/10' : 'bg-gray-900'
                        }`}>
                          <Plus className={`w-4 h-4 ${isDarkMode ? 'text-[#7dd3fc]' : 'text-white'}`} />
                          <span className={`text-sm font-medium whitespace-nowrap ${isDarkMode ? 'text-[#e8eaed]' : 'text-white'}`}>{timeString}</span>
                        </div>
                      </div>
                    );
                  })()}
                  </div>
                </div>
              </div>
            )}

            {viewMode === 'week' && (
              <div className="flex min-h-full min-w-[1400px]">
                {/* Time Column */}
                <div className={`w-24 flex-shrink-0 border-r sticky left-0 z-30 transition-colors duration-300 pt-2 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/10') : 'bg-gray-50 border-gray-200'}`}>
                  <div className={`h-12 border-b sticky top-0 z-40 ${isDark ? (isAbsolute ? 'border-white/10 bg-black' : 'border-white/10 bg-[#1a1f2e]') : 'border-gray-200 bg-gray-50'}`}></div>
                  {timeSlots.map((time) => (
                    <div
                      key={time}
                      className={`h-[120px] border-b relative ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}
                    >
                      {/* 10-minute interval markers */}
                      {(() => {
                        const formatMarkerTime = (minutesIntoHour: number) => {
                          const [hourStr, period] = time.split(' ');
                          let hour = parseInt(hourStr);
                          if (period === 'PM' && hour !== 12) hour += 12;
                          if (period === 'AM' && hour === 12) hour = 0;
                          
                          const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
                          return `${displayHour}:${minutesIntoHour.toString().padStart(2, '0')}`;
                        };
                        
                        return (
                          <>
                            {/* 0 minute marker (whole hour) - highlighted */}
                            <div className="absolute right-0 flex items-center justify-end gap-1 pr-1" style={{ top: '0px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[10px] font-bold ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>{formatMarkerTime(0)}</span>
                              <div className={`w-6 h-px ${isDarkMode ? 'bg-[#2d3545]' : 'bg-gray-500'}`}></div>
                            </div>
                            
                            {/* 10 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1" style={{ top: '20px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(10)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 20 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1" style={{ top: '40px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(20)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 30 minute marker - highlighted */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1" style={{ top: '60px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[9px] font-semibold ${isDarkMode ? 'text-white/80' : 'text-gray-600'}`}>{formatMarkerTime(30)}</span>
                              <div className={`w-4 h-px ${isDarkMode ? 'bg-white/10' : 'bg-gray-400'}`}></div>
                            </div>
                            
                            {/* 40 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1" style={{ top: '80px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(40)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                            
                            {/* 50 minute marker */}
                            <div className="absolute right-0 flex items-center justify-end gap-0.5 pr-1" style={{ top: '100px', transform: 'translateY(-50%)' }}>
                              <span className={`text-[8px] font-medium ${isDarkMode ? 'text-white/60' : 'text-gray-400'}`}>{formatMarkerTime(50)}</span>
                              <div className={`w-2 h-px ${isDarkMode ? 'bg-white/5' : 'bg-gray-300'}`}></div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ))}
                </div>

                {/* Days Grid */}
                <div className="flex-1 flex">
                  {weekDates.map((date, dateIdx) => (
                    <div key={dateIdx} className={`flex-1 border-r last:border-r-0 ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                      {/* Day Header - Sticky */}
                      <div className={`h-12 border-b p-2 sticky top-0 z-40 ${
                        isDarkMode 
                          ? `border-white/10 ${isSameDay(date, new Date()) ? 'bg-sky-500/20' : 'bg-[#232938]'}`
                          : `border-gray-200 ${isSameDay(date, new Date()) ? 'bg-sky-100' : 'bg-gray-50'}`
                      }`}>
                        <div className={`text-xs ${
                          isSameDay(date, new Date()) 
                            ? (isDarkMode ? 'text-sky-400' : 'text-sky-600')
                            : (isDarkMode ? 'text-[#9ba3af]' : 'text-gray-500')
                        }`}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className={`text-sm font-semibold mt-0.5 ${
                          isSameDay(date, new Date()) 
                            ? (isDarkMode ? 'text-sky-400' : 'text-sky-600')
                            : (isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900')
                        }`}>{date.getDate()}</div>
                      </div>

                      {/* Time Slots */}
                      <div className="relative">
                        {timeSlots.map((time) => (
                          <div
                            key={time}
                            className={`h-[120px] border-b transition-all ${
                              isDarkMode 
                                ? 'border-white/5 hover:bg-white/[0.02]'
                                : 'border-gray-100 hover:bg-gray-50'
                            }`}
                          ></div>
                        ))}

                        {/* Appointments for this day */}
                        {filteredAppointments
                          .filter(apt => isSameDay(apt.date, date))
                          .map((apt) => {
                            // For week view: fixed 120px per hour = 2px per minute
                            const timeToWeekPosition = (timeStr: string) => {
                              const [time, period] = timeStr.split(' ');
                              const [hours, minutes] = time.split(':').map(Number);
                              let hour = hours;
                              if (period === 'PM' && hour !== 12) hour += 12;
                              if (period === 'AM' && hour === 12) hour = 0;
                              
                              // timeSlots starts at 12 AM (hour 0)
                              const minutesSinceMidnight = hour * 60 + (minutes || 0);
                              return minutesSinceMidnight * 2; // 2px per minute
                            };
                            
                            const top = timeToWeekPosition(apt.startTime);
                            const bottom = timeToWeekPosition(apt.endTime);
                            const height = bottom - top;

                            return (
                              <div
                                key={apt.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // On mobile/touch devices, use tap-to-expand
                                  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
                                    if (tapExpandedAppointmentId === apt.id) {
                                      setSelectedAppointment(apt);
                                      setShowCreateAppointment(false);
                                      setShowAddOpenBlock(false);
                                      setShowAddClosedBlock(false);
                                      setTapExpandedAppointmentId(null);
                                    } else {
                                      setTapExpandedAppointmentId(apt.id);
                                    }
                                  } else {
                                    setSelectedAppointment(apt);
                                    setShowCreateAppointment(false);
                                    setShowAddOpenBlock(false);
                                    setShowAddClosedBlock(false);
                                  }
                                }}
                                className={`absolute left-1 right-1 ${appointmentCardStyle === 'rounded' ? 'rounded-lg' : ''} shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4 ${
                                  apt.status === 'completed' ? `${getStatusBackground('completed')} border-l-green-600` :
                                  apt.status === 'confirmed' ? `${getStatusBackground('confirmed')} border-l-sky-400` :
                                  apt.status === 'cancelled' ? `${getStatusBackground('cancelled')} border-l-red-500` :
                                  `${getStatusBackground('no-show')} border-l-red-500`
                                } ${tapExpandedAppointmentId === apt.id ? 'z-50 scale-105' : 'z-20'}`}
                                style={{
                                  top: `${top}px`,
                                  height: `${height}px`,
                                  minHeight: '45px',
                                }}
                              >
                                {/* PIXEL-BASED conditional rendering for week view */}
                                {height < 60 ? (
                                  // Tier 1 (< 60px): Compact view - Avatar + Name only
                                  <div className="p-1.5 md:p-2 h-full flex items-center overflow-hidden">
                                    <div className="flex items-center gap-1 md:gap-1.5 flex-1 min-w-0">
                                      {apt.clientImage ? (
                                        <ImageWithFallback
                                          src={apt.clientImage}
                                          alt={apt.clientName}
                                          className="w-4 h-4 md:w-5 md:h-5 rounded-full object-cover flex-shrink-0"
                                        />
                                      ) : apt.clientAvatar ? (
                                        <div className="w-4 h-4 md:w-5 md:h-5 bg-gray-900 rounded-full flex items-center justify-center text-white text-[7px] md:text-[8px] font-bold flex-shrink-0">
                                          {apt.clientAvatar}
                                        </div>
                                      ) : (
                                        <div className="w-4 h-4 md:w-5 md:h-5 bg-gray-900 rounded-full flex items-center justify-center text-white text-[7px] md:text-[8px] font-bold flex-shrink-0">
                                          {apt.clientName.charAt(0)}
                                        </div>
                                      )}
                                      <div className="text-[10px] md:text-xs font-semibold text-gray-900 truncate flex-1">{apt.clientName}</div>
                                    </div>
                                  </div>
                                ) : height < 90 ? (
                                  // Tier 2 (60px - 90px): Standard view - Avatar + Name + Service
                                  <div className="p-1.5 md:p-2 h-full flex flex-col justify-start overflow-hidden">
                                    <div className="flex items-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                                      {apt.clientImage ? (
                                        <ImageWithFallback
                                          src={apt.clientImage}
                                          alt={apt.clientName}
                                          className="w-4 h-4 md:w-5 md:h-5 rounded-full object-cover flex-shrink-0"
                                        />
                                      ) : apt.clientAvatar ? (
                                        <div className="w-4 h-4 md:w-5 md:h-5 bg-gray-900 rounded-full flex items-center justify-center text-white text-[7px] md:text-[8px] font-bold flex-shrink-0">
                                          {apt.clientAvatar}
                                        </div>
                                      ) : (
                                        <div className="w-4 h-4 md:w-5 md:h-5 bg-gray-900 rounded-full flex items-center justify-center text-white text-[7px] md:text-[8px] font-bold flex-shrink-0">
                                          {apt.clientName.charAt(0)}
                                        </div>
                                      )}
                                      <div className="text-[10px] md:text-xs font-semibold text-gray-900 truncate flex-1">{apt.clientName}</div>
                                    </div>
                                    <div className="text-[9px] md:text-xs text-gray-600 truncate">{apt.service}</div>
                                  </div>
                                ) : (
                                  // Tier 3 (90px+): Extensive view - Avatar + Name + Service + Price + Time
                                  <div className="p-1.5 md:p-2 h-full flex flex-col justify-start overflow-hidden">
                                    <div className="flex items-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                                      {apt.clientImage ? (
                                        <ImageWithFallback
                                          src={apt.clientImage}
                                          alt={apt.clientName}
                                          className="w-5 h-5 md:w-6 md:h-6 rounded-full object-cover flex-shrink-0"
                                        />
                                      ) : apt.clientAvatar ? (
                                        <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-900 rounded-full flex items-center justify-center text-white text-[8px] md:text-[9px] font-bold flex-shrink-0">
                                          {apt.clientAvatar}
                                        </div>
                                      ) : (
                                        <div className="w-5 h-5 md:w-6 md:h-6 bg-gray-900 rounded-full flex items-center justify-center text-white text-[8px] md:text-[9px] font-bold flex-shrink-0">
                                          {apt.clientName.charAt(0)}
                                        </div>
                                      )}
                                      <div className="text-[10px] md:text-xs font-semibold text-gray-900 truncate flex-1">{apt.clientName}</div>
                                    </div>
                                    <div className="text-[9px] md:text-xs text-gray-600 truncate mb-0.5 md:mb-1">{apt.service}</div>
                                    <div className="flex items-center gap-1 md:gap-2 text-[8px] md:text-[10px] text-gray-600 flex-wrap">
                                      <div className="flex items-center gap-0.5">
                                        <DollarSign className="w-2 h-2 md:w-2.5 md:h-2.5" />
                                        <span className="font-semibold text-gray-900">{apt.price}</span>
                                      </div>
                                      <div className="flex items-center gap-0.5 truncate">
                                        <Clock className="w-2 h-2 md:w-2.5 md:h-2.5" />
                                        <span className="truncate">{apt.startTime} - {apt.endTime}</span>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewMode === 'month' && (
              <div className="p-3 md:p-8">
                <div className="max-w-6xl mx-auto">
                  {/* Weekday Headers */}
                  <div className={`grid grid-cols-7 gap-1 md:gap-4 mb-2 md:mb-4 sticky top-0 z-40 pb-2 md:pb-4 ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'}`}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, idx) => (
                      <div key={day} className={`text-center text-xs md:text-sm font-semibold pb-1 md:pb-2 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>
                        <span className="md:hidden">{day}</span>
                        <span className="hidden md:block">{['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][idx]}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 md:gap-4 mb-4 md:mb-0">
                    {calendarDays.map((dayObj, idx) => {
                      const dayAppointments = filteredAppointments.filter(apt => 
                        dayObj.isCurrentMonth && isSameDay(apt.date, dayObj.date)
                      );
                      const isToday = isSameDay(dayObj.date, new Date());
                      const isSelected = selectedMonthDay && isSameDay(dayObj.date, selectedMonthDay);

                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            if (dayObj.isCurrentMonth) {
                              setSelectedMonthDay(dayObj.date);
                            }
                          }}
                          className={`aspect-square border rounded-lg p-1.5 md:p-3 transition-all cursor-pointer ${
                            !dayObj.isCurrentMonth
                              ? isDarkMode 
                                ? 'bg-[#1a1f2e]/50 border-white/5 text-white/30'
                                : 'bg-gray-50 border-gray-200 text-gray-400'
                              : isSelected
                              ? isDarkMode
                                ? 'bg-sky-500/30 border-sky-400/60 ring-2 ring-sky-400/40'
                                : 'bg-sky-200 border-sky-400 ring-2 ring-sky-400/40'
                              : isToday 
                              ? isDarkMode
                                ? 'bg-sky-500/20 border-sky-400/40 hover:border-sky-400/60'
                                : 'bg-sky-100 border-sky-300 hover:border-sky-400'
                              : isDarkMode
                              ? 'bg-[#232938] border-white/10 hover:border-white/20'
                              : 'bg-white border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className={`text-xs md:text-sm font-semibold mb-1 md:mb-2 ${
                            !dayObj.isCurrentMonth 
                              ? isDarkMode ? 'text-white/30' : 'text-gray-400'
                              : isToday 
                              ? isDarkMode ? 'text-sky-400' : 'text-sky-600'
                              : isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'
                          }`}>
                            {dayObj.day}
                          </div>
                          
                          {/* Mobile: Show Person Icon + Count */}
                          {dayAppointments.length > 0 && (
                            <div className="md:hidden flex justify-center items-center h-[calc(100%-1.5rem)]">
                              <div className="flex items-center gap-1 px-2 py-1 rounded">
                                <User className={`w-3 h-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                                <span className={`text-xs font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                  {dayAppointments.length}
                                </span>
                              </div>
                            </div>
                          )}
                          
                          {/* Desktop: Show Avatars */}
                          {dayAppointments.length > 0 && (
                            <div className="hidden md:flex justify-center items-center h-[calc(100%-2rem)]">
                              <div className="flex -space-x-2">
                                {dayAppointments.slice(0, 3).map((apt, aptIdx) => (
                                  <div
                                    key={apt.id}
                                    onClick={() => {
                                      setSelectedAppointment(apt);
                                      setShowCreateAppointment(false);
                                      setShowAddOpenBlock(false);
                                      setShowAddClosedBlock(false);
                                    }}
                                    className="cursor-pointer transition-transform hover:scale-110 hover:z-10"
                                    title={apt.clientName}
                                  >
                                    {apt.clientImage ? (
                                      <ImageWithFallback
                                        src={apt.clientImage}
                                        alt={apt.clientName}
                                        className={`w-6 h-6 rounded-full border-2 object-cover shadow-sm ${
                                          isDarkMode ? 'border-[#232938]' : 'border-white'
                                        }`}
                                      />
                                    ) : (
                                      <div className={`w-6 h-6 rounded-full border-2 bg-gray-900 text-white flex items-center justify-center text-[0.5rem] font-semibold shadow-sm ${
                                        isDarkMode ? 'border-[#232938]' : 'border-white'
                                      }`}>
                                        {apt.clientAvatar || apt.clientName.charAt(0)}
                                      </div>
                                    )}
                                  </div>
                                ))}
                                {dayAppointments.length > 1 && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedMonthDayAppointments(dayAppointments);
                                      setSelectedMonthDay(dayObj.date);
                                      setShowMonthDayModal(true);
                                    }}
                                    className={`w-6 h-6 rounded-full border-2 bg-sky-400 hover:bg-sky-500 text-white flex items-center justify-center text-xs font-semibold shadow-sm transition-all cursor-pointer ${
                                      isDarkMode ? 'border-[#232938]' : 'border-white'
                                    }`}
                                    title="View all appointments"
                                  >
                                    <MoreHorizontal className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile: Selected Date Appointments List */}
                  {selectedMonthDay && (
                    <div className="md:hidden mt-4">
                      <div className={`border-t pt-4 ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                        {/* Header */}
                        <div className="mb-3 px-1">
                          <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {selectedMonthDay.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                          </h3>
                          <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {filteredAppointments.filter(apt => isSameDay(apt.date, selectedMonthDay)).length} appointment{filteredAppointments.filter(apt => isSameDay(apt.date, selectedMonthDay)).length !== 1 ? 's' : ''}
                          </p>
                        </div>

                        {/* Appointments List */}
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                          {filteredAppointments.filter(apt => isSameDay(apt.date, selectedMonthDay)).length === 0 ? (
                            <div className={`text-center py-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                              <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
                              <p className="text-sm">No appointments</p>
                            </div>
                          ) : (
                            filteredAppointments.filter(apt => isSameDay(apt.date, selectedMonthDay)).map((apt) => (
                              <div
                                key={apt.id}
                                onClick={() => {
                                  setSelectedAppointment(apt);
                                  setShowCreateAppointment(false);
                                  setShowAddOpenBlock(false);
                                  setShowAddClosedBlock(false);
                                }}
                                className={`p-3 border-l-2 transition-all cursor-pointer ${
                                  apt.status === 'confirmed' 
                                    ? 'border-l-emerald-500'
                                    : apt.status === 'pending'
                                    ? 'border-l-amber-500'
                                    : apt.status === 'cancelled'
                                    ? 'border-l-red-500'
                                    : 'border-l-sky-500'
                                } ${
                                  isDark 
                                    ? (isAbsolute ? 'bg-white/[0.03] hover:bg-white/[0.06]' : 'bg-white/[0.03] hover:bg-white/[0.06]')
                                    : 'bg-gray-50 hover:bg-gray-100'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  {/* Avatar */}
                                  {apt.clientImage ? (
                                    <ImageWithFallback
                                      src={apt.clientImage}
                                      alt={apt.clientName}
                                      className="w-10 h-10 object-cover flex-shrink-0"
                                      style={{ borderRadius: '4px' }}
                                    />
                                  ) : (
                                    <div className="w-10 h-10 bg-gray-900 text-white flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ borderRadius: '4px' }}>
                                      {apt.clientAvatar || apt.clientName.charAt(0)}
                                    </div>
                                  )}

                                  {/* Info */}
                                  <div className="flex-1 min-w-0">
                                    <div className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                      {apt.clientName}
                                    </div>
                                    <div className={`text-xs mt-0.5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                      {apt.service}
                                    </div>
                                    <div className={`flex items-center gap-3 mt-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                      <div className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        <span>{apt.startTime}</span>
                                      </div>
                                      <div className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                        ${apt.price}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Status Badge */}
                                  <div className={`px-2 py-1 text-[10px] font-semibold uppercase tracking-wider flex-shrink-0 ${
                                    apt.status === 'confirmed' 
                                      ? isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                                      : apt.status === 'pending'
                                      ? isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-500/10 text-amber-700'
                                      : apt.status === 'cancelled'
                                      ? isDark ? 'bg-red-500/20 text-red-400' : 'bg-red-500/10 text-red-700'
                                      : isDark ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-500/10 text-sky-700'
                                  }`} style={{ borderRadius: '2px' }}>
                                    {apt.status}
                                  </div>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {viewMode === 'appointments' && (
              <div className="p-8">
                <div className="max-w-6xl mx-auto">
                  {/* Header with Filters */}
                  <div className="mb-6 space-y-4">
                    {/* Top Bar: Period Tabs + View Controls */}
                    <div className="flex items-center justify-between gap-4">
                      {/* Period Filter Tabs */}
                      <div className="flex gap-2">
                        {['day', 'week', 'month'].map((mode) => (
                          <button 
                            key={mode} 
                            onClick={() => setListFilterMode(mode as 'day' | 'week' | 'month')} 
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                              listFilterMode === mode 
                                ? (isDarkMode ? 'bg-white text-gray-900' : 'bg-gray-900 text-white') 
                                : (isDarkMode ? 'bg-[#343949] text-gray-300 hover:bg-[#3d4556]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>

                      {/* View Density Controls */}
                      <div className="flex items-center gap-2">
                        <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Density:
                        </span>
                        {(['compact', 'comfortable', 'spacious'] as const).map((density) => (
                          <button
                            key={density}
                            onClick={() => setViewDensity(density)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                              viewDensity === density
                                ? (isDarkMode ? 'bg-white text-gray-900' : 'bg-gray-900 text-white')
                                : (isDarkMode ? 'bg-[#343949] text-gray-400 hover:bg-[#3d4556]' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
                            }`}
                          >
                            {density === 'compact' && <Grid className="w-3 h-3" />}
                            {density === 'comfortable' && <Grid className="w-3.5 h-3.5" />}
                            {density === 'spacious' && <Grid className="w-4 h-4" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Search and Filters Bar */}
                    <div className="flex items-center gap-3">
                      {/* Search */}
                      <div className="flex-1 relative">
                        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                        <input
                          type="text"
                          placeholder="Search by client, service, email, or phone..."
                          value={appointmentSearchQuery}
                          onChange={(e) => setAppointmentSearchQuery(e.target.value)}
                          className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm transition-all ${
                            isDarkMode
                              ? 'bg-[#343949] border border-white/10 text-white placeholder-gray-500 focus:border-sky-500/50 focus:ring-2 focus:ring-sky-500/20'
                              : 'bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20'
                          } outline-none`}
                        />
                      </div>

                      {/* Advanced Filters Toggle */}
                      <button
                        onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                          showAdvancedFilters || selectedServices.length > 0 || selectedStatusFilters.length > 0
                            ? (isDarkMode ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' : 'bg-sky-50 text-sky-600 border border-sky-200')
                            : (isDarkMode ? 'bg-[#343949] text-gray-300 hover:bg-[#3d4556] border border-white/10' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300')
                        }`}
                      >
                        <Filter className="w-4 h-4" />
                        Filters
                        {(selectedServices.length > 0 || selectedStatusFilters.length > 0) && (
                          <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs font-bold ${
                            isDarkMode ? 'bg-sky-500 text-white' : 'bg-sky-600 text-white'
                          }`}>
                            {selectedServices.length + selectedStatusFilters.length}
                          </span>
                        )}
                      </button>

                      {/* Sort Dropdown */}
                      <div className="relative group">
                        <button
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                            isDarkMode 
                              ? 'bg-[#343949] text-gray-300 hover:bg-[#3d4556] border border-white/10' 
                              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                          }`}
                        >
                          <TrendingUp className="w-4 h-4" />
                          Sort: {appointmentSortBy.charAt(0).toUpperCase() + appointmentSortBy.slice(1)}
                          <ChevronDown className="w-4 h-4" />
                        </button>
                        
                        {/* Sort Dropdown Menu */}
                        <div className={`absolute right-0 top-full mt-2 w-48 rounded-lg shadow-xl border overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 ${
                          isDarkMode ? 'bg-[#2d3545] border-white/10' : 'bg-white border-gray-200'
                        }`}>
                          {(['date', 'client', 'price', 'service'] as const).map((sort) => (
                            <button
                              key={sort}
                              onClick={() => {
                                if (appointmentSortBy === sort) {
                                  setAppointmentSortOrder(appointmentSortOrder === 'asc' ? 'desc' : 'asc');
                                } else {
                                  setAppointmentSortBy(sort);
                                  setAppointmentSortOrder('asc');
                                }
                              }}
                              className={`w-full px-4 py-2 text-left text-sm transition-all flex items-center justify-between ${
                                appointmentSortBy === sort
                                  ? (isDarkMode ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-50 text-sky-600')
                                  : (isDarkMode ? 'text-gray-300 hover:bg-[#343949]' : 'text-gray-700 hover:bg-gray-50')
                              }`}
                            >
                              <span className="capitalize">{sort}</span>
                              {appointmentSortBy === sort && (
                                <span className="text-xs">
                                  {appointmentSortOrder === 'asc' ? '↑' : '↓'}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Advanced Filters Panel */}
                    {showAdvancedFilters && (
                      <div className={`p-4 rounded-lg border ${
                        isDarkMode ? 'bg-[#343949] border-white/10' : 'bg-gray-50 border-gray-200'
                      }`}>
                        <div className="grid grid-cols-2 gap-4">
                          {/* Service Filter */}
                          <div>
                            <label className={`block text-xs font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Services
                            </label>
                            <div className="space-y-2 max-h-32 overflow-y-auto">
                              {getAllUniqueServices().map((service) => (
                                <label key={service} className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={selectedServices.includes(service)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedServices([...selectedServices, service]);
                                      } else {
                                        setSelectedServices(selectedServices.filter(s => s !== service));
                                      }
                                    }}
                                    className="w-4 h-4 rounded"
                                  />
                                  <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {service}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>

                          {/* Status Filter */}
                          <div>
                            <label className={`block text-xs font-medium mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              Status
                            </label>
                            <div className="space-y-2">
                              {(['confirmed', 'completed', 'cancelled', 'no-show'] as AppointmentStatus[]).map((status) => (
                                <label key={status} className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={selectedStatusFilters.includes(status)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedStatusFilters([...selectedStatusFilters, status]);
                                      } else {
                                        setSelectedStatusFilters(selectedStatusFilters.filter(s => s !== status));
                                      }
                                    }}
                                    className="w-4 h-4 rounded"
                                  />
                                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                                    status === 'completed' ? 'bg-green-100 text-green-700' : 
                                    status === 'confirmed' ? 'bg-sky-100 text-sky-700' : 
                                    status === 'no-show' ? 'bg-red-100 text-red-700' : 
                                    'bg-gray-100 text-gray-700'
                                  }`}>
                                    {status}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Clear Filters */}
                        {(selectedServices.length > 0 || selectedStatusFilters.length > 0 || appointmentSearchQuery) && (
                          <div className="mt-4 pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}">
                            <button
                              onClick={() => {
                                setSelectedServices([]);
                                setSelectedStatusFilters([]);
                                setAppointmentSearchQuery('');
                              }}
                              className={`text-sm font-medium ${isDarkMode ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'}`}
                            >
                              Clear all filters
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Bulk Actions Bar - Only show in selection mode */}
                  {isSelectionMode && getListFilteredAppointments().length > 0 && (
                    <div className={`mb-4 p-4 rounded-lg border flex items-center justify-between ${
                      isDarkMode ? 'bg-sky-500/10 border-sky-500/30' : 'bg-sky-50 border-sky-200'
                    }`}>
                      <div className="flex items-center gap-4">
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-sky-400' : 'text-sky-700'}`}>
                          {selectedAppointmentIds.size} selected
                        </span>
                        <button
                          onClick={() => {
                            setSelectedAppointmentIds(new Set());
                            setIsSelectionMode(false);
                          }}
                          className={`text-xs underline ${isDarkMode ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'}`}
                        >
                          Exit selection mode
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {selectedAppointmentIds.size > 0 && (
                          <button
                            onClick={() => {
                              const aptsToCancel = appointmentsState.filter(apt => selectedAppointmentIds.has(apt.id));
                              setAppointmentsToCancel(aptsToCancel);
                              setShowCancelModal(true);
                            }}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                              isDarkMode 
                                ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20' 
                                : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                            }`}
                          >
                            <Ban className="w-4 h-4" />
                            Cancel Selected
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Period Description */}
                  <div className="mb-6">
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {listFilterMode === 'day' && `All appointments for ${formatDateForDisplay(formatDateToLocalString(calendarViewDate))}`}
                      {listFilterMode === 'week' && `All appointments for the week of ${formatDateForDisplay(formatDateToLocalString(calendarViewDate))}`}
                      {listFilterMode === 'month' && `All appointments for ${calendarViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`}
                    </p>
                    {selectedStatusFilters.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                          Filtered by status:
                        </p>
                        {selectedStatusFilters.map(status => (
                          <span 
                            key={status} 
                            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              status === 'completed' ? 'bg-green-100 text-green-700' : 
                              status === 'confirmed' ? 'bg-sky-100 text-sky-700' : 
                              status === 'no-show' ? 'bg-red-100 text-red-700' : 
                              'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {status}
                          </span>
                        ))}
                      </div>
                    )}
                    {selectedAppointmentIds.size > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                          {selectedAppointmentIds.size} appointment{selectedAppointmentIds.size > 1 ? 's' : ''} selected
                        </p>
                        <button
                          onClick={() => setSelectedAppointmentIds(new Set())}
                          className={`text-xs underline ${isDarkMode ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'}`}
                        >
                          Clear selection
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Results Summary */}
                  <div className={`mb-4 flex items-center justify-between text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <span>
                      Showing <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{getListFilteredAppointments().length}</span> appointment{getListFilteredAppointments().length !== 1 ? 's' : ''}
                    </span>
                    {isSelectionMode && getListFilteredAppointments().length > 0 && (
                      <button
                        onClick={() => {
                          const visibleAppts = getListFilteredAppointments();
                          const cancellableAppts = visibleAppts.filter(apt => apt.status !== 'cancelled' && apt.status !== 'completed');
                          const allSelected = cancellableAppts.length > 0 && cancellableAppts.every(apt => selectedAppointmentIds.has(apt.id));
                          
                          if (allSelected) {
                            setSelectedAppointmentIds(new Set());
                          } else {
                            const newIds = new Set(cancellableAppts.map(apt => apt.id));
                            setSelectedAppointmentIds(newIds);
                          }
                        }}
                        className={`text-xs font-medium ${isDarkMode ? 'text-sky-400 hover:text-sky-300' : 'text-sky-600 hover:text-sky-700'}`}
                      >
                        {getListFilteredAppointments().filter(apt => apt.status !== 'cancelled' && apt.status !== 'completed').every(apt => selectedAppointmentIds.has(apt.id)) && selectedAppointmentIds.size > 0 ? 'Deselect All' : 'Select All'}
                      </button>
                    )}
                  </div>

                  {/* Appointments List */}
                  {getListFilteredAppointments().length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16">
                      <Calendar className={`w-16 h-16 mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                      <p className={`text-lg font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No appointments found</p>
                      <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {appointmentSearchQuery ? (
                          `No appointments matching "${appointmentSearchQuery}"`
                        ) : selectedStatusFilters.length > 0 || selectedServices.length > 0 ? (
                          'No appointments matching your filters'
                        ) : (
                          <>
                            {listFilterMode === 'day' && 'No appointments scheduled for this day'}
                            {listFilterMode === 'week' && 'No appointments scheduled for this week'}
                            {listFilterMode === 'month' && 'No appointments scheduled for this month'}
                          </>
                        )}
                      </p>
                    </div>
                  ) : (
                    <div className={`space-y-${viewDensity === 'compact' ? '1' : viewDensity === 'comfortable' ? '2' : '3'}`}>
                      {getListFilteredAppointments().map((apt) => {
                        const handleLongPressStart = (e: React.MouseEvent | React.TouchEvent) => {
                          if (apt.status === 'cancelled' || apt.status === 'completed') return;
                          
                          e.preventDefault();
                          setLongPressTarget(apt.id);
                          
                          longPressTimerRef.current = window.setTimeout(() => {
                            // Vibrate if available (mobile)
                            if (navigator.vibrate) {
                              navigator.vibrate(50);
                            }
                            setIsSelectionMode(true);
                            const newIds = new Set(selectedAppointmentIds);
                            newIds.add(apt.id);
                            setSelectedAppointmentIds(newIds);
                            setLongPressTarget(null);
                          }, 500); // 500ms long press
                        };

                        const handleLongPressEnd = () => {
                          if (longPressTimerRef.current) {
                            clearTimeout(longPressTimerRef.current);
                            longPressTimerRef.current = null;
                          }
                          setLongPressTarget(null);
                        };

                        return (
                        <div 
                          key={apt.id} 
                          className={`border-l-2 transition-all cursor-pointer active:scale-[0.98] ${
                            viewDensity === 'compact' ? 'p-2' : viewDensity === 'comfortable' ? 'p-2.5 md:p-3' : 'p-3 md:p-4'
                          } ${
                            apt.status === 'confirmed' 
                              ? 'border-l-emerald-500'
                              : apt.status === 'pending'
                              ? 'border-l-amber-500'
                              : apt.status === 'cancelled'
                              ? 'border-l-red-500'
                              : 'border-l-sky-500'
                          } ${
                            isDark 
                              ? (isAbsolute ? 'bg-white/[0.03] hover:bg-white/[0.06]' : 'bg-white/[0.03] hover:bg-white/[0.06]')
                              : 'bg-gray-50 hover:bg-gray-100'
                          } ${selectedAppointmentIds.has(apt.id) ? (isDarkMode ? 'ring-2 ring-sky-500/50' : 'ring-2 ring-sky-400/50') : ''} ${
                            longPressTarget === apt.id ? 'scale-[0.98] opacity-80' : ''
                          }`}
                          onMouseDown={handleLongPressStart}
                          onMouseUp={handleLongPressEnd}
                          onMouseLeave={handleLongPressEnd}
                          onTouchStart={handleLongPressStart}
                          onTouchEnd={handleLongPressEnd}
                          onTouchCancel={handleLongPressEnd}
                          onClick={() => {
                            if (isSelectionMode && apt.status !== 'cancelled' && apt.status !== 'completed') {
                              const newIds = new Set(selectedAppointmentIds);
                              if (newIds.has(apt.id)) {
                                newIds.delete(apt.id);
                              } else {
                                newIds.add(apt.id);
                              }
                              setSelectedAppointmentIds(newIds);
                            } else if (!isSelectionMode) {
                              setSelectedAppointment(apt);
                            }
                          }}
                        >
                          <div className="flex items-center gap-2 md:gap-3">
                            {/* Checkbox - Only show in selection mode */}
                            {isSelectionMode && apt.status !== 'cancelled' && apt.status !== 'completed' && (
                              <div
                                className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                                  selectedAppointmentIds.has(apt.id)
                                    ? (isDarkMode ? 'bg-sky-500 border-sky-500' : 'bg-sky-600 border-sky-600')
                                    : (isDarkMode ? 'border-gray-600' : 'border-gray-400')
                                }`}
                              >
                                {selectedAppointmentIds.has(apt.id) && (
                                  <Check className="w-3 h-3 text-white" />
                                )}
                              </div>
                            )}
                            
                            {/* Avatar - Smaller on mobile */}
                            {apt.clientImage ? (
                              <ImageWithFallback
                                src={apt.clientImage}
                                alt={apt.clientName}
                                className="w-8 h-8 md:w-10 md:h-10 object-cover flex-shrink-0"
                                style={{ borderRadius: '4px' }}
                              />
                            ) : (
                              <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-900 text-white flex items-center justify-center text-xs md:text-sm font-bold flex-shrink-0" style={{ borderRadius: '4px' }}>
                                {apt.clientAvatar || apt.clientName.charAt(0)}
                              </div>
                            )}

                            {/* Info - More compact */}
                            <div className="flex-1 min-w-0">
                              <div className={`font-semibold text-sm md:text-base truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                {apt.clientName}
                              </div>
                              <div className={`text-xs truncate ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                {apt.service}
                              </div>
                              <div className={`flex items-center gap-2 md:gap-3 mt-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 flex-shrink-0" />
                                  <span>{apt.startTime}</span>
                                </div>
                                <div className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                  ${apt.price}
                                </div>
                                {apt.guests && apt.guests.length > 0 && (
                                  <div className="hidden md:flex items-center gap-1">
                                    <Users className="w-3 h-3" />
                                    <span>{apt.guests.length}</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Status Badge */}
                            <div className={`px-2 py-1 text-[10px] font-semibold uppercase tracking-wider flex-shrink-0 ${
                              apt.status === 'confirmed' 
                                ? isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-700'
                                : apt.status === 'pending'
                                ? isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-500/10 text-amber-700'
                                : apt.status === 'cancelled'
                                ? isDark ? 'bg-red-500/20 text-red-400' : 'bg-red-500/10 text-red-700'
                                : isDark ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-500/10 text-sky-700'
                            }`} style={{ borderRadius: '2px' }}>
                              {apt.status}
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex items-center gap-2 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  alert(`Message ${apt.clientName}\n\nThis would open a messaging interface to send a message to ${apt.clientName}.`);
                                }}
                                className={`p-2 rounded-lg transition-all ${
                                  isDarkMode ? 'hover:bg-[#2d3545] text-gray-400 hover:text-[#7dd3fc]' : 'hover:bg-gray-200 text-gray-500 hover:text-sky-600'
                                }`}
                                title="Send message"
                              >
                                <MessageSquare className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setAppointmentsToCancel([apt]);
                                  setShowCancelModal(true);
                                }}
                                className={`p-2 rounded-lg transition-all ${
                                  isDarkMode ? 'hover:bg-red-500/10 text-gray-400 hover:text-red-400' : 'hover:bg-red-50 text-gray-500 hover:text-red-600'
                                }`}
                                title="Cancel appointment"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Appointment Details Panel */}
          <div 
            className={`fixed top-0 right-0 h-screen w-[420px] shadow-2xl flex flex-col z-[100] border-l overflow-hidden duration-300 ease-out ${
              isDarkMode ? 'bg-[#2d3748] border-white/10' : 'bg-white border-gray-200'
            }`}
            style={{
              transform: selectedAppointment 
                ? 'translateX(0)' 
                : 'translateX(100%)',
              transition: 'transform 300ms ease-out'
            }}
          >
            {selectedAppointment && (
              <>
              {/* Close Button - Top Right Corner */}
              <button
                onClick={() => setSelectedAppointment(null)}
                className={`absolute top-4 right-4 z-10 p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
              >
                <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
              </button>

              {/* Client Header Section */}
              <div className={`p-4 pb-3 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <div className="flex flex-col items-center text-center">
                  <div className="mb-1.5">
                    {selectedAppointment.clientImage ? (
                      <ImageWithFallback
                        src={selectedAppointment.clientImage}
                        alt={selectedAppointment.clientName}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-sky-400"
                      />
                    ) : (
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ring-2 ring-sky-400 text-gray-900"
                        style={{ backgroundColor: selectedAppointment.color }}
                      >
                        {selectedAppointment.clientAvatar}
                      </div>
                    )}
                  </div>
                  <h2 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {selectedAppointment.clientName}
                  </h2>
                  <p className={`text-[9px] mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Client since Jan 2025
                  </p>
                  
                  {/* Contact Info */}
                  <div className="mt-2 space-y-1">
                    {selectedAppointment.phone && (
                      <div className={`flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md ${
                        isDarkMode ? 'bg-white/5' : 'bg-gray-100'
                      }`}>
                        <Phone className={`w-3 h-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        <span className={`text-[11px] font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                          {selectedAppointment.phone}
                        </span>
                      </div>
                    )}
                    {selectedAppointment.email && (
                      <div className={`flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md ${
                        isDarkMode ? 'bg-white/5' : 'bg-gray-100'
                      }`}>
                        <Mail className={`w-3 h-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        <span className={`text-[11px] font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                          {selectedAppointment.email}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Details - Scrollable Content */}
              <div className="flex-1 overflow-auto p-4">
                {/* Next Appointment */}
                <div className="mb-4">
                  <div className={`text-[10px] font-semibold uppercase tracking-wider mb-1.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Next Appointment
                  </div>
                  <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {selectedAppointment.service} <span className="font-bold">${selectedAppointment.price}</span> · Today at {selectedAppointment.startTime} - {selectedAppointment.endTime}
                  </div>
                </div>

                {/* AI Tags */}
                <div className="mb-4">
                  <div className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    AI Tags
                  </div>
                  {selectedAppointment.tags && selectedAppointment.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedAppointment.tags.map((tag, idx) => (
                        <div key={idx} className={`px-3 py-1.5 rounded-full border-2 border-sky-400 text-xs font-medium ${
                          isDarkMode ? 'text-sky-400' : 'text-sky-600'
                        }`}>
                          {tag}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No tags yet
                    </div>
                  )}
                </div>

                {/* Provider Notes */}
                <div className="mb-4">
                  <div className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Provider Notes
                  </div>
                  {(selectedAppointment.notes || selectedAppointment.clientNotes) ? (
                    <div className="space-y-2">
                      {selectedAppointment.clientNotes && (
                        <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                          <div className={`text-[10px] mb-1.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            Jan 10, 2026
                          </div>
                          <p className={`text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {selectedAppointment.clientNotes}
                          </p>
                        </div>
                      )}
                      {selectedAppointment.notes && (
                        <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                          <div className={`text-[10px] mb-1.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            Dec 28, 2025
                          </div>
                          <p className={`text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {selectedAppointment.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No notes yet
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className={`grid grid-cols-4 gap-2 p-3 rounded-lg mb-4 ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {getClientAnalytics(selectedAppointment.clientName).totalVisits}
                    </div>
                    <div className={`text-[9px] mt-0.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Visits
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {getClientAnalytics(selectedAppointment.clientName).showRate}%
                    </div>
                    <div className={`text-[9px] mt-0.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Show
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      ${getClientAnalytics(selectedAppointment.clientName).totalSpent}
                    </div>
                    <div className={`text-[9px] mt-0.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Spent
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {getClientAnalytics(selectedAppointment.clientName).cancellationRate}%
                    </div>
                    <div className={`text-[9px] mt-0.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                      Cancel
                    </div>
                  </div>
                </div>

                {/* Guests Section */}
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Guests {selectedAppointment.guests && selectedAppointment.guests.length > 0 && `(${selectedAppointment.guests.length})`}
                  </div>
                  {selectedAppointment.guests && selectedAppointment.guests.length > 0 ? (
                    <div className="space-y-2">
                      {selectedAppointment.guests.map((guest, idx) => (
                        <div key={guest.id} className={`p-2.5 rounded-lg border ${
                          isDarkMode ? 'bg-[#1a1f2e] border-white/10' : 'bg-white border-gray-100'
                        }`}>
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                              isDarkMode ? 'bg-white text-gray-900' : 'bg-gray-600 text-white'
                            }`}>
                              {guest.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className={`text-xs font-semibold truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                {guest.name}
                              </div>
                            </div>
                          </div>
                          <div className="pl-8">
                            <div className={`text-[10px] mb-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>Services:</div>
                            {guest.services.map((service, sIdx) => (
                              <div key={sIdx} className={`flex items-center justify-between text-[10px] mb-0.5 ${
                                isDarkMode ? 'text-gray-400' : 'text-gray-700'
                              }`}>
                                <span>{service.service} {service.quantity > 1 && `(×${service.quantity})`}</span>
                                <span className="font-medium">${(service.price * service.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div className={`flex items-center justify-between text-[10px] font-semibold mt-1.5 pt-1.5 border-t ${
                              isDarkMode ? 'text-gray-300 border-white/10' : 'text-gray-700 border-gray-100'
                            }`}>
                              <span>Total: {guest.services.reduce((sum, s) => sum + (s.duration * s.quantity), 0)} min</span>
                              <span>${guest.services.reduce((sum, s) => sum + (s.price * s.quantity), 0).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No guests added
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 space-y-1.5">
                <button 
                  onClick={() => {
                    setEditingNotes(selectedAppointment.clientNotes || '');
                    setShowNotesModal(true);
                  }}
                  className="w-full px-3 py-2 bg-sky-400 text-white rounded-lg hover:bg-sky-500 transition-all duration-200 font-medium text-xs"
                >
                  Add Note
                </button>
                <button 
                  onClick={() => {
                    if (selectedAppointment.phone) {
                      window.open(`sms:${selectedAppointment.phone}`, '_blank');
                    }
                  }}
                  className={`w-full px-3 py-2 rounded-lg transition-all duration-200 font-medium text-xs ${
                    isDarkMode ? 'bg-[#1a1f2e] text-white border border-white/10 hover:bg-[#1f2535]' : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Message Client
                </button>
                <button 
                  onClick={() => setShowCancelConfirm(true)}
                  className={`w-full px-3 py-2 border rounded-lg transition-all duration-200 font-medium text-xs ${
                    isDarkMode 
                      ? 'border-white/10 text-gray-300 hover:bg-white/5 hover:border-white/20' 
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  Cancel Appointment
                </button>
              </div>
              </>
            )}
          </div>

          {/* Create Appointment Side Panel */}
          <div 
            className={`fixed top-0 right-0 h-screen w-[420px] shadow-2xl flex flex-col z-[100] border-l overflow-hidden duration-300 ease-out ${
              isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#252a38] border-white/10') : 'bg-white border-gray-200'
            }`}
            style={{
              transform: showCreateAppointment 
                ? 'translateX(0)' 
                : 'translateX(100%)',
              transition: 'transform 300ms ease-out'
            }}
          >
            {showCreateAppointment && (
              <>
              {/* Browser Tab Style Header */}
              <div className={`px-4 pt-3 pb-2 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="flex items-center gap-2">
                  {/* Mobile Back Button */}
                  <button
                    onClick={() => {
                      if (hasCreateAppointmentChanges()) {
                        setDiscardAction('appointment');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowCreateAppointment(false);
                        // Reset preview state when closing modal
                        setViewingRecommendation(null);
                        setIsPreviewMode(false);
                        setPreviewOriginalDate(null);
                        setRecommendationFeedback(null);
                        isManuallyViewingGap.current = false;
                      }
                    }}
                    className={`md:hidden p-1.5 -ml-1 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                  </button>

                  <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>New Appointment</span>
                  
                  {/* Desktop Close Button */}
                  <button
                    onClick={() => {
                      if (hasCreateAppointmentChanges()) {
                        setDiscardAction('appointment');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowCreateAppointment(false);
                        // Reset preview state when closing modal
                        setViewingRecommendation(null);
                        setIsPreviewMode(false);
                        setPreviewOriginalDate(null);
                        setRecommendationFeedback(null);
                        isManuallyViewingGap.current = false;
                      }
                    }}
                    className={`hidden md:block ml-auto p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <X className={`w-3.5 h-3.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className={`px-5 pt-3 border-b ${isDark ? (isAbsolute ? 'border-white/10 bg-black' : 'border-white/10 bg-[#252a38]') : 'border-gray-200 bg-white'}`}>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveTab('client')}
                    className={`flex-1 px-4 py-2.5 text-sm font-medium transition-all duration-200 border-b-2 ${
                      activeTab === 'client'
                        ? (isDarkMode ? 'border-white text-white' : 'border-gray-900 text-gray-900')
                        : (isDarkMode ? 'border-transparent text-gray-400 hover:text-gray-300' : 'border-transparent text-gray-500 hover:text-gray-700')
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <User className="w-4 h-4" />
                      Client
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('guests')}
                    className={`flex-1 px-4 py-2.5 text-sm font-medium transition-all duration-200 border-b-2 relative ${
                      activeTab === 'guests'
                        ? (isDarkMode ? 'border-white text-white' : 'border-gray-900 text-gray-900')
                        : (isDarkMode ? 'border-transparent text-gray-400 hover:text-gray-300' : 'border-transparent text-gray-500 hover:text-gray-700')
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Users className="w-4 h-4" />
                      Guests
                      {createFormData.guests.length > 0 && (
                        <span className="px-1.5 py-0.5 bg-sky-400 text-white text-xs rounded-full font-bold min-w-[20px] text-center">
                          {createFormData.guests.length}
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Form - Scrollable */}
              <div className="flex-1 overflow-auto px-5 py-4">
                {/* Split Appointment Suggestions Banner */}
                {splitSuggestions && splitSuggestions.length >= 2 && createFormData.guests.length > 0 && (
                  <div className={`mb-4 p-4 rounded-lg border-2 ${isDarkMode ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-400/30' : 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200'}`}>
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${isDarkMode ? 'bg-purple-500/20' : 'bg-purple-100'}`}>
                        <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          Split Appointment Available
                        </div>
                        <div className={`text-xs mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          No single gap fits all services, but {splitSuggestions.length} smaller gaps are available. Preview of split appointments:
                        </div>
                        <div className="space-y-2">
                          {(() => {
                            // Calculate who goes where
                            const people: Array<{name: string; duration: number}> = [];
                            const mainDur = calculateTotalDuration(serviceCart);
                            if (mainDur > 0) people.push({name: createFormData.clientName, duration: mainDur});
                            createFormData.guests.forEach(g => {
                              const gDur = g.services.reduce((sum, s) => sum + (s.duration * s.quantity), 0);
                              if (gDur > 0) people.push({name: g.name, duration: gDur});
                            });
                            
                            people.sort((a, b) => b.duration - a.duration);
                            const sortedGaps = [...splitSuggestions].sort((a, b) => a.durationMinutes - b.durationMinutes);
                            const usedGaps = new Set<number>();
                            
                            return people.map((person, idx) => {
                              const gapIdx = sortedGaps.findIndex((g, i) => !usedGaps.has(i) && g.durationMinutes >= person.duration);
                              if (gapIdx === -1) return null;
                              usedGaps.add(gapIdx);
                              const gap = sortedGaps[gapIdx];
                              
                              const time24To12 = (time24: string) => {
                                const [hours, minutes] = time24.split(':').map(Number);
                                const period = hours >= 12 ? 'PM' : 'AM';
                                const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                                return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                              };
                              
                              return (
                                <div key={idx} className={`flex items-center justify-between p-2.5 rounded ${isDarkMode ? 'bg-white/5' : 'bg-white/60'}`}>
                                  <div className="flex-1 min-w-0">
                                    <div className={`text-xs font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                      {person.name}
                                    </div>
                                    <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                      {time24To12(gap.startTime)} ({person.duration} min)
                                    </div>
                                  </div>
                                  <div className={`text-xs font-medium ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                                    Gap {sortedGaps.indexOf(gap) + 1}
                                  </div>
                                </div>
                              );
                            });
                          })()}
                        </div>
                        <div className={`mt-3 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          💡 Tip: Create separate appointments for each person to fit them into these gaps
                        </div>
                        <button
                          onClick={handleSplitAppointments}
                          className={`mt-3 w-full px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm ${
                            isDarkMode 
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 hover:shadow-md' 
                              : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 hover:shadow-md'
                          }`}
                        >
                          Auto-Split into {(serviceCart.length > 0 ? 1 : 0) + createFormData.guests.length} Appointments
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'client' ? (
                <div className="max-w-sm mx-auto space-y-4">
                {/* Client Search */}
                <div className="relative">
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Client *</label>
                  <div className="relative">
                    <Search className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                    <input
                      type="text"
                      value={clientSearchQuery}
                      onChange={(e) => {
                        setClientSearchQuery(e.target.value);
                        setShowClientDropdown(true);
                        setCreateFormData({...createFormData, clientName: e.target.value});
                        setValidationErrors({...validationErrors, clientName: false});
                      }}
                      onFocus={() => setShowClientDropdown(true)}
                      placeholder="Search @username or name"
                      className={`w-full pl-9 pr-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all ${
                        isDark 
                          ? (isAbsolute 
                              ? `bg-black text-white placeholder:text-gray-500 ${validationErrors.clientName ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 focus:border-white focus:ring-white'}` 
                              : `bg-[#343949] text-white placeholder:text-gray-500 ${validationErrors.clientName ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 focus:border-white focus:ring-white'}`)
                          : `bg-white text-gray-900 ${validationErrors.clientName ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-400' : 'border-gray-300 focus:border-black focus:ring-black'}`
                      }`}
                    />
                  </div>
                  {showClientDropdown && filteredClients.length > 0 && (
                    <div className={`absolute top-full left-0 right-0 mt-1.5 rounded-lg shadow-lg max-h-56 overflow-y-auto z-20 ${isDarkMode ? 'bg-[#2f3442] border border-white/10' : 'bg-white border border-gray-200'}`}>
                      {filteredClients.map(client => {
                        const existingClientAppointment = appointmentsState.find(apt => apt.clientName === client.name);
                        
                        return (
                          <button
                            key={client.id}
                            onClick={() => {
                              setClientSearchQuery(client.name);
                              
                              setCreateFormData({
                                ...createFormData,
                                clientName: client.name,
                                phone: client.phone,
                                email: client.email,
                                clientImage: existingClientAppointment?.clientImage,
                                clientAvatar: existingClientAppointment?.clientAvatar
                              });
                              setShowClientDropdown(false);
                            }}
                            className={`w-full px-3 py-2.5 text-left flex items-center gap-2.5 border-b last:border-0 ${isDarkMode ? 'hover:bg-white/5 border-white/10' : 'hover:bg-gray-50 border-gray-200'}`}
                          >
                            {existingClientAppointment?.clientImage ? (
                              <ImageWithFallback
                                src={existingClientAppointment.clientImage}
                                alt={client.name}
                                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                              />
                            ) : existingClientAppointment?.clientAvatar ? (
                              <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                {existingClientAppointment.clientAvatar}
                              </div>
                            ) : (
                              <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                {client.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                              </div>
                            )}
                            
                            <div className="flex-1">
                              <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</div>
                              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{client.username}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Services Cart */}
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Services *</label>
                  
                  {/* Cart Items */}
                  {serviceCart.length > 0 && (
                    <div className="space-y-1.5 mb-2">
                      {serviceCart.map((item) => (
                        <div key={item.id} className="relative">
                          <div 
                            onClick={() => {
                              if (editingServiceId === item.id && showServiceDropdown) {
                                // Close if clicking on the same item
                                setShowServiceDropdown(false);
                                setEditingServiceId(null);
                              } else {
                                // Open/switch to this item
                                setEditingServiceId(item.id);
                                setShowServiceDropdown(true);
                              }
                            }}
                            className={`flex items-center gap-2 border rounded-md px-2.5 py-2 group hover:shadow-sm transition-all cursor-pointer ${isDarkMode ? 'bg-[#2f3442] border-white/10 hover:border-sky-400' : 'bg-white border-gray-200 hover:border-sky-300'}`}
                          >
                            <div className="flex-1 min-w-0">
                              <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{item.service}</div>
                              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>${item.price.toFixed(2)}</div>
                            </div>
                            
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setServiceCart(prev => prev.filter(i => i.id !== item.id));
                              }}
                              className={`w-6 h-6 flex items-center justify-center rounded transition-colors opacity-0 group-hover:opacity-100 ${isDarkMode ? 'hover:bg-red-500/20 text-gray-400 hover:text-red-400' : 'hover:bg-red-50 text-gray-400 hover:text-red-500'}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          {/* Dropdown for this specific item */}
                          {showServiceDropdown && editingServiceId === item.id && (
                            <div 
                              ref={serviceDropdownRef}
                              className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-80 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}
                            >
                              <div className="p-1.5 space-y-0.5">
                                {serviceOptions.map(option => {
                                  const editingItem = editingServiceId ? serviceCart.find(i => i.id === editingServiceId) : null;
                                  const isHighlighted = editingItem?.service === option.label;
                                  return (
                                    <button
                                      key={option.value}
                                      type="button"
                                      onClick={() => {
                                        if (editingServiceId) {
                                          setServiceCart(prev => prev.map(i => 
                                            i.id === editingServiceId 
                                              ? {
                                                  id: `${option.value}-${Date.now()}`,
                                                  service: option.label,
                                                  price: parseFloat(option.price || '0'),
                                                  quantity: 1,
                                                  duration: option.duration || 30
                                                }
                                              : i
                                          ));
                                        }
                                        setShowServiceDropdown(false);
                                        setEditingServiceId(null);
                                        setValidationErrors({...validationErrors, service: false});
                                      }}
                                      className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 flex items-center justify-between group border ${
                                        isHighlighted 
                                          ? isDarkMode 
                                            ? 'bg-sky-500/20 border-sky-400' 
                                            : 'bg-sky-50 border-sky-300'
                                          : `border-transparent ${isDarkMode ? 'hover:bg-white/5 hover:border-white/10' : 'hover:bg-gray-50 hover:border-gray-300'}`
                                      }`}
                                    >
                                      <div className="flex-1">
                                        <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                          {option.label}
                                        </div>
                                        {option.price && (
                                          <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                            ${option.price}
                                          </div>
                                        )}
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Add Service Dropdown */}
                  <div ref={addServiceContainerRef} className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingServiceId(null);
                        setShowServiceDropdown(!showServiceDropdown);
                      }}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm text-left flex items-center justify-between transition-all ${
                        isDark
                          ? (isAbsolute 
                              ? `bg-black text-white ${validationErrors.service ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`
                              : `bg-[#343949] text-white ${validationErrors.service ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`)
                          : `bg-white text-gray-900 ${validationErrors.service ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-400' : 'border-gray-300 hover:border-gray-400 focus:border-black focus:ring-black'}`
                      }`}
                    >
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>+ Add service</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isDarkMode ? 'text-gray-400' : 'text-gray-400'} ${showServiceDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {showServiceDropdown && !editingServiceId && (
                      <div 
                        className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-80 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}
                      >
                        <div className="p-1.5 space-y-0.5">
                          {serviceOptions.map(option => {
                            return (
                              <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                  // Check if service already exists in cart
                                  const existingItem = serviceCart.find(item => item.service === option.label);
                                  if (!existingItem) {
                                    // Add new service only if it doesn't exist
                                    setServiceCart(prev => [...prev, {
                                      id: `${option.value}-${Date.now()}`,
                                      service: option.label,
                                      price: parseFloat(option.price || '0'),
                                      quantity: 1,
                                      duration: option.duration || 30
                                    }]);
                                  }
                                  setShowServiceDropdown(false);
                                  setEditingServiceId(null);
                                  setValidationErrors({...validationErrors, service: false});
                                }}
                                className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 flex items-center justify-between group border border-transparent ${isDarkMode ? 'hover:bg-white/5 hover:border-white/10' : 'hover:bg-gray-50 hover:border-gray-300'}`}
                              >
                                <div className="flex-1">
                                  <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                    {option.label}
                                  </div>
                                  {option.price && (
                                    <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                      ${option.price}
                                    </div>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Smart Gap Recommendations - positioned after service selection */}
                {serviceCart.length > 0 && (smartGapRecommendations.globalEarliest || smartGapRecommendations.currentDateEarliest || smartGapRecommendations.nextAvailable) && (
                  <div className={`mb-4 p-4 rounded-xl border transition-all duration-300 ${isDarkMode ? 'bg-[#1F2937]/80 border-gray-700/40 backdrop-blur-sm' : 'bg-white/90 border-gray-200/60 backdrop-blur-sm'}`}>
                    <div className="mb-4">
                      <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Smart Gap Finder
                      </div>
                      <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Available time slots based on your selections
                      </div>
                    </div>

                    {/* Inline Feedback Banner */}
                    {recommendationFeedback && (
                      <div className={`mb-3 px-3 py-2 rounded-lg flex items-center gap-2 text-xs animate-in fade-in slide-in-from-top-2 duration-300 ${
                        isDarkMode ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20' : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        <Info className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="font-medium">{recommendationFeedback}</span>
                      </div>
                    )}

                    <div className="space-y-2.5">
                      {/* Option 1: Earliest Available (from now) */}
                      {smartGapRecommendations.globalEarliest && viewingRecommendation !== 'currentDateEarliest' && (() => {
                        const { date, gap } = smartGapRecommendations.globalEarliest;
                        const time24To12 = (time24: string) => {
                          const [hours, minutes] = time24.split(':').map(Number);
                          const period = hours >= 12 ? 'PM' : 'AM';
                          const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                          return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                        };
                        const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                        const isViewing = viewingRecommendation === 'globalEarliest';

                        return (
                          <div className={`group p-4 rounded-xl border transition-all duration-300 ${
                            isViewing
                              ? isDarkMode
                                ? 'bg-emerald-500/10 border-emerald-500/40 ring-2 ring-emerald-500/20 shadow-lg shadow-emerald-500/10'
                                : 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-300/50 shadow-lg shadow-emerald-500/20'
                              : isDarkMode 
                                ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05] hover:border-emerald-500/30' 
                                : 'bg-white/50 border-gray-200 hover:bg-white hover:border-emerald-300'
                          }`}>
                            <div className="flex items-start justify-between mb-2.5">
                              <div className="flex-1">
                                <div className={`text-xs font-semibold mb-1 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                                  Earliest Available
                                </div>
                                <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                  <Calendar className="w-3 h-3" />
                                  <span className="font-medium">{dateStr}</span>
                                  <span className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
                                  <span>{time24To12(gap.startTime)}</span>
                                </div>
                                <div className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                  Next opening from now
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  if (isViewing) {
                                    // If already viewing, stop preview
                                    handleReturnToOriginal();
                                  } else {
                                    // Start preview
                                    handleViewGap(date, gap, 'globalEarliest', 'Earliest Available');
                                  }
                                }}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 backdrop-blur-sm ${
                                  isViewing
                                    ? isDarkMode
                                      ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/40 hover:border-red-500/50 active:scale-95'
                                      : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-300 hover:border-red-400 active:scale-95'
                                    : isDarkMode 
                                      ? 'bg-white/[0.05] text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/30 active:scale-95' 
                                      : 'bg-white/60 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 border border-gray-200/50 hover:border-emerald-300 active:scale-95'
                                }`}
                              >
                                {isViewing ? (
                                  <>
                                    <X className="w-3.5 h-3.5" />
                                    Stop Preview
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-3.5 h-3.5" />
                                    Preview
                                  </>
                                )}
                              </button>
                              <button
                                onClick={() => {
                                  handleAcceptGap(date, gap);
                                  setCalendarViewDate(new Date(date));
                                }}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm ${
                                  isDarkMode 
                                    ? 'bg-emerald-500/90 text-white hover:bg-emerald-500 hover:shadow-emerald-500/20 active:scale-95' 
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-600/20 active:scale-95'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                Book This Slot
                              </button>
                            </div>
                          </div>
                        );
                      })()}

                      {/* Option 2: Best for selected date */}
                      {smartGapRecommendations.currentDateEarliest && viewingRecommendation !== 'globalEarliest' && (() => {
                        const gap = smartGapRecommendations.currentDateEarliest;
                        
                        const time24To12 = (time24: string) => {
                          const [hours, minutes] = time24.split(':').map(Number);
                          const period = hours >= 12 ? 'PM' : 'AM';
                          const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                          return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                        };
                        const dateStr = calendarViewDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                        const isViewing = viewingRecommendation === 'currentDateEarliest';
                        const isMuted = viewingRecommendation === 'globalEarliest';

                        return (
                          <div className={`group transition-all duration-500 ${
                            isMuted ? 'opacity-40' : 'opacity-100'
                          }`}>
                            <div className={`p-4 rounded-xl border transition-all duration-300 ${
                              isViewing
                                ? isDarkMode
                                  ? 'bg-sky-500/10 border-sky-500/40 ring-2 ring-sky-500/20 shadow-lg shadow-sky-500/10'
                                  : 'bg-sky-50 border-sky-400 ring-2 ring-sky-300/50 shadow-lg shadow-sky-500/20'
                                : isDarkMode 
                                  ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05] hover:border-sky-500/30' 
                                  : 'bg-white/50 border-gray-200 hover:bg-white hover:border-sky-300'
                            }`}>
                            <div className="flex items-start justify-between mb-2.5">
                                <div className="flex-1">
                                  <div className={`text-xs font-semibold mb-1 ${isDarkMode ? 'text-sky-400' : 'text-sky-600'}`}>
                                    Best for selected date
                                  </div>
                                  <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    <Calendar className="w-3 h-3" />
                                    <span className="font-medium">{dateStr}</span>
                                    <span className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
                                    <span>{time24To12(gap.startTime)}</span>
                                  </div>
                                  <div className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                    Optimized for this day
                                  </div>
                                </div>
                              </div>
                              {!isMuted && (
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => {
                                      if (isViewing) {
                                        // If already viewing, stop preview
                                        handleReturnToOriginal();
                                      } else {
                                        // Start preview
                                        handleViewGap(calendarViewDate, gap, 'currentDateEarliest', `Best for ${dateStr}`);
                                      }
                                    }}
                                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 backdrop-blur-sm ${
                                      isViewing
                                        ? isDarkMode
                                          ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/40 hover:border-red-500/50 active:scale-95'
                                          : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-300 hover:border-red-400 active:scale-95'
                                        : isDarkMode 
                                          ? 'bg-white/[0.05] text-gray-300 hover:bg-sky-500/10 hover:text-sky-300 border border-white/10 hover:border-sky-500/30 active:scale-95' 
                                          : 'bg-white/60 text-gray-700 hover:bg-sky-50 hover:text-sky-700 border border-gray-200/50 hover:border-sky-300 active:scale-95'
                                    }`}
                                  >
                                    {isViewing ? (
                                      <>
                                        <X className="w-3.5 h-3.5" />
                                        Stop Preview
                                      </>
                                    ) : (
                                      <>
                                        <Eye className="w-3.5 h-3.5" />
                                        Preview
                                      </>
                                    )}
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleAcceptGap(calendarViewDate, gap);
                                    }}
                                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm ${
                                      isDarkMode 
                                        ? 'bg-sky-500/90 text-white hover:bg-sky-500 hover:shadow-sky-500/20 active:scale-95' 
                                      : 'bg-sky-600 text-white hover:bg-sky-700 hover:shadow-sky-600/20 active:scale-95'
                                    }`}
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                    Book This Slot
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })()}

                      {/* Option 3: Next Available (fallback) */}
                      {smartGapRecommendations.nextAvailable && (() => {
                        const { date, gap } = smartGapRecommendations.nextAvailable;

                        const time24To12 = (time24: string) => {
                          const [hours, minutes] = time24.split(':').map(Number);
                          const period = hours >= 12 ? 'PM' : 'AM';
                          const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                          return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                        };
                        const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

                        return (
                          <div className={`group p-4 rounded-xl border transition-all duration-300 ${
                            isDarkMode 
                              ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05] hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5' 
                              : 'bg-white/50 border-gray-200 hover:bg-white hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/10'
                          }`}>
                            <div className="flex items-start justify-between mb-2.5">
                              <div className="flex-1">
                                <div className={`text-xs font-semibold mb-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                                  Next Available
                                </div>
                                <div className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                  <Calendar className="w-3 h-3" />
                                  <span className="font-medium">{dateStr}</span>
                                  <span className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>•</span>
                                  <span>{time24To12(gap.startTime)}</span>
                                </div>
                                <div className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                  Alternative option
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleViewGap(date, gap)}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 backdrop-blur-sm ${
                                  isDarkMode 
                                    ? 'bg-white/[0.05] text-gray-300 hover:bg-purple-500/10 hover:text-purple-300 border border-white/10 hover:border-purple-500/30 active:scale-95' 
                                    : 'bg-white/60 text-gray-700 hover:bg-purple-50 hover:text-purple-700 border border-gray-200/50 hover:border-purple-300 active:scale-95'
                                }`}
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Preview
                              </button>
                              <button
                                onClick={() => {
                                  handleAcceptGap(date, gap);
                                  setCalendarViewDate(new Date(date));
                                }}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm ${
                                  isDarkMode 
                                    ? 'bg-purple-500/90 text-white hover:bg-purple-500 hover:shadow-purple-500/20 active:scale-95' 
                                    : 'bg-purple-600 text-white hover:bg-purple-700 hover:shadow-purple-600/20 active:scale-95'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                Book This Slot
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}

                {/* Date */}
                <div className="relative">
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date *</label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateDateDropdown(!showCreateDateDropdown);
                      if (!showCreateDateDropdown) {
                        // Initialize calendar month to the selected date or today
                        const initDate = createFormData.date
                          ? (() => {
                              const [y, m, d] = createFormData.date.split('-').map(Number);
                              return new Date(y, m - 1, d);
                            })()
                          : new Date();
                        setCreateDateCalendarMonth(initDate);
                      }
                    }}
                    onBlur={() => setTimeout(() => setShowCreateDateDropdown(false), 200)}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-xs text-left flex items-center justify-between transition-all ${
                      isDark
                        ? (isAbsolute 
                            ? `bg-black text-white ${validationErrors.date ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`
                            : `bg-[#343949] text-white ${validationErrors.date ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`)
                        : `bg-white text-gray-900 ${validationErrors.date ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-400' : 'border-gray-300 hover:border-gray-400 focus:border-black focus:ring-black'}`
                    }`}
                  >
                    <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                      {formatDateForDisplay(formatDateToLocalString(calendarViewDate))}
                    </span>
                    <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  </button>

                  {/* Calendar Dropdown */}
                  {showCreateDateDropdown && (
                    <div className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg z-20 p-3 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                      {/* Calendar Header */}
                      <div className="flex items-center justify-between mb-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCreateDateCalendarMonth(new Date(createDateCalendarMonth.getFullYear(), createDateCalendarMonth.getMonth() - 1, 1));
                          }}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                        >
                          <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                        </button>
                        <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {createDateCalendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCreateDateCalendarMonth(new Date(createDateCalendarMonth.getFullYear(), createDateCalendarMonth.getMonth() + 1, 1));
                          }}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                        >
                          <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                        </button>
                      </div>

                      {/* Weekday Headers */}
                      <div className="grid grid-cols-7 gap-1 mb-1">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                          <div key={day} className={`text-center text-xs font-medium py-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {day}
                          </div>
                        ))}
                      </div>

                      {/* Calendar Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {generateDateDropdownCalendar(createDateCalendarMonth).map((dayObj, idx) => {
                          const localDateStr = formatDateToLocalString(dayObj.date);
                          const isSelected = createFormData.date === localDateStr;
                          const isToday = isSameDay(dayObj.date, new Date());
                          
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const dateStr = formatDateToLocalString(dayObj.date);
                                setCreateFormData({...createFormData, date: dateStr});
                                setValidationErrors({...validationErrors, date: false});
                                setShowCreateDateDropdown(false);
                              }}
                              className={`
                                aspect-square flex items-center justify-center rounded-lg text-sm transition-all
                                ${isDarkMode 
                                  ? `${!dayObj.isCurrentMonth ? 'text-gray-600' : 'text-gray-200'}
                                     ${isSelected ? 'bg-white text-gray-900 font-bold shadow-md' : ''}
                                     ${!isSelected && isToday ? 'bg-sky-500/20 text-sky-400 font-semibold' : ''}
                                     ${!isSelected && !isToday && dayObj.isCurrentMonth ? 'hover:bg-white/10' : ''}
                                     ${!isSelected && !isToday && !dayObj.isCurrentMonth ? 'hover:bg-white/5' : ''}`
                                  : `${!dayObj.isCurrentMonth ? 'text-gray-300' : 'text-gray-900'}
                                     ${isSelected ? 'bg-gray-900 text-white font-bold shadow-md' : ''}
                                     ${!isSelected && isToday ? 'bg-sky-50 text-sky-600 font-semibold' : ''}
                                     ${!isSelected && !isToday && dayObj.isCurrentMonth ? 'hover:bg-gray-100' : ''}
                                     ${!isSelected && !isToday && !dayObj.isCurrentMonth ? 'hover:bg-gray-50' : ''}`
                                }
                              `}
                            >
                              {dayObj.day}
                            </button>
                          );
                        })}
                      </div>

                      {/* Today Button */}
                      <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            const today = new Date();
                            const dateStr = today.toISOString().split('T')[0];
                            setCreateFormData({...createFormData, date: dateStr});
                            setValidationErrors({...validationErrors, date: false});
                            setCreateDateCalendarMonth(today);
                            setShowCreateDateDropdown(false);
                          }}
                          className={`w-full py-2 text-sm font-medium rounded-lg transition-colors ${isDarkMode ? 'text-sky-400 hover:bg-sky-500/10' : 'text-sky-600 hover:bg-sky-50'}`}
                        >
                          Today
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Recommended Gap Message */}
                {isUsingRecommendedGap && (
                  <div className={`flex items-center gap-2 px-3 py-2 border rounded-lg ${isDarkMode ? 'bg-sky-500/10 border-sky-500/30' : 'bg-sky-50 border-sky-200'}`}>
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-sky-400' : 'text-sky-500'}`} />
                    <p className={`text-xs font-medium ${isDarkMode ? 'text-sky-300' : 'text-sky-700'}`}>
                      Using recommended time slot based on your selections
                    </p>
                  </div>
                )}

                {/* Time Slots */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Start Time */}
                  <div className="relative">
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Start Time *</label>
                    <input
                      type="text"
                      value={startTimeSearch || (createFormData.startTime ? allTimeSlots.find(t => t.value === createFormData.startTime)?.label || createFormData.startTime : '')}
                      onChange={(e) => {
                        setStartTimeSearch(e.target.value);
                        setShowStartTimeDropdown(true);
                      }}
                      onFocus={() => setShowStartTimeDropdown(true)}
                      onBlur={() => setTimeout(() => setShowStartTimeDropdown(false), 200)}
                      placeholder="Select time"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                        isDark
                          ? (isAbsolute 
                              ? `bg-black text-white placeholder:text-gray-500 ${validationErrors.startTime ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`
                              : `bg-[#343949] text-white placeholder:text-gray-500 ${validationErrors.startTime ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`)
                          : `bg-white text-gray-900 ${validationErrors.startTime ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-400' : 'border-gray-300 hover:border-gray-400 focus:border-black focus:ring-black'}`
                      }`}
                    />
                    {showStartTimeDropdown && (
                      <div ref={startTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                        <div className="p-1.5 space-y-0.5">
                          {getAvailableTimeSlots(createFormData.date)
                            .filter(slot => 
                              !startTimeSearch || 
                              slot.label.toLowerCase().includes(startTimeSearch.toLowerCase()) ||
                              slot.value.includes(startTimeSearch)
                            )
                            .map(slot => {
                              const isSelected = createFormData.startTime === slot.value;
                              return (
                                <button
                                  key={slot.value}
                                  type="button"
                                  data-time={slot.value}
                                  onClick={() => {
                                    setCreateFormData({...createFormData, startTime: slot.value});
                                    setStartTimeSearch('');
                                    setShowStartTimeDropdown(false);
                                    setValidationErrors({...validationErrors, startTime: false});
                                  }}
                                  className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm border ${
                                    isDarkMode
                                      ? `${isSelected ? 'bg-white/10 border-white/20 text-white font-semibold' : 'hover:bg-white/5 border-transparent hover:border-white/10 text-gray-200'}`
                                      : `${isSelected ? 'bg-gray-100 border-gray-300 text-gray-900 font-semibold' : 'hover:bg-gray-50 border-transparent hover:border-gray-300'}`
                                  }`}
                                >
                                  {slot.label}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* End Time */}
                  <div className="relative">
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>End Time *</label>
                    <input
                      type="text"
                      value={endTimeSearch || (createFormData.endTime ? allTimeSlots.find(t => t.value === createFormData.endTime)?.label || createFormData.endTime : '')}
                      onChange={(e) => {
                        setEndTimeSearch(e.target.value);
                        setShowEndTimeDropdown(true);
                      }}
                      onFocus={() => setShowEndTimeDropdown(true)}
                      onBlur={() => setTimeout(() => setShowEndTimeDropdown(false), 200)}
                      placeholder="Select time"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                        isDark
                          ? (isAbsolute 
                              ? `bg-black text-white placeholder:text-gray-500 ${validationErrors.endTime ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`
                              : `bg-[#343949] text-white placeholder:text-gray-500 ${validationErrors.endTime ? 'border-red-400 focus:border-red-500 focus:ring-red-400' : 'border-white/20 hover:border-white/30 focus:border-white focus:ring-white'}`)
                          : `bg-white text-gray-900 ${validationErrors.endTime ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-400' : 'border-gray-300 hover:border-gray-400 focus:border-black focus:ring-black'}`
                      }`}
                    />
                    {showEndTimeDropdown && (
                      <div ref={endTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                        <div className="p-1.5 space-y-0.5">
                          {getAvailableTimeSlots(createFormData.date)
                            .filter(slot => 
                              !endTimeSearch || 
                              slot.label.toLowerCase().includes(endTimeSearch.toLowerCase()) ||
                              slot.value.includes(endTimeSearch)
                            )
                            .map(slot => {
                              const isSelected = createFormData.endTime === slot.value;
                              return (
                                <button
                                  key={slot.value}
                                  type="button"
                                  data-time={slot.value}
                                  onClick={() => {
                                    setCreateFormData({...createFormData, endTime: slot.value});
                                    setEndTimeSearch('');
                                    setShowEndTimeDropdown(false);
                                    setValidationErrors({...validationErrors, endTime: false});
                                  }}
                                  className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm border ${
                                    isDarkMode
                                      ? `${isSelected ? 'bg-white/10 border-white/20 text-white font-semibold' : 'hover:bg-white/5 border-transparent hover:border-white/10 text-gray-200'}`
                                      : `${isSelected ? 'bg-gray-100 border-gray-300 text-gray-900 font-semibold' : 'hover:bg-gray-50 border-transparent hover:border-gray-300'}`
                                  }`}
                                >
                                  {slot.label}
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Collapsible Section: Contact Details */}
                <div className={`border rounded-lg overflow-hidden shadow-sm ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => setShowContactDetails(!showContactDetails)}
                    className={`w-full px-4 py-2.5 transition-all flex items-center justify-between ${isDark ? (isAbsolute ? 'bg-black/50 hover:bg-black/70 border border-white/10' : 'bg-[#404555] hover:bg-[#464b5c]') : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center gap-2">
                      <Phone className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Contact Details</span>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>(optional)</span>
                      {(createFormData.phone || createFormData.email) && !showContactDetails && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs rounded font-medium ${isDarkMode ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-sky-600'}`}>✓</span>
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${showContactDetails ? 'rotate-180' : ''}`} />
                  </button>
                  {showContactDetails && (
                    <div className={`p-4 space-y-4 ${isDark ? (isAbsolute ? 'bg-black/30 border-t border-white/10' : 'bg-[#464b5c]') : 'bg-white'}`}>
                      <div>
                        <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Phone</label>
                        <input
                          type="tel"
                          value={createFormData.phone}
                          onChange={(e) => setCreateFormData({...createFormData, phone: e.target.value})}
                          placeholder="(555) 123-4567"
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all ${isDarkMode ? 'bg-[#404555] text-white placeholder:text-gray-500 border-white/20 focus:border-white focus:ring-white' : 'bg-white text-gray-900 border-gray-300 focus:border-black focus:ring-black'}`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
                        <input
                          type="email"
                          value={createFormData.email}
                          onChange={(e) => setCreateFormData({...createFormData, email: e.target.value})}
                          placeholder="email@example.com"
                          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all ${isDarkMode ? 'bg-[#404555] text-white placeholder:text-gray-500 border-white/20 focus:border-white focus:ring-white' : 'bg-white text-gray-900 border-gray-300 focus:border-black focus:ring-black'}`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Collapsible Section: Notes */}
                <div className={`border rounded-lg overflow-hidden shadow-sm ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                  <button
                    type="button"
                    onClick={() => setShowNotes(!showNotes)}
                    className={`w-full px-4 py-2.5 transition-all flex items-center justify-between ${isDark ? (isAbsolute ? 'bg-black/50 hover:bg-black/70 border border-white/10' : 'bg-[#404555] hover:bg-[#464b5c]') : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center gap-2">
                      <FileText className={`w-4 h-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                      <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Additional Notes</span>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>(optional)</span>
                      {createFormData.notes && !showNotes && (
                        <span className={`ml-1 px-1.5 py-0.5 text-xs rounded font-medium ${isDarkMode ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-sky-600'}`}>✓</span>
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} ${showNotes ? 'rotate-180' : ''}`} />
                  </button>
                  {showNotes && (
                    <div className={`p-4 ${isDark ? (isAbsolute ? 'bg-black/30 border-t border-white/10' : 'bg-[#464b5c]') : 'bg-white'}`}>
                      <textarea
                        value={createFormData.notes}
                        onChange={(e) => setCreateFormData({...createFormData, notes: e.target.value})}
                        placeholder="Add appointment notes..."
                        rows={3}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all resize-none ${isDarkMode ? 'bg-[#404555] text-white placeholder:text-gray-500 border-white/20 focus:border-white focus:ring-white' : 'bg-white text-gray-900 border-gray-300 focus:border-black focus:ring-black'}`}
                      />
                    </div>
                  )}
                </div>

                {/* Guest Counter (always visible) */}
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Additional Guests</label>
                  <div className={`flex items-center gap-3 border rounded-md px-3 py-2.5 relative ${serviceCart.length === 0 ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-[#2f3442] border-white/10' : 'bg-white border-gray-200'}`}
                    title={serviceCart.length === 0 ? 'Service must be added first' : ''}
                  >
                    <div className={`flex items-center gap-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-medium">Guests:</span>
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() => {
                          if (createFormData.guests.length > 0 && serviceCart.length > 0) {
                            setCreateFormData({
                              ...createFormData,
                              guests: createFormData.guests.slice(0, -1)
                            });
                          }
                        }}
                        disabled={createFormData.guests.length === 0 || serviceCart.length === 0}
                        className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isDarkMode ? 'hover:bg-white/10 text-gray-300 disabled:hover:bg-transparent' : 'hover:bg-gray-100 text-gray-600 disabled:hover:bg-transparent'}`}
                      >
                        <span className="text-lg leading-none font-bold">−</span>
                      </button>
                      <div className="w-10 text-center">
                        <span className={`text-base font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{createFormData.guests.length}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (serviceCart.length === 0) return;
                          const guestNumber = createFormData.guests.length + 1;
                          const newGuest: Guest = {
                            id: `guest-${Date.now()}`,
                            name: `Guest ${guestNumber}`,
                            services: [...serviceCart] // Copy main client's services
                          };
                          setCreateFormData({
                            ...createFormData,
                            guests: [...createFormData.guests, newGuest]
                          });
                        }}
                        disabled={serviceCart.length === 0}
                        className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${isDarkMode ? 'hover:bg-white/10 text-gray-300 disabled:hover:bg-transparent' : 'hover:bg-gray-100 text-gray-600 disabled:hover:bg-transparent'}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {serviceCart.length === 0 ? (
                    <div className={`mt-1.5 text-xs italic ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Service must be added first
                    </div>
                  ) : createFormData.guests.length > 0 ? (
                    <div className={`mt-2 flex items-center gap-2 text-xs border rounded-lg px-3 py-2 shadow-sm ${isDarkMode ? 'text-sky-300 bg-sky-500/10 border-sky-500/30' : 'text-gray-700 bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200/60'}`}>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${isDarkMode ? 'bg-sky-500/20' : 'bg-sky-100'}`}>
                        <Info className={`w-2.5 h-2.5 ${isDarkMode ? 'text-sky-400' : 'text-sky-600'}`} />
                      </div>
                      <span className="leading-relaxed">{createFormData.guests.length} guest{createFormData.guests.length !== 1 ? 's' : ''} added. Manage services in the Guests tab.</span>
                    </div>
                  ) : null}
                </div>
                </div>
                ) : (
                  /* Guests Tab */
                  <div className="max-w-2xl mx-auto space-y-4">
                    <div className="text-center py-2">
                      <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Manage services for each guest</p>
                      <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Customize services, edit names, or remove guests</p>
                    </div>

                    {/* Guest Table */}
                    {createFormData.guests.length === 0 ? (
                      <div className="text-center py-8">
                        <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-[#2f3442]' : 'bg-gray-100'}`}>
                          <Users className={`w-8 h-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        </div>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>No guests added yet</p>
                        <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>Add guests in the Client tab</p>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {createFormData.guests.map((guest, index) => (
                          <div 
                            key={guest.id} 
                            className={`group relative rounded-lg border transition-all ${
                              isDarkMode 
                                ? 'bg-[#2f3442] border-white/10 hover:border-white/20' 
                                : 'bg-white border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {/* Main Guest Card */}
                            <div className="p-4">
                              <div className="flex items-start gap-3">
                                {/* Guest Info */}
                                <div className="flex-1 min-w-0">
                                  {/* Guest Name - Click to Edit */}
                                  {editingGuestId === guest.id ? (
                                    <div className="relative guest-name-edit-container mb-2">
                                      <input
                                        type="text"
                                        value={editingGuestName}
                                        onChange={(e) => {
                                          setEditingGuestName(e.target.value);
                                          if (e.target.value.includes('@')) {
                                            setShowGuestClientDropdown(guest.id);
                                          }
                                        }}
                                        onBlur={(e) => {
                                          setTimeout(() => {
                                            if (editingGuestName.trim() && !editingGuestName.includes('@')) {
                                              const updatedGuests = createFormData.guests.map(g => 
                                                g.id === guest.id ? { ...g, name: editingGuestName.trim() } : g
                                              );
                                              setCreateFormData({
                                                ...createFormData,
                                                guests: updatedGuests
                                              });
                                            }
                                            setEditingGuestId(null);
                                            setShowGuestClientDropdown(null);
                                          }, 200);
                                        }}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') {
                                            e.currentTarget.blur();
                                          } else if (e.key === 'Escape') {
                                            setEditingGuestId(null);
                                            setShowGuestClientDropdown(null);
                                          }
                                        }}
                                        autoFocus
                                        placeholder="Type name or @ to tag client"
                                        className={`text-sm font-medium rounded-lg px-3 py-2 focus:outline-none focus:ring-2 w-full pr-8 ${
                                          isDarkMode 
                                            ? 'bg-[#404555] text-white border border-white/10 focus:ring-white/20 placeholder:text-gray-500' 
                                            : 'bg-gray-50 text-gray-900 border border-gray-200 focus:ring-gray-900/20 focus:border-gray-900 placeholder:text-gray-400'
                                        }`}
                                      />
                                      {editingGuestName && (
                                        <button
                                          type="button"
                                          onMouseDown={(e) => {
                                            e.preventDefault();
                                            setEditingGuestName('');
                                          }}
                                          className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded ${
                                            isDarkMode 
                                              ? 'hover:bg-white/10 text-gray-400 hover:text-gray-300' 
                                              : 'hover:bg-gray-200 text-gray-400 hover:text-gray-600'
                                          }`}
                                        >
                                          <X className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                      
                                      {/* @ Mention Dropdown */}
                                      {showGuestClientDropdown === guest.id && editingGuestName.includes('@') && (
                                        <div className={`absolute z-50 w-full mt-1 rounded-lg shadow-lg max-h-48 overflow-y-auto border ${
                                          isDarkMode 
                                            ? 'bg-[#2f3442] border-white/10' 
                                            : 'bg-white border-gray-200'
                                        }`}>
                                          {mockClients
                                            .filter(client => {
                                              const searchTerm = editingGuestName.split('@').pop() || '';
                                              return client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                                     client.username.toLowerCase().includes(searchTerm.toLowerCase());
                                            })
                                            .map(client => (
                                              <button
                                                key={client.id}
                                                type="button"
                                                onMouseDown={(e) => {
                                                  e.preventDefault();
                                                  const updatedGuests = createFormData.guests.map(g => 
                                                    g.id === guest.id ? { ...g, name: client.name, taggedClient: client } : g
                                                  );
                                                  setCreateFormData({
                                                    ...createFormData,
                                                    guests: updatedGuests
                                                  });
                                                  setEditingGuestId(null);
                                                  setShowGuestClientDropdown(null);
                                                }}
                                                className={`w-full px-3 py-2.5 text-left transition-colors border-b last:border-b-0 ${
                                                  isDarkMode 
                                                    ? 'hover:bg-white/5 border-white/5' 
                                                    : 'hover:bg-gray-50 border-gray-100'
                                                }`}
                                              >
                                                <div className="flex items-center gap-2">
                                                  <User className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                                                  <div className="flex-1 min-w-0">
                                                    <div className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</div>
                                                    <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{client.username}</div>
                                                  </div>
                                                </div>
                                              </button>
                                            ))}
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingGuestId(guest.id);
                                        setEditingGuestName(guest.name);
                                      }}
                                      className={`text-left mb-2 group/name transition-colors ${
                                        isDarkMode ? 'hover:text-gray-300' : 'hover:text-gray-600'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2">
                                        <h4 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                          {guest.name}
                                        </h4>
                                        {guest.taggedClient && (
                                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium ${
                                            isDarkMode 
                                              ? 'bg-white/5 text-gray-400' 
                                              : 'bg-gray-100 text-gray-600'
                                          }`}>
                                            <User className="w-2.5 h-2.5" />
                                            {guest.taggedClient.username}
                                          </span>
                                        )}
                                        <Pencil className={`w-3 h-3 opacity-0 group-hover/name:opacity-100 transition-opacity ${
                                          isDarkMode ? 'text-gray-500' : 'text-gray-400'
                                        }`} />
                                      </div>
                                    </button>
                                  )}

                                  {/* Service Summary */}
                                  <div className={`flex items-center gap-3 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    <span className="flex items-center gap-1">
                                      <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        {guest.services.length}
                                      </span>
                                      {guest.services.length !== 1 ? 'services' : 'service'}
                                    </span>
                                    <span className={isDarkMode ? 'text-gray-600' : 'text-gray-300'}>•</span>
                                    <span className="flex items-center gap-1">
                                      <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        {guest.services.reduce((sum, s) => sum + (s.duration * s.quantity), 0)}
                                      </span>
                                      min
                                    </span>
                                    <span className={isDarkMode ? 'text-gray-600' : 'text-gray-300'}>•</span>
                                    <span className="flex items-center gap-1">
                                      <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        ${guest.services.reduce((sum, s) => sum + (s.price * s.quantity), 0).toFixed(2)}
                                      </span>
                                    </span>
                                  </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setExpandedGuestId(expandedGuestId === guest.id ? null : guest.id);
                                    }}
                                    className={`p-2 rounded-lg transition-colors ${
                                      isDarkMode 
                                        ? 'hover:bg-white/5 text-gray-400 hover:text-gray-300' 
                                        : 'hover:bg-gray-100 text-gray-400 hover:text-gray-900'
                                    }`}
                                    title="Manage services"
                                  >
                                    <ChevronDown className={`w-4 h-4 transition-transform ${expandedGuestId === guest.id ? 'rotate-180' : ''}`} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setCreateFormData({
                                        ...createFormData,
                                        guests: createFormData.guests.filter(g => g.id !== guest.id)
                                      });
                                      if (expandedGuestId === guest.id) {
                                        setExpandedGuestId(null);
                                      }
                                    }}
                                    className={`p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 ${
                                      isDarkMode 
                                        ? 'hover:bg-red-500/10 text-gray-500 hover:text-red-400' 
                                        : 'hover:bg-red-50 text-gray-400 hover:text-red-600'
                                    }`}
                                    title="Remove guest"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Expandable Services Section */}
                            {expandedGuestId === guest.id && (
                              <div className={`px-4 pb-4 pt-3 border-t ${isDarkMode ? 'border-white/10 bg-white/[0.02]' : 'border-gray-200 bg-gray-50/50'}`}>
                                <div className="space-y-3">
                                  {/* Tag Existing Client */}
                                  <div>
                                    <label className={`text-[10px] font-medium uppercase tracking-wide block mb-1.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Link to Client Account</label>
                                      {guest.taggedClient ? (
                                        <div className={`flex items-center gap-2 border rounded-lg px-3 py-2 ${
                                          isDarkMode 
                                            ? 'bg-[#404555] border-white/10' 
                                            : 'bg-white border-gray-200'
                                        }`}>
                                          <User className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                                          <div className="flex-1 min-w-0">
                                            <div className={`text-xs font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{guest.taggedClient.name}</div>
                                            <div className={`text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{guest.taggedClient.username}</div>
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              const updatedGuests = createFormData.guests.map(g => 
                                                g.id === guest.id ? { ...g, taggedClient: undefined } : g
                                              );
                                              setCreateFormData({
                                                ...createFormData,
                                                guests: updatedGuests
                                              });
                                            }}
                                            className={`p-1 rounded transition-colors ${
                                              isDarkMode 
                                                ? 'hover:bg-white/5 text-gray-500 hover:text-red-400' 
                                                : 'hover:bg-gray-100 text-gray-400 hover:text-red-500'
                                            }`}
                                            title="Unlink client"
                                          >
                                            <X className="w-3.5 h-3.5" />
                                          </button>
                                        </div>
                                      ) : (
                                        <div className="relative guest-client-dropdown-container">
                                          <div className="relative">
                                            <input
                                              type="text"
                                              value={guestClientSearchQuery[guest.id] || ''}
                                              onChange={(e) => {
                                                setGuestClientSearchQuery({
                                                  ...guestClientSearchQuery,
                                                  [guest.id]: e.target.value
                                                });
                                                setShowGuestClientDropdown(guest.id);
                                              }}
                                              onFocus={() => setShowGuestClientDropdown(guest.id)}
                                              placeholder="Search clients..."
                                              className={`w-full px-3 py-2 pl-9 border rounded-lg focus:outline-none focus:ring-2 text-xs ${
                                                isDarkMode 
                                                  ? 'bg-[#404555] border-white/10 text-white placeholder:text-gray-500 focus:ring-white/20' 
                                                  : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus:ring-gray-900/20 focus:border-gray-900'
                                              }`}
                                            />
                                            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />
                                          </div>
                                          
                                          {/* Client Dropdown */}
                                          {showGuestClientDropdown === guest.id && (guestClientSearchQuery[guest.id] || '').length > 0 && (
                                            <div className={`absolute z-50 w-full mt-1 border rounded-lg shadow-lg max-h-48 overflow-y-auto ${
                                              isDarkMode 
                                                ? 'bg-[#2f3442] border-white/10' 
                                                : 'bg-white border-gray-200'
                                            }`}>
                                              {mockClients
                                                .filter(client => {
                                                  const query = (guestClientSearchQuery[guest.id] || '').toLowerCase();
                                                  return client.name.toLowerCase().includes(query) || 
                                                         client.username.toLowerCase().includes(query);
                                                })
                                                .map(client => (
                                                  <button
                                                    key={client.id}
                                                    type="button"
                                                    onClick={() => {
                                                      const updatedGuests = createFormData.guests.map(g => 
                                                        g.id === guest.id ? { ...g, taggedClient: client } : g
                                                      );
                                                      setCreateFormData({
                                                        ...createFormData,
                                                        guests: updatedGuests
                                                      });
                                                      setGuestClientSearchQuery({
                                                        ...guestClientSearchQuery,
                                                        [guest.id]: ''
                                                      });
                                                      setShowGuestClientDropdown(null);
                                                    }}
                                                    className={`w-full px-3 py-2.5 text-left transition-colors border-b last:border-b-0 ${
                                                      isDarkMode 
                                                        ? 'hover:bg-white/5 border-white/5' 
                                                        : 'hover:bg-gray-50 border-gray-100'
                                                    }`}
                                                  >
                                                    <div className="flex items-center gap-2">
                                                      <User className={`w-4 h-4 flex-shrink-0 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                                                      <div className="flex-1 min-w-0">
                                                        <div className={`text-xs font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{client.name}</div>
                                                        <div className={`text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{client.username}</div>
                                                      </div>
                                                    </div>
                                                  </button>
                                                ))}
                                              {mockClients.filter(client => {
                                                const query = (guestClientSearchQuery[guest.id] || '').toLowerCase();
                                                return client.name.toLowerCase().includes(query) || 
                                                       client.username.toLowerCase().includes(query);
                                              }).length === 0 && (
                                                <div className={`px-3 py-4 text-center text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                                                  No clients found
                                                </div>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      )}
                                      <p className={`text-[9px] mt-1.5 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>When linked, both the client and guest will receive notifications</p>
                                    </div>

                                    {/* Services Header with Copy Button */}
                                    <div className="flex items-center justify-between">
                                      <label className={`text-[10px] font-medium uppercase tracking-wide ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Assigned Services</label>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const updatedGuests = createFormData.guests.map(g => {
                                            if (g.id === guest.id) {
                                              return { ...g, services: [...serviceCart] };
                                            }
                                            return g;
                                          });
                                          setCreateFormData({
                                            ...createFormData,
                                            guests: updatedGuests
                                          });
                                        }}
                                        className={`text-[10px] font-medium px-2 py-1 rounded-md border transition-all ${
                                          isDarkMode 
                                            ? 'text-gray-400 hover:text-gray-300 hover:bg-white/5 border-white/10 hover:border-white/20' 
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-white border-gray-200 hover:border-gray-300'
                                        }`}
                                      >
                                        Copy from client
                                      </button>
                                    </div>
                                    
                                    {/* Service Items */}
                                    {guest.services.length > 0 ? (
                                      <div className="space-y-2">
                                        {guest.services.map((service) => (
                                          <div key={service.id} className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 group transition-colors ${
                                            isDarkMode 
                                              ? 'bg-[#404555] border-white/10 hover:border-white/20' 
                                              : 'bg-white border-gray-200 hover:border-gray-300'
                                          }`}>
                                            <div className="flex-1 min-w-0">
                                              <div className={`text-xs font-medium truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{service.service}</div>
                                              <div className={`text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>${service.price.toFixed(2)} • {service.duration} min</div>
                                            </div>
                                            
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const updatedGuests = createFormData.guests.map(g => {
                                                  if (g.id === guest.id) {
                                                    return {
                                                      ...g,
                                                      services: g.services.filter(s => s.id !== service.id)
                                                    };
                                                  }
                                                  return g;
                                                });
                                                setCreateFormData({
                                                  ...createFormData,
                                                  guests: updatedGuests
                                                });
                                              }}
                                              className={`p-1.5 rounded transition-all opacity-0 group-hover:opacity-100 ${
                                                isDarkMode 
                                                  ? 'hover:bg-red-500/10 text-gray-500 hover:text-red-400' 
                                                  : 'hover:bg-red-50 text-gray-400 hover:text-red-600'
                                              }`}
                                              title="Remove service"
                                            >
                                              <X className="w-3.5 h-3.5" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <div className={`text-center py-6 border rounded-lg ${
                                        isDarkMode 
                                          ? 'border-white/10 bg-[#404555]/30' 
                                          : 'border-gray-200 bg-gray-50'
                                      }`}>
                                        <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>No services assigned yet</p>
                                      </div>
                                    )}

                                    {/* Add Service to Guest */}
                                    <div 
                                      ref={(el) => {
                                        if (el) {
                                          guestServiceDropdownRefs.current[guest.id] = el;
                                        }
                                      }}
                                      className="relative"
                                    >
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setShowGuestServiceDropdown(showGuestServiceDropdown === guest.id ? null : guest.id);
                                        }}
                                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-xs text-left flex items-center justify-between transition-all ${
                                          isDarkMode
                                            ? 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white'
                                            : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400 focus:border-black focus:ring-black'
                                        }`}
                                      >
                                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>+ Add service</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${isDarkMode ? 'text-gray-400' : 'text-gray-400'} ${showGuestServiceDropdown === guest.id ? 'rotate-180' : ''}`} />
                                      </button>
                                      
                                      {showGuestServiceDropdown === guest.id && (
                                        <div 
                                          className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-80 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}
                                        >
                                          <div className="p-1.5 space-y-0.5">
                                            {serviceOptions
                                              .filter(option => !guest.services.find(s => s.service === option.label))
                                              .map(option => (
                                                <button
                                                  key={option.value}
                                                  type="button"
                                                  onClick={() => {
                                                    const updatedGuests = createFormData.guests.map(g => {
                                                      if (g.id === guest.id) {
                                                        const existingService = g.services.find(s => s.service === option.label);
                                                        if (existingService) {
                                                          // Service already exists, don't add duplicate
                                                          return g;
                                                        } else {
                                                          // Add new service with quantity 1
                                                          return {
                                                            ...g,
                                                            services: [...g.services, {
                                                              id: `${option.value}-${Date.now()}`,
                                                              service: option.label,
                                                              price: parseFloat(option.price || '0'),
                                                              quantity: 1,
                                                              duration: option.duration || 30
                                                            }]
                                                          };
                                                        }
                                                      }
                                                      return g;
                                                    });
                                                    setCreateFormData({
                                                      ...createFormData,
                                                      guests: updatedGuests
                                                    });
                                                    setShowGuestServiceDropdown(null);
                                                  }}
                                                  className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 flex items-center justify-between group border border-transparent ${isDarkMode ? 'hover:bg-white/5 hover:border-white/10' : 'hover:bg-gray-50 hover:border-gray-300'}`}
                                                >
                                                  <div className="flex-1">
                                                    <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                                      {option.label}
                                                    </div>
                                                    {option.price && (
                                                      <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        ${option.price}
                                                      </div>
                                                    )}
                                                  </div>
                                                </button>
                                              ))}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className={`px-5 py-3.5 border-t ${isDark ? (isAbsolute ? 'border-white/10 bg-black' : 'border-white/10 bg-[#252a38]') : 'border-gray-200 bg-white'}`}>
                <div className="w-full max-w-sm mx-auto">
                  {/* Total */}
                  {serviceCart.length > 0 && (
                    <div className="flex items-center justify-end mb-3">
                      <div className="text-right">
                        <div className={`text-xs mb-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`}>
                          Total {createFormData.guests.length > 0 && `(${createFormData.guests.length + 1} ${createFormData.guests.length + 1 === 1 ? 'person' : 'people'})`}
                        </div>
                        <div className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          ${(
                            serviceCart.reduce((sum, item) => sum + (item.price * item.quantity), 0) +
                            createFormData.guests.reduce((sum, guest) => 
                              sum + guest.services.reduce((guestSum, s) => guestSum + (s.price * s.quantity), 0), 0
                            )
                          ).toFixed(2)}
                        </div>
                        <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {(
                            serviceCart.reduce((sum, item) => sum + (item.duration * item.quantity), 0) +
                            createFormData.guests.reduce((sum, guest) => 
                              sum + guest.services.reduce((guestSum, s) => guestSum + (s.duration * s.quantity), 0), 0
                            )
                          )} min total duration
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setDiscardAction('appointment');
                        setShowDiscardConfirm(true);
                      }}
                      className={`flex-1 px-3.5 py-2 border rounded-md transition-all text-sm font-medium ${isDarkMode ? 'bg-transparent border-white/20 text-gray-300 hover:bg-white/5 hover:border-white/30 hover:text-gray-200' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'}`}
                    >
                      Discard
                    </button>
                    <button
                      onClick={handleCreateAppointment}
                      className={`flex-1 px-3.5 py-2 rounded-md transition-all text-sm font-medium shadow-sm ${
                        isDarkMode 
                          ? 'bg-white text-gray-900 hover:bg-gray-100' 
                          : 'bg-gray-900 text-white hover:bg-black'
                      }`}
                    >
                      Create Appointment
                    </button>
                  </div>
                </div>
              </div>
              </>
            )}
          </div>

          {/* Add Open Block Side Panel */}
          <div 
            className={`fixed top-0 right-0 h-screen w-[420px] shadow-2xl flex flex-col z-[100] border-l overflow-hidden duration-300 ease-out ${
              isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#252a38] border-white/10') : 'bg-white border-gray-200'
            }`}
            style={{
              transform: showAddOpenBlock 
                ? 'translateX(0)' 
                : 'translateX(100%)',
              transition: 'transform 300ms ease-out'
            }}
          >
            {showAddOpenBlock && (
              <>
              {/* Browser Tab Style Header */}
              <div className={`px-4 pt-3 pb-2 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="flex items-center gap-2">
                  {/* Mobile Back Button */}
                  <button
                    onClick={() => {
                      if (hasOpenBlockChanges()) {
                        setDiscardAction('openBlock');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowAddOpenBlock(false);
                      }
                    }}
                    className={`md:hidden p-1.5 -ml-1 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                  </button>

                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>Open Blocks</span>
                  
                  {/* Desktop Close Button */}
                  <button
                    onClick={() => {
                      if (hasOpenBlockChanges()) {
                        setDiscardAction('openBlock');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowAddOpenBlock(false);
                      }
                    }}
                    className={`hidden md:block ml-auto p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <X className={`w-3.5 h-3.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  </button>
                </div>
              </div>

              <div className={`flex-1 overflow-y-auto px-6 py-6 ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#252a38]') : 'bg-white'}`}>
                <div className="max-w-md mx-auto space-y-5">
                  {/* Date */}
                  <div className="relative">
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date *</label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowOpenBlockDateDropdown(!showOpenBlockDateDropdown);
                        if (!showOpenBlockDateDropdown) {
                          const initDate = openBlockFormData.date ? new Date(openBlockFormData.date + 'T00:00:00') : new Date();
                          setOpenBlockCalendarMonth(initDate);
                        }
                      }}
                      onBlur={() => setTimeout(() => setShowOpenBlockDateDropdown(false), 200)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-xs text-left flex items-center justify-between transition-all ${
                        isDark 
                          ? (isAbsolute 
                              ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white'
                              : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white')
                          : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                      }`}
                    >
                      <span className={openBlockFormData.date ? (isDarkMode ? 'text-white' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-500')}>
                        {openBlockFormData.date ? formatDateForDisplay(openBlockFormData.date) : 'Select date'}
                      </span>
                      <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                    </button>

                    {/* Calendar Dropdown */}
                    {showOpenBlockDateDropdown && (
                      <div className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg z-20 p-3 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                        {/* Calendar Header */}
                        <div className="flex items-center justify-between mb-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenBlockCalendarMonth(new Date(openBlockCalendarMonth.getFullYear(), openBlockCalendarMonth.getMonth() - 1, 1));
                            }}
                            className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                          >
                            <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                          </button>
                          <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {openBlockCalendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenBlockCalendarMonth(new Date(openBlockCalendarMonth.getFullYear(), openBlockCalendarMonth.getMonth() + 1, 1));
                            }}
                            className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                          >
                            <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                          </button>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-1 mb-1">
                          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                            <div key={day} className={`text-center text-xs font-medium py-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {day}
                            </div>
                          ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                          {generateDateDropdownCalendar(openBlockCalendarMonth).map((dayObj, idx) => {
                            const isSelected = openBlockFormData.date === dayObj.date.toISOString().split('T')[0];
                            const isToday = isSameDay(dayObj.date, new Date());
                            
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const dateStr = dayObj.date.toISOString().split('T')[0];
                                  setOpenBlockFormData({...openBlockFormData, date: dateStr});
                                  setShowOpenBlockDateDropdown(false);
                                }}
                                className={`
                                  aspect-square flex items-center justify-center rounded-lg text-sm transition-all
                                  ${!dayObj.isCurrentMonth ? (isDarkMode ? 'text-gray-600' : 'text-gray-300') : (isDarkMode ? 'text-gray-200' : 'text-gray-900')}
                                  ${isSelected ? (isDarkMode ? 'bg-white text-gray-900 font-bold shadow-md' : 'bg-gray-900 text-white font-bold shadow-md') : ''}
                                  ${!isSelected && isToday ? 'bg-sky-50 text-sky-600 font-semibold' : ''}
                                  ${!isSelected && !isToday && dayObj.isCurrentMonth ? (isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100') : ''}
                                  ${!isSelected && !isToday && !dayObj.isCurrentMonth ? (isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50') : ''}
                                `}
                              >
                                {dayObj.day}
                              </button>
                            );
                          })}
                        </div>

                        {/* Today Button */}
                        <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const today = new Date();
                              const dateStr = today.toISOString().split('T')[0];
                              setOpenBlockFormData({...openBlockFormData, date: dateStr});
                              setOpenBlockCalendarMonth(today);
                              setShowOpenBlockDateDropdown(false);
                            }}
                            className={`w-full py-2 text-sm font-medium rounded-lg transition-colors ${isDarkMode ? 'text-sky-400 hover:bg-sky-400/10' : 'text-sky-600 hover:bg-sky-50'}`}
                          >
                            Today
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div className="grid grid-cols-2 gap-3.5">
                    {/* Start Time */}
                    <div className="relative">
                      <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Start Time *</label>
                      <input
                        type="text"
                        value={openBlockStartTimeSearch || (openBlockFormData.startTime ? allTimeSlots.find(t => t.value === openBlockFormData.startTime)?.label || openBlockFormData.startTime : '')}
                        onChange={(e) => {
                          setOpenBlockStartTimeSearch(e.target.value);
                          setShowOpenBlockStartTimeDropdown(true);
                        }}
                        onFocus={() => setShowOpenBlockStartTimeDropdown(true)}
                        onBlur={() => setTimeout(() => setShowOpenBlockStartTimeDropdown(false), 200)}
                        placeholder="Select time"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                          isDark 
                            ? (isAbsolute 
                                ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                            : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                        }`}
                      />
                      {showOpenBlockStartTimeDropdown && (
                        <div ref={openBlockStartTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                          <div className="p-1.5 space-y-0.5">
                            {allTimeSlots
                              .filter(slot => 
                                !openBlockStartTimeSearch || 
                                slot.label.toLowerCase().includes(openBlockStartTimeSearch.toLowerCase()) ||
                                slot.value.includes(openBlockStartTimeSearch)
                              )
                              .map(slot => {
                                const isSelected = openBlockFormData.startTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    data-time={slot.value}
                                    onClick={() => {
                                      setOpenBlockFormData({...openBlockFormData, startTime: slot.value});
                                      setOpenBlockStartTimeSearch('');
                                      setShowOpenBlockStartTimeDropdown(false);
                                    }}
                                    className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                      isDarkMode
                                        ? isSelected 
                                          ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                          : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                        : isSelected 
                                          ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                          : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* End Time */}
                    <div className="relative">
                      <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>End Time *</label>
                      <input
                        type="text"
                        value={openBlockEndTimeSearch || (openBlockFormData.endTime ? allTimeSlots.find(t => t.value === openBlockFormData.endTime)?.label || openBlockFormData.endTime : '')}
                        onChange={(e) => {
                          setOpenBlockEndTimeSearch(e.target.value);
                          setShowOpenBlockEndTimeDropdown(true);
                        }}
                        onFocus={() => setShowOpenBlockEndTimeDropdown(true)}
                        onBlur={() => setTimeout(() => setShowOpenBlockEndTimeDropdown(false), 200)}
                        placeholder="Select time"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                          isDark 
                            ? (isAbsolute 
                                ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                            : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                        }`}
                      />
                      {showOpenBlockEndTimeDropdown && (
                        <div ref={openBlockEndTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                          <div className="p-1.5 space-y-0.5">
                            {allTimeSlots
                              .filter(slot => {
                                // Find the index of the selected start time
                                const startIndex = openBlockFormData.startTime 
                                  ? allTimeSlots.findIndex(t => t.value === openBlockFormData.startTime)
                                  : -1;
                                const currentIndex = allTimeSlots.findIndex(t => t.value === slot.value);
                                
                                // Only show times after the start time
                                const isAfterStart = startIndex === -1 || currentIndex > startIndex;
                                
                                // Apply search filter
                                const matchesSearch = !openBlockEndTimeSearch || 
                                  slot.label.toLowerCase().includes(openBlockEndTimeSearch.toLowerCase()) ||
                                  slot.value.includes(openBlockEndTimeSearch);
                                
                                return isAfterStart && matchesSearch;
                              })
                              .map(slot => {
                                const isSelected = openBlockFormData.endTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    data-time={slot.value}
                                    onClick={() => {
                                      setOpenBlockFormData({...openBlockFormData, endTime: slot.value});
                                      setOpenBlockEndTimeSearch('');
                                      setShowOpenBlockEndTimeDropdown(false);
                                    }}
                                    className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                      isDarkMode
                                        ? isSelected 
                                          ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                          : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                        : isSelected 
                                          ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                          : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Reason Dropdown */}
                  <div className="relative">
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Reason (Optional)</label>
                    <div className="relative">
                      <select
                        value={openBlockFormData.reason}
                        onChange={(e) => setOpenBlockFormData({...openBlockFormData, reason: e.target.value})}
                        className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 text-sm transition-all appearance-none cursor-pointer shadow-sm ${
                          isDark
                            ? (isAbsolute 
                                ? 'bg-black border-white/20 text-white focus:border-white focus:ring-white/10 hover:border-white/30'
                                : 'bg-[#343949] border-white/20 text-white focus:border-white focus:ring-white/10 hover:border-white/30')
                            : 'bg-white border-gray-200 text-gray-900 focus:border-gray-900 focus:ring-gray-900/10 hover:border-gray-300'
                        }`}
                        style={{
                          backgroundImage: isDarkMode
                            ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23D1D5DB' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`
                            : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23111827' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                          backgroundPosition: 'right 0.75rem center',
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: '1.25em 1.25em',
                          paddingRight: '2.5rem'
                        }}
                      >
                        <option value="">Select a reason</option>
                        <option value="extended-hours">Extended Hours</option>
                        <option value="walk-ins">Walk-in Availability</option>
                        <option value="special-event">Special Event</option>
                        <option value="training">Training Session</option>
                        <option value="consultation">Consultation Time</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes (Optional)</label>
                    <textarea
                      value={openBlockFormData.notes}
                      onChange={(e) => setOpenBlockFormData({...openBlockFormData, notes: e.target.value})}
                      placeholder="Add any additional details..."
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm resize-none transition-all ${
                        isDark
                          ? (isAbsolute 
                              ? 'bg-black border-white/20 text-white focus:border-white focus:ring-white placeholder:text-gray-500'
                              : 'bg-[#343949] border-white/20 text-white focus:border-white focus:ring-white placeholder:text-gray-500')
                          : 'bg-white border-gray-300 text-gray-900 focus:border-black focus:ring-black placeholder:text-gray-400'
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Label (Optional)</label>
                    <input
                      type="text"
                      value={openBlockFormData.label}
                      onChange={(e) => setOpenBlockFormData({...openBlockFormData, label: e.target.value})}
                      placeholder="e.g., Walk-in Hours"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all ${
                        isDarkMode
                          ? 'bg-[#343949] border-white/20 text-white focus:border-white focus:ring-white placeholder:text-gray-500'
                          : 'bg-white border-gray-300 text-gray-900 focus:border-black focus:ring-black placeholder:text-gray-400'
                      }`}
                    />
                  </div>

                  <div className={`border rounded-lg p-3 mt-6 ${isDarkMode ? 'border-green-500/30 bg-green-500/10' : 'border-green-200 bg-white'}`}>
                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Open blocks appear on your calendar for client bookings and walk-ins</p>
                  </div>
                </div>
              </div>

              <div className={`px-6 py-4 border-t ${isDarkMode ? 'border-white/10 bg-[#1e2330]' : 'border-gray-100 bg-gray-50/50'}`}>
                <div className="max-w-md mx-auto flex gap-2.5">
                  <button
                    onClick={() => {
                      setDiscardAction('openBlock');
                      setShowDiscardConfirm(true);
                    }}
                    className={`flex-1 px-4 py-2.5 border rounded-md transition-all text-sm font-medium shadow-sm ${
                      isDarkMode
                        ? 'bg-transparent border-white/20 text-gray-300 hover:bg-white/5 hover:border-white/30'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    Discard
                  </button>
                  <button
                    onClick={handleAddOpenBlock}
                    className={`flex-1 px-3.5 py-2 rounded-md transition-all text-sm font-medium shadow-sm ${
                      isDarkMode 
                        ? 'bg-white text-gray-900 hover:bg-gray-100' 
                        : 'bg-gray-900 text-white hover:bg-black'
                    }`}
                  >
                    Add Open Block
                  </button>
                </div>
              </div>
              </>
            )}
          </div>

          {/* Add Closed Block Side Panel */}
          <div 
            className={`fixed top-0 right-0 h-screen w-[420px] shadow-2xl flex flex-col z-[100] border-l overflow-hidden duration-300 ease-out ${
              isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#252a38] border-white/10') : 'bg-white border-gray-200'
            }`}
            style={{
              transform: showAddClosedBlock 
                ? 'translateX(0)' 
                : 'translateX(100%)',
              transition: 'transform 300ms ease-out'
            }}
          >
            {showAddClosedBlock && (
              <>
              {/* Browser Tab Style Header */}
              <div className={`px-4 pt-3 pb-2 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="flex items-center gap-2">
                  {/* Mobile Back Button */}
                  <button
                    onClick={() => {
                      if (hasClosedBlockChanges()) {
                        setDiscardAction('closedBlock');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowAddClosedBlock(false);
                      }
                    }}
                    className={`md:hidden p-1.5 -ml-1 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
                  </button>

                  <div className="w-2 h-2 rounded-full bg-red-400"></div>
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-700'}`}>Closed Blocks</span>
                  
                  {/* Desktop Close Button */}
                  <button
                    onClick={() => {
                      if (hasClosedBlockChanges()) {
                        setDiscardAction('closedBlock');
                        setShowDiscardConfirm(true);
                      } else {
                        setShowAddClosedBlock(false);
                      }
                    }}
                    className={`hidden md:block ml-auto p-1 rounded transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                  >
                    <X className={`w-3.5 h-3.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  </button>
                </div>
              </div>

              <div className={`flex-1 overflow-y-auto px-6 py-6 ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#252a38]') : 'bg-white'}`}>
                <div className="max-w-md mx-auto space-y-5">
                  {/* Date */}
                  <div className="relative">
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Date *</label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowClosedBlockDateDropdown(!showClosedBlockDateDropdown);
                        if (!showClosedBlockDateDropdown) {
                          const initDate = closedBlockFormData.date ? new Date(closedBlockFormData.date + 'T00:00:00') : new Date();
                          setClosedBlockCalendarMonth(initDate);
                        }
                      }}
                      onBlur={() => setTimeout(() => setShowClosedBlockDateDropdown(false), 200)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-xs text-left flex items-center justify-between transition-all ${
                        isDark 
                          ? (isAbsolute 
                              ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white'
                              : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white')
                          : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                      }`}
                    >
                      <span className={closedBlockFormData.date ? (isDarkMode ? 'text-white' : 'text-gray-900') : (isDarkMode ? 'text-gray-500' : 'text-gray-500')}>
                        {closedBlockFormData.date ? formatDateForDisplay(closedBlockFormData.date) : 'Select date'}
                      </span>
                      <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                    </button>

                    {/* Calendar Dropdown */}
                    {showClosedBlockDateDropdown && (
                      <div className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg z-20 p-3 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                        {/* Calendar Header */}
                        <div className="flex items-center justify-between mb-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setClosedBlockCalendarMonth(new Date(closedBlockCalendarMonth.getFullYear(), closedBlockCalendarMonth.getMonth() - 1, 1));
                            }}
                            className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                          >
                            <ChevronLeft className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                          </button>
                          <div className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {closedBlockCalendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setClosedBlockCalendarMonth(new Date(closedBlockCalendarMonth.getFullYear(), closedBlockCalendarMonth.getMonth() + 1, 1));
                            }}
                            className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
                          >
                            <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                          </button>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-1 mb-1">
                          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                            <div key={day} className={`text-center text-xs font-medium py-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {day}
                            </div>
                          ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                          {generateDateDropdownCalendar(closedBlockCalendarMonth).map((dayObj, idx) => {
                            const isSelected = closedBlockFormData.date === dayObj.date.toISOString().split('T')[0];
                            const isToday = isSameDay(dayObj.date, new Date());
                            
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const dateStr = dayObj.date.toISOString().split('T')[0];
                                  setClosedBlockFormData({...closedBlockFormData, date: dateStr});
                                  setShowClosedBlockDateDropdown(false);
                                }}
                                className={`
                                  aspect-square flex items-center justify-center rounded-lg text-sm transition-all
                                  ${!dayObj.isCurrentMonth ? (isDarkMode ? 'text-gray-600' : 'text-gray-300') : (isDarkMode ? 'text-gray-200' : 'text-gray-900')}
                                  ${isSelected ? (isDarkMode ? 'bg-white text-gray-900 font-bold shadow-md' : 'bg-gray-900 text-white font-bold shadow-md') : ''}
                                  ${!isSelected && isToday ? 'bg-sky-50 text-sky-600 font-semibold' : ''}
                                  ${!isSelected && !isToday && dayObj.isCurrentMonth ? (isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100') : ''}
                                  ${!isSelected && !isToday && !dayObj.isCurrentMonth ? (isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50') : ''}
                                `}
                              >
                                {dayObj.day}
                              </button>
                            );
                          })}
                        </div>

                        {/* Today Button */}
                        <div className={`mt-3 pt-3 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const today = new Date();
                              const dateStr = today.toISOString().split('T')[0];
                              setClosedBlockFormData({...closedBlockFormData, date: dateStr});
                              setClosedBlockCalendarMonth(today);
                              setShowClosedBlockDateDropdown(false);
                            }}
                            className={`w-full py-2 text-sm font-medium rounded-lg transition-colors ${isDarkMode ? 'text-sky-400 hover:bg-sky-400/10' : 'text-sky-600 hover:bg-sky-50'}`}
                          >
                            Today
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div className="grid grid-cols-2 gap-3.5">
                    {/* Start Time */}
                    <div className="relative">
                      <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Start Time *</label>
                      <input
                        type="text"
                        value={closedBlockStartTimeSearch || (closedBlockFormData.startTime ? allTimeSlots.find(t => t.value === closedBlockFormData.startTime)?.label || closedBlockFormData.startTime : '')}
                        onChange={(e) => {
                          setClosedBlockStartTimeSearch(e.target.value);
                          setShowClosedBlockStartTimeDropdown(true);
                        }}
                        onFocus={() => setShowClosedBlockStartTimeDropdown(true)}
                        onBlur={() => setTimeout(() => setShowClosedBlockStartTimeDropdown(false), 200)}
                        placeholder="Select time"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                          isDark 
                            ? (isAbsolute 
                                ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                            : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                        }`}
                      />
                      {showClosedBlockStartTimeDropdown && (
                        <div ref={closedBlockStartTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                          <div className="p-1.5 space-y-0.5">
                            {allTimeSlots
                              .filter(slot => 
                                !closedBlockStartTimeSearch || 
                                slot.label.toLowerCase().includes(closedBlockStartTimeSearch.toLowerCase()) ||
                                slot.value.includes(closedBlockStartTimeSearch)
                              )
                              .map(slot => {
                                const isSelected = closedBlockFormData.startTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    data-time={slot.value}
                                    onClick={() => {
                                      setClosedBlockFormData({...closedBlockFormData, startTime: slot.value});
                                      setClosedBlockStartTimeSearch('');
                                      setShowClosedBlockStartTimeDropdown(false);
                                    }}
                                    className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                      isDarkMode
                                        ? isSelected 
                                          ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                          : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                        : isSelected 
                                          ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                          : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* End Time */}
                    <div className="relative">
                      <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>End Time *</label>
                      <input
                        type="text"
                        value={closedBlockEndTimeSearch || (closedBlockFormData.endTime ? allTimeSlots.find(t => t.value === closedBlockFormData.endTime)?.label || closedBlockFormData.endTime : '')}
                        onChange={(e) => {
                          setClosedBlockEndTimeSearch(e.target.value);
                          setShowClosedBlockEndTimeDropdown(true);
                        }}
                        onFocus={() => setShowClosedBlockEndTimeDropdown(true)}
                        onBlur={() => setTimeout(() => setShowClosedBlockEndTimeDropdown(false), 200)}
                        placeholder="Select time"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                          isDark 
                            ? (isAbsolute 
                                ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                            : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                        }`}
                      />
                      {showClosedBlockEndTimeDropdown && (
                        <div ref={closedBlockEndTimeDropdownRef} className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                          <div className="p-1.5 space-y-0.5">
                            {allTimeSlots
                              .filter(slot => {
                                // Find the index of the selected start time
                                const startIndex = closedBlockFormData.startTime 
                                  ? allTimeSlots.findIndex(t => t.value === closedBlockFormData.startTime)
                                  : -1;
                                const currentIndex = allTimeSlots.findIndex(t => t.value === slot.value);
                                
                                // Only show times after the start time
                                const isAfterStart = startIndex === -1 || currentIndex > startIndex;
                                
                                // Apply search filter
                                const matchesSearch = !closedBlockEndTimeSearch || 
                                  slot.label.toLowerCase().includes(closedBlockEndTimeSearch.toLowerCase()) ||
                                  slot.value.includes(closedBlockEndTimeSearch);
                                
                                return isAfterStart && matchesSearch;
                              })
                              .map(slot => {
                                const isSelected = closedBlockFormData.endTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    data-time={slot.value}
                                    onClick={() => {
                                      setClosedBlockFormData({...closedBlockFormData, endTime: slot.value});
                                      setClosedBlockEndTimeSearch('');
                                      setShowClosedBlockEndTimeDropdown(false);
                                    }}
                                    className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                      isDarkMode
                                        ? isSelected 
                                          ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                          : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                        : isSelected 
                                          ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                          : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                    }`}
                                  >
                                    {slot.label}
                                  </button>
                                );
                              })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Reason *</label>
                    <select
                      value={closedBlockFormData.reason}
                      onChange={(e) => setClosedBlockFormData({...closedBlockFormData, reason: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm transition-all appearance-none cursor-pointer ${
                        isDark
                          ? (isAbsolute 
                              ? 'bg-black border-white/20 text-white focus:border-white focus:ring-white hover:border-white/30'
                              : 'bg-[#343949] border-white/20 text-white focus:border-white focus:ring-white hover:border-white/30')
                          : 'bg-white border-gray-300 text-gray-900 focus:border-black focus:ring-black'
                      }`}
                      style={{
                        backgroundImage: isDarkMode
                          ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23D1D5DB' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`
                          : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                        backgroundPosition: 'right 0.5rem center',
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: '1.5em 1.5em',
                        paddingRight: '2.5rem'
                      }}
                    >
                      <option value="">Select a reason</option>
                      <option value="lunch">Lunch Break</option>
                      <option value="personal">Personal Time</option>
                      <option value="meeting">Meeting</option>
                      <option value="vacation">Vacation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Notes (Optional)</label>
                    <textarea
                      value={closedBlockFormData.notes}
                      onChange={(e) => setClosedBlockFormData({...closedBlockFormData, notes: e.target.value})}
                      placeholder="Add any additional details..."
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm resize-none transition-all ${
                        isDark
                          ? (isAbsolute 
                              ? 'bg-black border-white/20 text-white focus:border-white focus:ring-white placeholder:text-gray-500'
                              : 'bg-[#343949] border-white/20 text-white focus:border-white focus:ring-white placeholder:text-gray-500')
                          : 'bg-white border-gray-300 text-gray-900 focus:border-black focus:ring-black placeholder:text-gray-400'
                      }`}
                    />
                  </div>

                  <div className={`border rounded-lg p-3 mt-6 ${isDarkMode ? 'border-red-500/30 bg-red-500/10' : 'border-red-200 bg-white'}`}>
                    <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>Closed blocks prevent bookings for selected time slots</p>
                  </div>
                </div>
              </div>

              <div className={`px-6 py-4 border-t ${isDarkMode ? 'border-white/10 bg-[#1e2330]' : 'border-gray-100 bg-gray-50/50'}`}>
                <div className="max-w-md mx-auto flex gap-2.5">
                  <button
                    onClick={() => {
                      setDiscardAction('closedBlock');
                      setShowDiscardConfirm(true);
                    }}
                    className={`flex-1 px-4 py-2.5 border rounded-md transition-all text-sm font-medium shadow-sm ${
                      isDarkMode
                        ? 'bg-transparent border-white/20 text-gray-300 hover:bg-white/5 hover:border-white/30'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    Discard
                  </button>
                  <button
                    onClick={handleAddClosedBlock}
                    className={`flex-1 px-3.5 py-2 rounded-md transition-all text-sm font-medium shadow-sm ${
                      isDarkMode 
                        ? 'bg-white text-gray-900 hover:bg-gray-100' 
                        : 'bg-gray-900 text-white hover:bg-black'
                    }`}
                  >
                    Add Closed Block
                  </button>
                </div>
              </div>
              </>
            )}
          </div>
        </div>

      {/* Month Day Appointments Modal */}
      {showMonthDayModal && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowMonthDayModal(false)}
        >
          <div 
            className={`${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-white'} ${appointmentCardStyle === 'rounded' ? 'rounded-2xl' : ''} shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`px-4 md:px-6 py-4 md:py-6 border-b ${isDarkMode ? 'border-white/10' : 'border-gray-200'} flex items-center justify-between`}>
              {/* Mobile Back Button */}
              <button
                onClick={() => setShowMonthDayModal(false)}
                className={`md:hidden p-2 -ml-2 ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
              >
                <ChevronLeft className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`} />
              </button>

              <div className="flex-1">
                <h3 className={`text-lg md:text-xl font-semibold ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                  Appointments for {selectedMonthDay?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </h3>
                <p className={`hidden md:block text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-500'} mt-1`}>{selectedMonthDayAppointments.length} total appointments</p>
              </div>
              
              {/* Desktop Close Button */}
              <button
                onClick={() => setShowMonthDayModal(false)}
                className={`hidden md:block p-2 ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
              >
                <X className={`w-5 h-5 ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`} />
              </button>
            </div>

            <div className={`overflow-y-auto max-h-[calc(80vh-120px)] ${isDarkMode ? 'bg-[#1a1f2e]' : 'bg-white'}`}>
              <div className="p-6 space-y-3">
                {selectedMonthDayAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className={`flex items-center gap-4 p-4 border border-l-4 ${appointmentCardStyle === 'rounded' ? 'rounded-xl' : ''} transition-all ${
                      isDarkMode 
                        ? 'bg-[#232938] border-white/10'
                        : 'border-gray-200 bg-white'
                    } ${
                      apt.status === 'completed' ? 'border-l-green-600' :
                      apt.status === 'confirmed' ? 'border-l-blue-600' :
                      apt.status === 'cancelled' ? 'border-l-red-500' :
                      'border-l-red-500'
                    }`}
                  >
                    {apt.clientImage ? (
                      <ImageWithFallback
                        src={apt.clientImage}
                        alt={apt.clientName}
                        className={`w-12 h-12 ${appointmentCardStyle === 'rounded' ? 'rounded-xl' : ''} object-cover flex-shrink-0`}
                      />
                    ) : (
                      <div className={`w-12 h-12 bg-gray-900 ${appointmentCardStyle === 'rounded' ? 'rounded-xl' : ''} flex items-center justify-center text-white font-bold flex-shrink-0`}>
                        {apt.clientAvatar || apt.clientName.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>{apt.clientName}</div>
                      <div className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>{apt.service}</div>
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'} flex-shrink-0`}>
                      {apt.startTime} - {apt.endTime}
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'completed' ? 'bg-green-100 border border-green-200 text-green-700' :
                        apt.status === 'confirmed' ? 'bg-sky-100 border border-sky-200 text-sky-600' :
                        apt.status === 'cancelled' ? 'bg-red-100 border border-red-200 text-red-700' :
                        'bg-red-100 border border-red-200 text-red-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`font-semibold ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>${apt.price}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle messaging functionality
                          console.log('Message client:', apt.clientName);
                        }}
                        className={`p-2 ${isDarkMode ? 'hover:bg-sky-500/10' : 'hover:bg-sky-100'} rounded-lg transition-colors group`}
                        title="Message client"
                      >
                        <MessageSquare className={`w-4 h-4 ${isDarkMode ? 'text-[#9ba3af] group-hover:text-sky-400' : 'text-gray-600 group-hover:text-sky-600'}`} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle cancel functionality
                          setSelectedAppointment(apt);
                          setShowCreateAppointment(false);
                          setShowAddOpenBlock(false);
                          setShowAddClosedBlock(false);
                          setShowCancelConfirm(true);
                          setShowMonthDayModal(false);
                        }}
                        className={`p-2 ${isDarkMode ? 'hover:bg-red-500/10' : 'hover:bg-red-100'} rounded-lg transition-colors group`}
                        title="Cancel appointment"
                      >
                        <XCircle className={`w-4 h-4 ${isDarkMode ? 'text-[#9ba3af] group-hover:text-red-400' : 'text-gray-600 group-hover:text-red-600'}`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Total Footer */}
            <div className={`border-t ${isDarkMode ? 'border-white/10 bg-[#232938]' : 'border-gray-200 bg-gray-50'} px-6 py-4`}>
              <div className="flex items-center justify-between">
                <div className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>
                  Daily Summary
                </div>
                <div className="flex items-center gap-4">
                  <div className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'}`}>
                    {selectedMonthDayAppointments.length} {selectedMonthDayAppointments.length === 1 ? 'Appointment' : 'Appointments'}
                  </div>
                  <div className={`font-semibold text-lg ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'}`}>
                    ${selectedMonthDayAppointments.reduce((sum, apt) => sum + apt.price, 0).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notes Modal */}
      {showNotesModal && selectedAppointment && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowNotesModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Client Notes
                </h3>
                <p className="text-sm text-gray-500 mt-1">{selectedAppointment.clientName}</p>
              </div>
              <button
                onClick={() => setShowNotesModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              <textarea
                value={editingNotes}
                onChange={(e) => setEditingNotes(e.target.value)}
                placeholder="Add notes about this client..."
                className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent resize-none text-sm"
              />
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setShowNotesModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (selectedAppointment) {
                    setAppointmentsState(prev => 
                      prev.map(apt => 
                        apt.id === selectedAppointment.id 
                          ? { ...apt, clientNotes: editingNotes }
                          : apt
                      )
                    );
                    setSelectedAppointment({ ...selectedAppointment, clientNotes: editingNotes });
                  }
                  setShowNotesModal(false);
                }}
                className="flex-1 px-4 py-3 bg-sky-400 text-white rounded-lg hover:bg-sky-500 transition-all font-medium shadow-sm flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Appointment Confirmation Modal */}
      {showCancelConfirm && selectedAppointment && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowCancelConfirm(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-red-100 rounded-xl">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Cancel Appointment?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Are you sure you want to cancel <span className="font-semibold text-gray-900">{selectedAppointment.clientName}'s</span> appointment?
                  </p>
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">Service</div>
                    <div className="text-sm font-medium text-gray-900">{selectedAppointment.service}</div>
                    <div className="text-xs text-gray-600 mt-1">
                      {selectedAppointment.startTime} - {selectedAppointment.endTime}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelConfirm(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                >
                  Keep Appointment
                </button>
                <button
                  onClick={handleCancelAppointment}
                  className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-medium shadow-sm"
                >
                  Yes, Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Discard Confirmation Modal */}
      {showDiscardConfirm && (
        <div 
          className="fixed inset-0 bg-black/20 flex items-center justify-center z-[100] p-4"
          onClick={() => {
            setShowDiscardConfirm(false);
            setDiscardAction(null);
          }}
        >
          <div 
            className={`${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#1a1f2e] border-white/5') : 'bg-white border-gray-200'} rounded-2xl shadow-2xl max-w-md w-full border`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex flex-col items-center text-center mb-6">
                <h3 className={`text-lg font-medium ${isDarkMode ? 'text-[#e8eaed]' : 'text-gray-900'} mb-2`}>
                  Discard changes?
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-[#9ba3af]' : 'text-gray-600'} leading-relaxed`}>
                  This will remove all entered information.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowDiscardConfirm(false);
                    setDiscardAction(null);
                  }}
                  className={`flex-1 px-4 py-2.5 rounded-lg transition-all font-medium ${
                    isDarkMode 
                      ? 'bg-white text-gray-900 hover:bg-gray-100' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Keep editing
                </button>
                <button
                  onClick={() => {
                    setShowDiscardConfirm(false);
                    if (discardAction === 'appointment') {
                      setShowCreateAppointment(false);
                      // Reset preview state when discarding
                      setViewingRecommendation(null);
                      setIsPreviewMode(false);
                      setPreviewOriginalDate(null);
                      setRecommendationFeedback(null);
                      isManuallyViewingGap.current = false;
                    } else if (discardAction === 'openBlock') {
                      setShowAddOpenBlock(false);
                    } else if (discardAction === 'closedBlock') {
                      setShowAddClosedBlock(false);
                    }
                    setDiscardAction(null);
                  }}
                  className={`flex-1 px-4 py-2.5 rounded-lg transition-all font-medium ${
                    isDarkMode
                      ? 'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20'
                      : 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                  }`}
                >
                  Yes, discard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Appointment Modal */}
      {showEditAppointment && selectedAppointment && (
          <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEditAppointment(false)}
          >
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
              style={{
                transform: `scale(${Math.min(1.25, Math.max(0.8, 0.8 + (pixelsPerMinute - 1) * 0.06))})`,
                transformOrigin: 'center center'
              }}
            >
              <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Edit Appointment</h3>
                    <p className="text-sm text-gray-500 mt-1">Update appointment details</p>
                  </div>
                  <button
                    onClick={() => setShowEditAppointment(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Client Name *</label>
                    <input
                      type="text"
                      value={editFormData.clientName}
                      onChange={(e) => setEditFormData({...editFormData, clientName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service *</label>
                    <input
                      type="text"
                      value={editFormData.service}
                      onChange={(e) => setEditFormData({...editFormData, service: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                    <input
                      type="date"
                      value={editFormData.date}
                      onChange={(e) => setEditFormData({...editFormData, date: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
                    <input
                      type="number"
                      value={editFormData.price}
                      onChange={(e) => setEditFormData({...editFormData, price: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Time *</label>
                    <input
                      type="time"
                      value={editFormData.startTime}
                      onChange={(e) => setEditFormData({...editFormData, startTime: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        editOverlap 
                          ? 'border-red-300 focus:ring-red-500' 
                          : 'border-gray-300 focus:ring-sky-400'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Time *</label>
                    <input
                      type="time"
                      value={editFormData.endTime}
                      onChange={(e) => setEditFormData({...editFormData, endTime: e.target.value})}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        editOverlap 
                          ? 'border-red-300 focus:ring-red-500' 
                          : 'border-gray-300 focus:ring-sky-400'
                      }`}
                    />
                  </div>
                </div>

                {editOverlap && editOverlappingAppts.length > 0 && (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-xl p-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Bell className="w-4 h-4 text-amber-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Time Conflict Detected</p>
                        <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                          This time overlaps with {editOverlappingAppts.length} existing appointment{editOverlappingAppts.length > 1 ? 's' : ''}:
                        </p>
                        <div className="mt-2.5 space-y-1.5">
                          {editOverlappingAppts.map(apt => (
                            <div key={apt.id} className="text-xs text-amber-900 bg-white/50 rounded px-2 py-1">
                              • {apt.clientName} - {apt.service} ({apt.startTime} - {apt.endTime})
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-amber-800 mt-2.5 font-medium leading-relaxed">
                          Choose a different time or proceed with caution.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={editFormData.phone}
                      onChange={(e) => setEditFormData({...editFormData, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={editFormData.email}
                      onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={editFormData.status}
                    onChange={(e) => setEditFormData({...editFormData, status: e.target.value as AppointmentStatus})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="no-show">No Show</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={editFormData.notes}
                    onChange={(e) => setEditFormData({...editFormData, notes: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 resize-none"
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex gap-3">
                <button
                  onClick={() => setShowEditAppointment(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEditAppointment}
                  className="flex-1 px-4 py-3 bg-sky-400 text-white rounded-lg hover:bg-sky-500 transition-all font-medium shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
      )}

      {/* Conflict Confirmation Modal */}
      {showConflictModal && conflictingAppointments.length > 0 && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4"
          onClick={() => setShowConflictModal(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 md:px-6 py-4 md:py-6 border-b border-gray-200">
              {/* Mobile Back Button */}
              <button
                onClick={() => setShowConflictModal(false)}
                className="md:hidden p-2 -ml-2 mb-4 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-900" />
              </button>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <Bell className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">Conflicting Appointments</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {conflictingAppointments.length} appointment{conflictingAppointments.length > 1 ? 's' : ''} overlap with this closed block
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-700 mb-4">
                The following appointments will need to be cancelled if you create this closed block:
              </p>
              
              <div className="space-y-3 max-h-60 overflow-y-auto bg-white">
                {conflictingAppointments.map(apt => (
                  <div key={apt.id} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{apt.clientName}</div>
                        <div className="text-sm text-gray-600 mt-1">{apt.service}</div>
                        <div className="text-sm text-gray-500 mt-1">
                          {apt.startTime} - {apt.endTime}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">${apt.price}</div>
                        {apt.phone && (
                          <div className="text-xs text-gray-500 mt-1">{apt.phone}</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Bell className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-900">Cancellation Notifications</p>
                    <p className="text-xs text-red-700 mt-1">
                      If you proceed, clients will be notified via email and SMS about their cancelled appointments
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => {
                  setShowConflictModal(false);
                  setPendingClosedBlock(null);
                }}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (pendingClosedBlock) {
                    // Helper to convert time to minutes
                    const timeToMinutes = (time: string) => {
                      const [timePart, period] = time.split(' ');
                      const [hours, minutes] = timePart.split(':').map(Number);
                      let hour = hours;
                      if (period === 'PM' && hour !== 12) hour += 12;
                      if (period === 'AM' && hour === 12) hour = 0;
                      return hour * 60 + minutes;
                    };

                    // Helper to normalize date to YYYY-MM-DD
                    const toLocalDateString = (date: Date | string): string => {
                      const d = date instanceof Date ? date : new Date(date);
                      const year = d.getFullYear();
                      const month = String(d.getMonth() + 1).padStart(2, '0');
                      const day = String(d.getDate()).padStart(2, '0');
                      return `${year}-${month}-${day}`;
                    };

                    const newStartMinutes = timeToMinutes(pendingClosedBlock.startTime);
                    const newEndMinutes = timeToMinutes(pendingClosedBlock.endTime);
                    const newDateString = toLocalDateString(pendingClosedBlock.date);

                    // Remove conflicting appointments
                    const conflictIds = conflictingAppointments.map(apt => apt.id);
                    setAppointmentsState(prev => prev.filter(apt => !conflictIds.includes(apt.id)));
                    
                    // Remove ONLY overlapping OPEN blocks (closing available time)
                    setOpenBlocks(prev => prev.filter(block => {
                      const blockDateString = toLocalDateString(block.date);
                      if (blockDateString !== newDateString) return true; // Different date, keep it
                      
                      const blockStart = timeToMinutes(block.startTime);
                      const blockEnd = timeToMinutes(block.endTime);
                      
                      // Check for overlap: start1 < end2 && end1 > start2
                      const overlaps = newStartMinutes < blockEnd && newEndMinutes > blockStart;
                      return !overlaps; // Keep only non-overlapping blocks
                    }));

                    // Add the closed block
                    setClosedBlocks(prev => [...prev, pendingClosedBlock]);
                    
                    setShowConflictModal(false);
                    setPendingClosedBlock(null);
                    setShowAddClosedBlock(false);
                    
                    // Reset form
                    setClosedBlockFormData({
                      date: format(selectedDate, 'yyyy-MM-dd'),
                      startTime: '',
                      endTime: '',
                      reason: '',
                      notes: ''
                    });
                  }
                }}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-medium shadow-sm"
              >
                Cancel Appointments & Create Block
              </button>
            </div>
          </div>
        </div>
      )}

      {/* No Gap Available Modal - Split or Find Next */}
      {showNoGapModal && noGapModalData && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4"
          onClick={() => setShowNoGapModal(false)}
        >
          <div 
            className={`rounded-2xl shadow-2xl max-w-lg w-full ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#252a38]') : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${noGapModalData.isClosed ? 'bg-red-100' : 'bg-amber-100'}`}>
                  <Calendar className={`w-6 h-6 ${noGapModalData.isClosed ? 'text-red-600' : 'text-amber-600'}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {noGapModalData.isClosed ? 'Business Closed' : 'No Available Time Slot'}
                  </h3>
                  <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {noGapModalData.isClosed 
                      ? `Closed on ${selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}`
                      : `No continuous ${noGapModalData.totalDuration}-minute slot available on this date`
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className={`text-sm mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {noGapModalData.isClosed 
                  ? "Default business hours show this day as closed for client bookings. You can still manually create appointments, or find the next available date within business hours."
                  : noGapModalData.hasGuests 
                    ? "The selected services and guests require more time than available. You can either split into separate appointments or find the next available date."
                    : "The selected services require more time than available. You can either split into separate appointments or find the next available date."
                }
              </p>
              
              <div className="space-y-3">
                {/* Find Next Available Option */}
                <button
                  onClick={handleFindNextAvailable}
                  className="w-full p-4 bg-blue-50 border-2 border-blue-200 rounded-xl hover:bg-blue-100 hover:border-blue-300 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-gray-900 mb-1">Find Next Available</div>
                      <div className="text-sm text-gray-600">
                        Automatically search for the next date where everyone can fit together
                      </div>
                    </div>
                  </div>
                </button>

                {/* Split Appointments Option */}
                {!noGapModalData.isClosed && noGapModalData.hasGuests && (
                  <button
                    onClick={handleSplitAppointments}
                    className="w-full p-4 bg-purple-50 border-2 border-purple-200 rounded-xl hover:bg-purple-100 hover:border-purple-300 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-purple-600 rounded-lg group-hover:bg-purple-700 transition-colors">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-900 mb-1">Split Appointments</div>
                        <div className="text-sm text-gray-600">
                          Create separate appointments for guests or service groups
                        </div>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setShowNoGapModal(false)}
                className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Validation Modal - Generic Error/Warning/Info Messages */}
      {showValidationModal && validationModalData && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4"
          onClick={() => setShowValidationModal(false)}
        >
          <div 
            className={`rounded-2xl shadow-2xl max-w-lg w-full ${isDark ? (isAbsolute ? 'bg-black' : 'bg-[#252a38]') : 'bg-white'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 border-b ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${
                  validationModalData.type === 'error' ? 'bg-red-100' :
                  validationModalData.type === 'warning' ? 'bg-amber-100' :
                  'bg-blue-100'
                }`}>
                  {validationModalData.type === 'error' ? (
                    <X className="w-6 h-6 text-red-600" />
                  ) : validationModalData.type === 'warning' ? (
                    <AlertCircle className="w-6 h-6 text-amber-600" />
                  ) : (
                    <Calendar className="w-6 h-6 text-blue-600" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {validationModalData.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className={`text-sm whitespace-pre-line ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {validationModalData.message}
              </p>
            </div>

            <div className="p-6 border-t border-gray-200">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowValidationModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
                >
                  Close
                </button>
                {validationModalData.actionButton && (
                  <button
                    onClick={() => {
                      validationModalData.actionButton?.action();
                      setShowValidationModal(false);
                    }}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
                  >
                    {validationModalData.actionButton.label}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      </>
    ) : activeView === 'profile' ? (
      // Profile View - Instagram/Twitter Style
      <div className={`flex-1 overflow-auto transition-colors duration-300 ${
        isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'
      }`}>
        {/* Cover Banner */}
        <div className="relative h-32 md:h-64 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1749215695604-4d98a9338dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIb3VzdG9uJTIwVGV4YXMlMjBza3lsaW5lJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc2ODA5NTM1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Houston skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40"></div>
        </div>

        {/* Profile Content Container */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
          {/* Profile Header */}
          <div className="mb-8 md:mb-12 relative">
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-start mb-6 md:mb-10">
              {/* Top Row: Photo and Info */}
              <div className="flex flex-row gap-4 md:gap-12 items-start w-full">
                {/* Profile Photo - Overlapping banner */}
                <div className="flex-shrink-0 -mt-8 md:-mt-20 flex flex-col items-start md:items-center">
                  <img 
                    src="https://images.unsplash.com/photo-1747832512459-5566e6d0ee5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjgwOTMyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Profile"
                    className={`w-28 h-28 md:w-40 md:h-40 rounded-full object-cover border-4 shadow-lg ${
                      isDark ? 'border-white/20' : 'border-white'
                    }`}
                  />

                </div>

                {/* Profile Info */}
                <div className="flex-1 pt-4 md:pt-8 md:mt-0 w-full md:w-auto" style={{ transform: 'translateY(0)' }}>
                  {/* Username and Share Button */}
                  <div className="mb-3 md:mb-6 text-left">
                    <div className="flex items-center justify-between gap-2 mb-2 md:mb-2 w-full">
                      <div className="flex items-center gap-2">
                        <h1 className={`text-xl md:text-3xl font-light ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>fernandostudio</h1>
                        
                        {/* Rating next to studio name */}
                        <div className="flex items-center gap-1">
                          <span className={`text-sm md:text-base font-semibold ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>4.9</span>
                          <span className="text-yellow-400 text-sm md:text-base">★</span>
                        </div>
                      </div>
                      
                      {/* Share Profile Button */}
                      <button className={`flex items-center justify-center gap-1 md:gap-1.5 px-3 md:px-3 py-1.5 md:py-1.5 border rounded-lg transition-all font-semibold text-xs md:text-xs flex-shrink-0 ${
                        isDark 
                          ? 'bg-transparent border-white/20 text-white hover:bg-white/10' 
                          : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50'
                      }`}>
                        <Share2 className="w-3.5 h-3.5 md:w-3.5 md:h-3.5" />
                        <span className="hidden sm:inline">Share Profile</span>
                        <span className="sm:hidden">Share</span>
                      </button>
                    </div>
                    
                    {/* Person's name */}
                    <div className="mb-2 text-sm md:text-base font-bold text-white">
                      Fernando Martinez
                    </div>
                    <div className={`flex items-center justify-start gap-1.5 md:gap-2 ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      <svg className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-xs md:text-sm">2847 Westheimer Rd, Houston, TX 77098</span>
                    </div>
                  </div>

                  {/* Bio - Desktop Only */}
                  <div className="max-w-2xl text-left hidden md:block">
                    <div className={`leading-relaxed text-sm md:text-base ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Best barber in Houston
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats - Below Profile on Mobile, Inside on Desktop */}
              <div className="w-full md:hidden -mt-2">
                <div className="grid grid-cols-4 gap-1 mb-3">
                  <div className="flex flex-col items-center justify-center">
                    <span className={`font-bold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>342</span>
                    <span className={`text-[10px] ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>appointments</span>
                  </div>
                  <button className="flex flex-col items-center justify-center">
                    <span className={`font-bold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>8.9k</span>
                    <span className={`text-[10px] ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>followers</span>
                  </button>
                  <div className="flex flex-col items-center justify-center">
                    <span className={`font-bold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>1.9k</span>
                    <span className={`text-[10px] ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>saves</span>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className={`font-bold text-sm ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}>12.5k</span>
                    <span className={`text-[10px] ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>visits</span>
                  </div>
                </div>

                {/* Bio - Mobile Only */}
                <div className="max-w-2xl text-left">
                  <div className={`leading-relaxed text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Best barber in Houston
                  </div>
                </div>
              </div>
            </div>

            {/* Stats - Desktop Only (in original position) */}
            <div className="hidden md:flex flex-wrap justify-start gap-3 md:gap-6 mb-3 md:mb-6 -mt-6">
              <div className="flex gap-1.5 md:gap-2">
                <svg className={`w-4 h-4 md:w-5 md:h-5 mt-0.5 flex-shrink-0 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
                </svg>
                <span className={`font-bold text-sm md:text-lg ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>342</span>
                <span className={`text-sm md:text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>appointments</span>
              </div>
              <button className={`flex gap-1.5 md:gap-2 ${
                isDark ? 'hover:text-gray-300' : 'hover:text-gray-600'
              }`}>
                <svg className={`w-4 h-4 md:w-5 md:h-5 mt-0.5 flex-shrink-0 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                </svg>
                <span className={`font-bold text-sm md:text-lg ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>8.9k</span>
                <span className={`text-sm md:text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>followers</span>
              </button>
              <div className="flex gap-1.5 md:gap-2">
                <svg className={`w-4 h-4 md:w-5 md:h-5 mt-0.5 flex-shrink-0 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/>
                </svg>
                <span className={`font-bold text-sm md:text-lg ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>1.9k</span>
                <span className={`text-sm md:text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>saves</span>
              </div>
              <div className="flex gap-1.5 md:gap-2">
                <svg className={`w-4 h-4 md:w-5 md:h-5 mt-0.5 flex-shrink-0 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
                <span className={`font-bold text-sm md:text-lg ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>12.5k</span>
                <span className={`text-sm md:text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>visits</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className={`flex justify-between md:justify-center gap-0 md:gap-12 mb-6 md:mb-8 overflow-x-auto px-0 md:px-8 scrollbar-hide border-t border-b md:border-0 ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
            <button 
              onClick={() => setActiveBusinessTab('posts')}
              className={`flex-1 md:flex-none px-1 md:px-2 py-4 md:py-2 transition-all whitespace-nowrap text-sm md:text-base ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
              } ${
                activeBusinessTab === 'posts' 
                  ? `font-semibold border-t-2 md:border-t-0 md:underline decoration-[3px] md:underline-offset-8 ${isDark ? 'border-white md:decoration-white' : 'border-black md:decoration-black'}` 
                  : 'border-t-2 border-transparent'
              }`}
            >
              <span>Posts</span>
            </button>
            <button 
              onClick={() => setActiveBusinessTab('services')}
              className={`flex-1 md:flex-none px-1 md:px-2 py-4 md:py-2 transition-all whitespace-nowrap text-sm md:text-base ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
              } ${
                activeBusinessTab === 'services' 
                  ? `font-semibold border-t-2 md:border-t-0 md:underline decoration-[3px] md:underline-offset-8 ${isDark ? 'border-white md:decoration-white' : 'border-black md:decoration-black'}` 
                  : 'border-t-2 border-transparent'
              }`}
            >
              <span>Services</span>
            </button>
            <button 
              onClick={() => setActiveBusinessTab('reviews')}
              className={`flex-1 md:flex-none px-1 md:px-2 py-4 md:py-2 transition-all whitespace-nowrap text-sm md:text-base ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
              } ${
                activeBusinessTab === 'reviews' 
                  ? `font-semibold border-t-2 md:border-t-0 md:underline decoration-[3px] md:underline-offset-8 ${isDark ? 'border-white md:decoration-white' : 'border-black md:decoration-black'}` 
                  : 'border-t-2 border-transparent'
              }`}
            >
              <span>Reviews</span>
            </button>
            <button 
              onClick={() => setActiveBusinessTab('hours')}
              className={`flex-1 md:flex-none px-1 md:px-2 py-4 md:py-2 transition-all whitespace-nowrap text-sm md:text-base ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
              } ${
                activeBusinessTab === 'hours' 
                  ? `font-semibold border-t-2 md:border-t-0 md:underline decoration-[3px] md:underline-offset-8 ${isDark ? 'border-white md:decoration-white' : 'border-black md:decoration-black'}` 
                  : 'border-t-2 border-transparent'
              }`}
            >
              <span>Hours</span>
            </button>
            <button 
              onClick={() => setActiveBusinessTab('analytics')}
              className={`flex-1 md:flex-none px-1 md:px-2 py-4 md:py-2 transition-all whitespace-nowrap text-sm md:text-base ${
                isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
              } ${
                activeBusinessTab === 'analytics' 
                  ? `font-semibold border-t-2 md:border-t-0 md:underline decoration-[3px] md:underline-offset-8 ${isDark ? 'border-white md:decoration-white' : 'border-black md:decoration-black'}` 
                  : 'border-t-2 border-transparent'
              }`}
            >
              <span className="text-xs md:text-base">Analytics</span>
            </button>
          </div>

          {/* Tab Content */}
          {activeBusinessTab === 'posts' && (
            <div className="pb-12 md:pb-16 -mx-4 md:-mx-8 lg:-mx-12 px-1">
              {/* Pinterest-Style Masonry Grid - 2 cols mobile, 4 cols desktop */}
              <Masonry 
                columnsCount={masonryColumns}
                gutter="8px"
              >
            {[
              { img: "https://images.unsplash.com/photo-1654097801176-cb1795fd0c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwaGFpcmN1dHxlbnwxfHx8fDE3Njc5MTY4OTV8MA&ixlib=rb-4.1.0&q=80&w=1080", saves: 243, likes: 891, views: 4520 },
              { img: "https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3ODQxOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080", saves: 512, likes: 1230, views: 6780 },
              { img: "https://images.unsplash.com/photo-1759675905700-a1b5efedc05c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwaGFpcmN1dCUyMGZhZGV8ZW58MXx8fHwxNzY3OTE2ODk2fDA&ixlib=rb-4.1.0&q=80&w=1080", saves: 189, likes: 674, views: 3210 },
              { img: "https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2Nzg5OTY0M3ww&ixlib=rb-4.1.0&q=80&w=1080", saves: 421, likes: 982, views: 5430 },
              { img: "https://images.unsplash.com/photo-1656921350183-7935040cf7fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjB0b29scyUyMHNjaXNzb3JzfGVufDF8fHx8MTc2NzkxNjg5N3ww&ixlib=rb-4.1.0&q=80&w=1080", saves: 356, likes: 1045, views: 4890 },
              { img: "https://images.unsplash.com/photo-1547648946-2b1fd7eab923?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBjdXR0aW5nJTIwaGFpcnxlbnwxfHx8fDE3Njc4OTk2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080", saves: 672, likes: 1567, views: 8920 },
              { img: "https://images.unsplash.com/photo-1629881544138-c45fc917eb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwY2hhaXJ8ZW58MXx8fHwxNzY3ODc5MTE5fDA&ixlib=rb-4.1.0&q=80&w=1080", saves: 298, likes: 734, views: 3890 },
              { img: "https://images.unsplash.com/photo-1654097801176-cb1795fd0c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwaGFpcmN1dHxlbnwxfHx8fDE3Njc5MTY4OTV8MA&ixlib=rb-4.1.0&q=80&w=1080", saves: 445, likes: 1123, views: 6210 },
              { img: "https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3ODQxOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080", saves: 387, likes: 891, views: 4560 },
              { img: "https://images.unsplash.com/photo-1759675905700-a1b5efedc05c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwaGFpcmN1dCUyMGZhZGV8ZW58MXx8fHwxNzY3OTE2ODk2fDA&ixlib=rb-4.1.0&q=80&w=1080", saves: 534, likes: 1289, views: 7120 },
              { img: "https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2Nzg5OTY0M3ww&ixlib=rb-4.1.0&q=80&w=1080", saves: 267, likes: 623, views: 2980 },
              { img: "https://images.unsplash.com/photo-1656921350183-7935040cf7fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjB0b29scyUyMHNjaXNzb3JzfGVufDF8fHx8MTc2NzkxNjg5N3ww&ixlib=rb-4.1.0&q=80&w=1080", saves: 412, likes: 967, views: 5340 }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="group relative cursor-pointer mb-2"
                onClick={() => {
                  setSelectedPost(item);
                  setShowFullScreenPost(true);
                }}
              >
                <div className="relative overflow-hidden rounded-lg md:rounded-xl">
                  <img 
                    src={item.img}
                    alt={`Barber work ${idx + 1}`}
                    className="w-full h-auto object-cover transition-all duration-300 group-hover:brightness-90"
                  />
                  {/* Analytics Container - Always Visible */}
                  <div className={`absolute bottom-0 left-0 right-0 px-2 py-2 backdrop-blur-md transition-all duration-300 ${
                    isDark 
                      ? 'bg-black/60' 
                      : 'bg-white/60'
                  }`}>
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 fill-white" />
                        <span className="font-semibold text-xs md:text-sm">{item.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bookmark className="w-3.5 h-3.5 md:w-4 md:h-4 fill-white" />
                        <span className="font-semibold text-xs md:text-sm">{item.saves}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span className="font-semibold text-xs md:text-sm">{item.views}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
              </Masonry>

              {/* Floating Upload Button - Sticky at Bottom Center */}
              <button 
                onClick={() => setShowUploadPost(true)}
                className={`fixed bottom-16 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all font-semibold shadow-2xl z-50 text-sm md:text-base ${
                  isDark 
                    ? 'bg-white text-gray-900 hover:bg-gray-100' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4 md:w-5 md:h-5" />
                <span>Upload</span>
              </button>
            </div>
          )}

          {activeBusinessTab === 'services' && (
            <div className="pb-12 md:pb-16 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-4">
              {/* Services Grid */}
              <div className="space-y-3 md:space-y-4">
                {[
                  { name: 'Classic Haircut', price: 45, duration: '45 min', description: 'Traditional cut with clippers and scissors' },
                  { name: 'Fade & Taper', price: 55, duration: '60 min', description: 'Precision fade with clean taper' },
                  { name: 'Beard Trim & Shape', price: 30, duration: '30 min', description: 'Professional beard grooming and shaping' },
                  { name: 'Hot Towel Shave', price: 40, duration: '45 min', description: 'Straight razor shave with hot towel treatment' },
                  { name: 'Full Service (Cut + Beard)', price: 75, duration: '90 min', description: 'Complete grooming package' },
                  { name: 'Kids Haircut', price: 35, duration: '30 min', description: 'Haircut for children under 12' }
                ].map((service, idx) => (
                  <div 
                    key={idx} 
                    className={`rounded-xl md:rounded-2xl p-4 md:p-6 transition-all duration-300 ${
                      isDark 
                        ? (isAbsolute ? 'bg-white/5 hover:bg-white/[0.07]' : 'bg-[#232938] hover:bg-[#2d3545]') 
                        : 'bg-white hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Service Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-bold text-base md:text-lg mb-2 ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>{service.name}</h3>
                        <p className={`text-xs md:text-sm mb-4 leading-relaxed ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>{service.description}</p>
                        
                        {/* Price & Duration */}
                        <div className="flex items-center gap-4 text-xs md:text-sm">
                          <div className={`flex items-center gap-1.5 font-semibold ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            <DollarSign className="w-4 h-4" />
                            <span>${service.price}</span>
                          </div>
                          <div className={`flex items-center gap-1.5 ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            <Clock className="w-4 h-4" />
                            <span>{service.duration}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex gap-2 flex-shrink-0">
                        <button className={`p-2 rounded-lg transition-colors ${
                          isDark 
                            ? 'hover:bg-white/10 text-gray-400 hover:text-white' 
                            : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
                        }`}>
                          <Edit className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                        <button className={`p-2 rounded-lg transition-colors ${
                          isDark 
                            ? 'hover:bg-red-500/20 text-red-400 hover:text-red-300' 
                            : 'hover:bg-red-50 text-red-500 hover:text-red-600'
                        }`}>
                          <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating Add Service Button */}
              <button 
                className={`fixed bottom-16 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all font-semibold shadow-2xl z-50 text-sm md:text-base ${
                  isDark 
                    ? 'bg-white text-gray-900 hover:bg-gray-100' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                <Plus className="w-4 h-4 md:w-5 md:h-5" />
                <span>Add Service</span>
              </button>
            </div>
          )}

          {activeBusinessTab === 'reviews' && (
            <div className="pb-12 md:pb-16">
              <div className="mb-6 md:mb-8">
                <h2 className={`text-lg md:text-xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>Customer Reviews</h2>
                <p className={`text-xs md:text-sm mt-1 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>See what your clients are saying</p>
              </div>

              {/* Review Summary */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg md:rounded-xl p-4 md:p-8 mb-6 md:mb-8 text-white">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                  <div className="text-center md:text-left">
                    <div className="text-4xl md:text-6xl font-bold mb-2">4.9</div>
                    <div className="flex items-center gap-1 mb-2 justify-center md:justify-start">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 md:w-6 md:h-6 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <div className="text-xs md:text-sm opacity-90">Based on 127 reviews</div>
                  </div>
                  <div className="flex-1 w-full">
                    {[
                      { stars: 5, count: 98, percentage: 77 },
                      { stars: 4, count: 22, percentage: 17 },
                      { stars: 3, count: 5, percentage: 4 },
                      { stars: 2, count: 2, percentage: 2 },
                      { stars: 1, count: 0, percentage: 0 }
                    ].map((rating, idx) => (
                      <div key={idx} className="flex items-center gap-2 md:gap-3 mb-1.5 md:mb-2">
                        <div className="text-xs md:text-sm w-10 md:w-12">{rating.stars} star</div>
                        <div className="flex-1 bg-white/20 rounded-full h-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${rating.percentage}%` }}
                          ></div>
                        </div>
                        <div className="text-xs md:text-sm w-6 md:w-8 text-right">{rating.count}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-3 md:space-y-4">
                {[
                  { name: 'Marcus Johnson', rating: 5, date: '2 days ago', comment: 'Best barber in Houston! Jay always knows exactly what I want. The fade is crisp and clean every time. Highly recommend!' },
                  { name: 'David Rodriguez', rating: 5, date: '1 week ago', comment: 'Incredible attention to detail. The beard sculpting is an art form. Worth every penny!' },
                  { name: 'Chris Williams', rating: 4, date: '2 weeks ago', comment: 'Great experience overall. Very professional shop and skilled barber. Only reason for 4 stars is the wait time, but the quality makes up for it.' },
                  { name: 'Andre Thompson', rating: 5, date: '3 weeks ago', comment: 'Been coming here for 3 years. Jay is the only one I trust with my hair. Consistent quality, cool atmosphere, great conversation.' },
                  { name: 'James Martinez', rating: 5, date: '1 month ago', comment: 'Took my son for his first real haircut. Jay was patient and did an amazing job. We\'ll be back for sure!' }
                ].map((review, idx) => (
                  <div key={idx} className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                    isDark 
                      ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                      : 'bg-white border-gray-200'
                  }`}>
                    <div className="flex items-start justify-between mb-3 gap-3">
                      <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
                        <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                          isDark ? 'bg-white/10 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {review.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="min-w-0">
                          <div className={`font-semibold text-sm md:text-base truncate ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>{review.name}</div>
                          <div className={`text-xs md:text-sm ${
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}>{review.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 md:gap-1 flex-shrink-0">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-3.5 h-3.5 md:w-4 md:h-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className={`leading-relaxed text-sm md:text-base ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>{review.comment}</p>
                    <div className="mt-3 md:mt-4 flex gap-3 md:gap-4">
                      <button className={`text-xs md:text-sm font-medium ${
                        isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                      }`}>Reply</button>
                      <button className={`text-xs md:text-sm font-medium ${
                        isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                      }`}>Share</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeBusinessTab === 'hours' && (
            <div className="pb-12 md:pb-16 -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-4">
              {/* Week Overview Grid */}
              <div className="space-y-3 md:space-y-4">
                {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => {
                  const dayData = businessAvailability[day as keyof typeof businessAvailability];
                  const dayBreaks = businessHoursBreaks[day] || [];
                  const dayLabel = day.charAt(0).toUpperCase() + day.slice(1);
                  
                  // Format time from 24h to 12h
                  const formatTime = (time: string) => {
                    if (!time) return '';
                    const [hours, minutes] = time.split(':').map(Number);
                    const period = hours >= 12 ? 'PM' : 'AM';
                    const displayHours = hours % 12 || 12;
                    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
                  };

                  // Calculate time progress for visual bar
                  const calculateTimeProgress = () => {
                    if (!dayData.isOpen) return { startPercent: 0, durationPercent: 0 };
                    const [startHours, startMinutes] = dayData.start.split(':').map(Number);
                    const [endHours, endMinutes] = dayData.end.split(':').map(Number);
                    const startTime = startHours * 60 + startMinutes;
                    const endTime = endHours * 60 + endMinutes;
                    const dayMinutes = 24 * 60;
                    const startPercent = (startTime / dayMinutes) * 100;
                    const durationPercent = ((endTime - startTime) / dayMinutes) * 100;
                    return { startPercent, durationPercent };
                  };

                  const timeProgress = calculateTimeProgress();

                  return (
                    <div 
                      key={day}
                      className={`relative overflow-hidden rounded-xl md:rounded-2xl border transition-all duration-300 ${ 
                        isDark 
                          ? (isAbsolute ? 'bg-white/5 border-white/10 hover:border-white/20' : 'bg-[#232938] border-white/10 hover:border-white/20') 
                          : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg'
                      }`}
                    >
                      <div className="p-4 md:p-6">
                        {/* Header: Day + Toggle Switch */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <span className={`text-base md:text-lg font-bold ${ 
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>{dayLabel}</span>
                            {!dayData.isOpen && (
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ 
                                isDark ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-600'
                              }`}>
                                Closed
                              </span>
                            )}
                          </div>
                          
                          {/* Modern Toggle Switch */}
                          <button
                            onClick={() => toggleDayOpen(day)}
                            className={`relative inline-flex h-6 w-11 md:h-7 md:w-12 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                              dayData.isOpen 
                                ? (isDark ? 'bg-white focus:ring-white' : 'bg-gray-900 focus:ring-gray-900')
                                : (isDark ? 'bg-white/20 focus:ring-white/50' : 'bg-gray-300 focus:ring-gray-400')
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 md:h-5 md:w-5 transform rounded-full transition-transform duration-200 ${
                                dayData.isOpen 
                                  ? 'translate-x-6 md:translate-x-6 bg-gray-900' 
                                  : 'translate-x-1 bg-white'
                              }`}
                            />
                          </button>
                        </div>

                        {/* Content */}
                        {dayData.isOpen ? (
                          <div className="space-y-4">
                            {/* Time Display with Visual Bar */}
                            <div className="space-y-2">
                              <div className="flex items-baseline justify-between">
                                <div className="flex items-center gap-2">
                                  <Clock className={`w-4 h-4 ${ 
                                    isDark ? 'text-gray-400' : 'text-gray-500'
                                  }`} />
                                  <span className={`text-sm md:text-base font-semibold ${ 
                                    isDark ? 'text-white' : 'text-gray-900'
                                  }`}>
                                    {formatTime(dayData.start)} – {formatTime(dayData.end)}
                                  </span>
                                </div>
                                <button
                                  onClick={() => openEditHoursModal(day)}
                                  className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${ 
                                    isDark 
                                      ? 'text-white bg-white/10 hover:bg-white/20' 
                                      : 'text-gray-900 bg-gray-100/80 hover:bg-gray-200'
                                  }`}
                                >
                                  Edit
                                </button>
                              </div>
                              
                              {/* Visual Timeline Bar */}
                              <div className={`relative h-2 rounded-full overflow-hidden ${ 
                                isDark ? 'bg-white/5' : 'bg-gray-100'
                              }`}>
                                <div 
                                  className={`absolute h-full rounded-full transition-all duration-500 ${ 
                                    isDark ? 'bg-white' : 'bg-gray-900'
                                  }`}
                                  style={{
                                    left: `${timeProgress.startPercent}%`,
                                    width: `${timeProgress.durationPercent}%`
                                  }}
                                />
                              </div>
                            </div>

                            {/* Breaks Section */}
                            {dayBreaks.length > 0 && (
                              <div className={`border-t pt-3 space-y-2 ${ 
                                isDark ? 'border-white/10' : 'border-gray-200'
                              }`}>
                                <div className="flex items-center gap-2 mb-2">
                                  <Coffee className={`w-3.5 h-3.5 ${ 
                                    isDark ? 'text-gray-500' : 'text-gray-400'
                                  }`} />
                                  <span className={`text-xs font-semibold uppercase tracking-wide ${ 
                                    isDark ? 'text-gray-500' : 'text-gray-400'
                                  }`}>
                                    Breaks
                                  </span>
                                </div>
                                {dayBreaks.map((breakItem) => (
                                  <div 
                                    key={breakItem.id}
                                    className={`group flex items-center justify-between p-2 md:p-3 rounded-lg transition-colors ${ 
                                      isDark 
                                        ? 'bg-white/5 hover:bg-white/10' 
                                        : 'bg-gray-50 hover:bg-gray-100'
                                    }`}
                                  >
                                    <div className="flex-1">
                                      <div className={`text-sm font-medium ${ 
                                        isDark ? 'text-white' : 'text-gray-900'
                                      }`}>
                                        {breakItem.label}
                                      </div>
                                      <div className={`text-xs mt-0.5 ${ 
                                        isDark ? 'text-gray-400' : 'text-gray-500'
                                      }`}>
                                        {formatTime(breakItem.start)} – {formatTime(breakItem.end)}
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                      <button 
                                        onClick={() => handleEditBreak(day, breakItem)}
                                        className={`p-1.5 rounded-md transition-colors ${ 
                                          isDark 
                                            ? 'hover:bg-white/10 text-gray-400 hover:text-white' 
                                            : 'hover:bg-white text-gray-500 hover:text-gray-900'
                                        }`}
                                      >
                                        <Edit className="w-3.5 h-3.5" />
                                      </button>
                                      <button 
                                        onClick={() => handleDeleteBreak(day, breakItem.id)}
                                        className={`p-1.5 rounded-md transition-colors ${ 
                                          isDark 
                                            ? 'hover:bg-red-500/20 text-red-400 hover:text-red-300' 
                                            : 'hover:bg-red-50 text-red-500 hover:text-red-600'
                                        }`}
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Add Break Button */}
                            <button 
                              onClick={() => handleAddBreak(day)}
                              className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border-2 border-dashed text-sm font-medium transition-all ${ 
                                isDark 
                                  ? 'border-white/10 text-gray-400 hover:border-white/20 hover:text-white hover:bg-white/5' 
                                  : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 hover:bg-gray-50'
                              }`}
                            >
                              <Plus className="w-4 h-4" />
                              Add Break
                            </button>
                          </div>
                        ) : (
                          <div className={`text-center py-6 ${ 
                            isDark ? 'text-gray-500' : 'text-gray-400'
                          }`}>
                            <Ban className="w-8 h-8 mx-auto mb-2 opacity-30" />
                            <p className="text-sm">No hours set for this day</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Save Button */}
              <button 
                className={`fixed bottom-16 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full transition-all font-semibold shadow-2xl z-50 text-sm md:text-base ${
                  isDark 
                    ? 'bg-white text-gray-900 hover:bg-gray-100' 
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                <Check className="w-4 h-4 md:w-5 md:h-5" />
                <span>Save Hours</span>
              </button>

              {/* Break Edit/Add Modal */}
              {showBreakModal && (
                <div 
                  className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4"
                  onClick={() => setShowBreakModal(false)}
                >
                  <div 
                    className={`w-full max-w-md rounded-xl md:rounded-2xl p-6 md:p-8 ${
                      isDark 
                        ? (isAbsolute ? 'bg-black border border-white/10' : 'bg-[#1a1f2e]') 
                        : 'bg-white'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className={`text-lg md:text-xl font-bold ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {editingBreak ? 'Edit Break' : 'Add Break'}
                      </h3>
                      <button 
                        onClick={() => setShowBreakModal(false)}
                        className={`p-2 rounded-lg transition-colors ${
                          isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                        }`}
                      >
                        <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Break Label */}
                      <div>
                        <label className={`block text-sm font-medium mb-2 ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Break Name
                        </label>
                        <input
                          type="text"
                          value={breakFormData.label}
                          onChange={(e) => setBreakFormData(prev => ({ ...prev, label: e.target.value }))}
                          placeholder="e.g., Lunch, Coffee Break"
                          className={`w-full px-4 py-2.5 rounded-lg border text-sm md:text-base focus:outline-none focus:ring-2 ${
                            isDark 
                              ? 'bg-white/5 border-white/10 text-white focus:ring-white/30 placeholder-gray-500' 
                              : 'border-gray-300 focus:ring-gray-900'
                          }`}
                        />
                      </div>

                      {/* Time Range */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            Start Time
                          </label>
                          <input
                            type="time"
                            value={breakFormData.start}
                            onChange={(e) => setBreakFormData(prev => ({ ...prev, start: e.target.value }))}
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm md:text-base focus:outline-none focus:ring-2 ${
                              isDark 
                                ? 'bg-white/5 border-white/10 text-white focus:ring-white/30' 
                                : 'border-gray-300 focus:ring-gray-900'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            End Time
                          </label>
                          <input
                            type="time"
                            value={breakFormData.end}
                            onChange={(e) => setBreakFormData(prev => ({ ...prev, end: e.target.value }))}
                            className={`w-full px-4 py-2.5 rounded-lg border text-sm md:text-base focus:outline-none focus:ring-2 ${
                              isDark 
                                ? 'bg-white/5 border-white/10 text-white focus:ring-white/30' 
                                : 'border-gray-300 focus:ring-gray-900'
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setShowBreakModal(false)}
                        className={`flex-1 px-4 py-2.5 rounded-lg font-semibold transition-colors ${
                          isDark 
                            ? 'bg-white/10 text-white hover:bg-white/20' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveBreak}
                        className={`flex-1 px-4 py-2.5 rounded-lg font-semibold transition-colors ${
                          isDark 
                            ? 'bg-white text-gray-900 hover:bg-gray-100' 
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        {editingBreak ? 'Save Changes' : 'Add Break'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Edit Hours Modal */}
              {showEditHoursModal && editingHoursDay && (
                <div 
                  className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] p-4"
                  onClick={() => setShowEditHoursModal(false)}
                >
                  <div 
                    className={`w-full max-w-md rounded-xl md:rounded-2xl p-6 md:p-8 ${
                      isDark 
                        ? (isAbsolute ? 'bg-black border border-white/10' : 'bg-[#1a1f2e]') 
                        : 'bg-white'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className={`text-lg md:text-xl font-bold ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                          Edit Hours
                        </h3>
                        <p className={`text-sm mt-1 ${
                          isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {editingHoursDay.charAt(0).toUpperCase() + editingHoursDay.slice(1)}
                        </p>
                      </div>
                      <button 
                        onClick={() => setShowEditHoursModal(false)}
                        className={`p-2 rounded-lg transition-colors ${
                          isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                        }`}
                      >
                        <X className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Time Range */}
                      <div className="grid grid-cols-2 gap-4">
                        {/* Opening Time */}
                        <div className="relative">
                          <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Opening Time</label>
                          <input
                            type="text"
                            value={hoursFormData.start ? allTimeSlots.find(t => t.value === hoursFormData.start)?.label || hoursFormData.start : ''}
                            onFocus={() => setShowHoursStartTimeDropdown(true)}
                            onBlur={() => setTimeout(() => setShowHoursStartTimeDropdown(false), 200)}
                            placeholder="Select time"
                            readOnly
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                              isDark 
                                ? (isAbsolute 
                                    ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                    : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                                : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                            }`}
                          />
                          {showHoursStartTimeDropdown && (
                            <div className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                              <div className="p-1.5 space-y-0.5">
                                {allTimeSlots.map(slot => {
                                  const isSelected = hoursFormData.start === slot.value;
                                  return (
                                    <button
                                      key={slot.value}
                                      type="button"
                                      onClick={() => {
                                        setHoursFormData(prev => ({ ...prev, start: slot.value }));
                                        setShowHoursStartTimeDropdown(false);
                                      }}
                                      className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                        isDark
                                          ? isSelected 
                                            ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                            : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                          : isSelected 
                                            ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                            : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                      }`}
                                    >
                                      {slot.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Closing Time */}
                        <div className="relative">
                          <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Closing Time</label>
                          <input
                            type="text"
                            value={hoursFormData.end ? allTimeSlots.find(t => t.value === hoursFormData.end)?.label || hoursFormData.end : ''}
                            onFocus={() => setShowHoursEndTimeDropdown(true)}
                            onBlur={() => setTimeout(() => setShowHoursEndTimeDropdown(false), 200)}
                            placeholder="Select time"
                            readOnly
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 text-sm cursor-pointer transition-all ${
                              isDark 
                                ? (isAbsolute 
                                    ? 'bg-black text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500'
                                    : 'bg-[#343949] text-white border-white/20 hover:border-white/30 focus:border-white focus:ring-white placeholder:text-gray-500')
                                : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400 focus:border-black focus:ring-black'
                            }`}
                          />
                          {showHoursEndTimeDropdown && (
                            <div className={`absolute top-full left-0 right-0 mt-1.5 border rounded-lg shadow-lg max-h-48 overflow-y-auto z-20 ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#343949] border-white/10') : 'bg-white border-gray-200'}`}>
                              <div className="p-1.5 space-y-0.5">
                                {allTimeSlots
                                  .filter(slot => {
                                    // Only show times after the start time
                                    const startIndex = hoursFormData.start 
                                      ? allTimeSlots.findIndex(t => t.value === hoursFormData.start)
                                      : -1;
                                    const currentIndex = allTimeSlots.findIndex(t => t.value === slot.value);
                                    return startIndex === -1 || currentIndex > startIndex;
                                  })
                                  .map(slot => {
                                    const isSelected = hoursFormData.end === slot.value;
                                    return (
                                      <button
                                        key={slot.value}
                                        type="button"
                                        onClick={() => {
                                          setHoursFormData(prev => ({ ...prev, end: slot.value }));
                                          setShowHoursEndTimeDropdown(false);
                                        }}
                                        className={`w-full px-3 py-2 rounded-md text-left transition-all duration-150 text-sm ${
                                          isDark
                                            ? isSelected 
                                              ? 'bg-white/10 border border-white/20 text-white font-semibold' 
                                              : 'hover:bg-white/5 border border-transparent hover:border-white/10 text-gray-300'
                                            : isSelected 
                                              ? 'bg-gray-100 border border-gray-300 text-gray-900 font-semibold' 
                                              : 'hover:bg-gray-50 border border-transparent hover:border-gray-300 text-gray-900'
                                        }`}
                                      >
                                        {slot.label}
                                      </button>
                                    );
                                  })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setShowEditHoursModal(false)}
                        className={`flex-1 px-4 py-2.5 rounded-lg font-semibold transition-colors ${
                          isDark 
                            ? 'bg-white/10 text-white hover:bg-white/20' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={saveEditedHours}
                        className={`flex-1 px-4 py-2.5 rounded-lg font-semibold transition-colors ${
                          isDark 
                            ? 'bg-white text-gray-900 hover:bg-gray-100' 
                            : 'bg-gray-900 text-white hover:bg-gray-800'
                        }`}
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeBusinessTab === 'analytics' && (
            <div className="pb-12 md:pb-16">
              <div className="mb-6 md:mb-8">
                <h2 className={`text-lg md:text-xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>Media Analytics</h2>
                <p className={`text-xs md:text-sm mt-1 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>Track your content performance and audience engagement</p>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-6 md:mb-8">
                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Total Views</span>
                    <Eye className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>24.8K</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+12.5%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>

                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Total Likes</span>
                    <Heart className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>18.4K</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+15.8%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>

                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Total Saves</span>
                    <Bookmark className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>5.2K</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+28.3%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>

                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Engagement Rate</span>
                    <TrendingUp className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>8.2%</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+2.1%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>

                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Profile Visits</span>
                    <Users className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>3.2K</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+18.3%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>

                <div className={`border rounded-lg md:rounded-xl p-4 md:p-6 ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs md:text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>Bookings from Profile</span>
                    <Calendar className={`w-4 h-4 md:w-5 md:h-5 ${
                      isDark ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className={`text-2xl md:text-3xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>142</div>
                  <div className="flex items-center gap-1 mt-2 text-xs md:text-sm">
                    <span className="text-green-600 font-semibold">+24.7%</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>vs last month</span>
                  </div>
                </div>
              </div>

              {/* Top Performing Posts */}
              <div className={`border rounded-lg md:rounded-xl p-4 md:p-8 mb-6 md:mb-8 ${
                isDark 
                  ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') 
                  : 'bg-white border-gray-200'
              }`}>
                <div className="mb-4 md:mb-6">
                  <h3 className={`font-bold text-base md:text-lg mb-1 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>Top Performing Posts</h3>
                  <p className={`text-xs md:text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>Your most viewed and engaged content this month</p>
                </div>

                <div className="space-y-3 md:space-y-4">
                  {[
                    { img: "https://images.unsplash.com/photo-1654097801176-cb1795fd0c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXIlMjBzaG9wJTIwaGFpcmN1dHxlbnwxfHx8fDE3Njc5MTY4OTV8MA&ixlib=rb-4.1.0&q=80&w=1080", views: "2,845", likes: "412", comments: "28", shares: "18" },
                    { img: "https://images.unsplash.com/photo-1759675905700-a1b5efedc05c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwaGFpcmN1dCUyMGZhZGV8ZW58MXx8fHwxNzY3OTE2ODk2fDA&ixlib=rb-4.1.0&q=80&w=1080", views: "2,234", likes: "387", comments: "32", shares: "15" },
                    { img: "https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2Nzg5OTY0M3ww&ixlib=rb-4.1.0&q=80&w=1080", views: "1,923", likes: "298", comments: "19", shares: "12" },
                  ].map((post, idx) => (
                    <div key={idx} className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-6 p-3 md:p-4 rounded-lg ${
                      isDark 
                        ? (isAbsolute ? 'bg-white/5' : 'bg-black/20') 
                        : 'bg-gray-50'
                    }`}>
                      <img src={post.img} alt="Post" className="w-full sm:w-20 md:w-24 h-40 sm:h-20 md:h-24 rounded-lg object-cover flex-shrink-0" />
                      <div className="flex-1 w-full">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6">
                          <div>
                            <div className={`text-xs md:text-sm mb-1 ${
                              isDark ? 'text-gray-400' : 'text-gray-500'
                            }`}>Views</div>
                            <div className={`text-base md:text-lg font-bold ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>{post.views}</div>
                          </div>
                          <div>
                            <div className={`text-xs md:text-sm mb-1 ${
                              isDark ? 'text-gray-400' : 'text-gray-500'
                            }`}>Likes</div>
                            <div className={`text-base md:text-lg font-bold ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>{post.likes}</div>
                          </div>
                          <div>
                            <div className={`text-xs md:text-sm mb-1 ${
                              isDark ? 'text-gray-400' : 'text-gray-500'
                            }`}>Comments</div>
                            <div className={`text-base md:text-lg font-bold ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>{post.comments}</div>
                          </div>
                          <div>
                            <div className={`text-xs md:text-sm mb-1 ${
                              isDark ? 'text-gray-400' : 'text-gray-500'
                            }`}>Shares</div>
                            <div className={`text-base md:text-lg font-bold ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>{post.shares}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Audience Demographics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-xl p-8">
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">Audience Age Range</h3>
                    <p className="text-sm text-gray-500">Distribution of your followers by age</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { range: "18-24", percentage: 15 },
                      { range: "25-34", percentage: 42 },
                      { range: "35-44", percentage: 28 },
                      { range: "45-54", percentage: 12 },
                      { range: "55+", percentage: 3 },
                    ].map((age, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">{age.range}</span>
                          <span className="text-sm font-bold text-gray-900">{age.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#3b82f6] h-2 rounded-full" 
                            style={{ width: `${age.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-8">
                  <div className="mb-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">Peak Engagement Times</h3>
                    <p className="text-sm text-gray-500">When your audience is most active</p>
                  </div>
                  <div className="space-y-4">
                    {[
                      { day: "Monday", time: "6:00 PM - 9:00 PM", engagement: 82 },
                      { day: "Tuesday", time: "7:00 PM - 10:00 PM", engagement: 75 },
                      { day: "Wednesday", time: "6:00 PM - 9:00 PM", engagement: 78 },
                      { day: "Thursday", time: "7:00 PM - 10:00 PM", engagement: 88 },
                      { day: "Friday", time: "5:00 PM - 8:00 PM", engagement: 95 },
                      { day: "Saturday", time: "12:00 PM - 3:00 PM", engagement: 92 },
                      { day: "Sunday", time: "1:00 PM - 4:00 PM", engagement: 68 },
                    ].map((slot, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{slot.day}</div>
                          <div className="text-xs text-gray-500">{slot.time}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#3b82f6] h-2 rounded-full" 
                              style={{ width: `${slot.engagement}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold text-gray-900 w-8">{slot.engagement}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeBusinessTab === 'about' && (
            <div className="pb-12">
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900">About Your Business</h2>
                <p className="text-sm text-gray-500 mt-1">Update your business information and story</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Business Name</label>
                    <input 
                      type="text"
                      defaultValue="Cuts by J - Houston's Premier Barber"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Bio</label>
                    <textarea 
                      rows={6}
                      defaultValue="Master barber with 15+ years of experience specializing in fades, tapers, and beard sculpting. Creating precision cuts and building relationships one client at a time in downtown Houston."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
                      <input 
                        type="tel"
                        defaultValue="(713) 555-0123"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                      <input 
                        type="email"
                        defaultValue="jay@cutsbyj.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Address</label>
                    <input 
                      type="text"
                      defaultValue="123 Main Street, Downtown Houston, TX 77002"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Website</label>
                    <input 
                      type="url"
                      defaultValue="https://cutsbyj.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>

                  <div className="pt-4">
                    <button className="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Upload Post Modal */}
          {showUploadPost && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex items-center justify-between">
                  {/* Mobile Back Button */}
                  <button 
                    onClick={() => setShowUploadPost(false)}
                    className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-900" />
                  </button>

                  <h2 className="text-lg md:text-xl font-bold text-gray-900">Upload New Post</h2>
                  
                  {/* Desktop Close Button */}
                  <button 
                    onClick={() => setShowUploadPost(false)}
                    className="hidden md:block p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Upload Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors cursor-pointer">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Caption */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Caption</label>
                    <textarea 
                      rows={4}
                      placeholder="Write a caption for your post..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                    />
                  </div>

                  {/* Tags */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Tags (Optional)</label>
                    <input 
                      type="text"
                      placeholder="fade, haircut, beard, etc..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                    <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <button 
                      onClick={() => setShowUploadPost(false)}
                      className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                    <button className="flex-1 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-semibold">
                      Publish Post
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    ) : activeView === 'analytics' ? (
      // Analytics View
      <div className={`flex-1 overflow-auto transition-colors duration-300 ${
        isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8">
          <div className="mb-4 md:mb-8">
            <h1 className={`text-xl md:text-3xl font-bold mb-1 md:mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Business Analytics
            </h1>
            <p className={`text-sm md:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Track your performance and grow your business
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-4 md:mb-8">
            {[
              { label: 'Total Revenue', value: '$12,450', change: '+12%', icon: DollarSign, color: 'emerald' },
              { label: 'Total Appointments', value: '248', change: '+8%', icon: Calendar, color: 'blue' },
              { label: 'New Clients', value: '42', change: '+15%', icon: Users, color: 'purple' },
              { label: 'Avg Rating', value: '4.9', change: '+0.2', icon: Star, color: 'yellow' },
            ].map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={idx}
                  className={`p-3 md:p-6 rounded-xl border ${
                    isDark ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2 md:mb-4">
                    <IconComponent className={`w-5 h-5 md:w-8 md:h-8 text-${stat.color}-500`} />
                    <span className={`text-xs md:text-sm font-semibold text-${stat.color}-500`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className={`text-xl md:text-3xl font-bold mb-0.5 md:mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-6">
            <div className={`p-4 md:p-6 rounded-xl border ${
              isDark ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-base md:text-lg font-bold mb-3 md:mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Revenue Trend
              </h3>
              <div className={`h-48 md:h-64 flex items-center justify-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <BarChart2 className="w-12 h-12 md:w-16 md:h-16 opacity-20" />
                <span className="ml-3 md:ml-4 text-sm md:text-base">Chart visualization coming soon</span>
              </div>
            </div>

            <div className={`p-4 md:p-6 rounded-xl border ${
              isDark ? (isAbsolute ? 'bg-white/5 border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-base md:text-lg font-bold mb-3 md:mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Popular Services
              </h3>
              <div className="space-y-3 md:space-y-4">
                {[
                  { name: 'Haircut & Style', bookings: 124, revenue: '$6,200' },
                  { name: 'Beard Trim', bookings: 89, revenue: '$2,670' },
                  { name: 'Hot Towel Shave', bookings: 35, revenue: '$1,750' },
                ].map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div>
                      <div className={`text-sm md:text-base font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {service.name}
                      </div>
                      <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {service.bookings} bookings
                      </div>
                    </div>
                    <div className={`text-sm md:text-base font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      {service.revenue}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : activeView === 'clients' ? (
      // Clients View
      <div className={`flex-1 overflow-auto transition-colors duration-300 ${
        isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8">
          <div className="mb-4 md:mb-8 flex items-center justify-between">
            <div>
              <h1 className={`text-xl md:text-3xl font-bold mb-1 md:mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Clients
              </h1>
              <p className={`text-sm md:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Manage your client relationships
              </p>
            </div>
            <button className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 text-sm md:text-base rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors">
              <UserPlus className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Add Client</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-4 md:mb-6">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 ${
                isDark ? 'text-gray-400' : 'text-gray-500'
              }`} />
              <input
                type="text"
                placeholder="Search clients..."
                className={`w-full pl-9 md:pl-10 pr-4 py-2 md:py-3 text-sm md:text-base rounded-lg border ${
                  isDark 
                    ? (isAbsolute ? 'bg-white/5 border-white/10 text-white placeholder-gray-400' : 'bg-[#232938] border-white/10 text-white placeholder-gray-400')
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-sky-500`}
              />
            </div>
          </div>

          {/* Clients List */}
          <div className="space-y-3 md:space-y-4">
            {[
              { name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '(555) 123-4567', appointments: 12, lastVisit: 'Jan 15, 2025' },
              { name: 'Mike Rodriguez', email: 'mike.r@email.com', phone: '(555) 234-5678', appointments: 8, lastVisit: 'Jan 14, 2025' },
              { name: 'Emily Chen', email: 'emily.c@email.com', phone: '(555) 345-6789', appointments: 15, lastVisit: 'Jan 13, 2025' },
              { name: 'James Wilson', email: 'james.w@email.com', phone: '(555) 456-7890', appointments: 6, lastVisit: 'Jan 12, 2025' },
              { name: 'Maria Garcia', email: 'maria.g@email.com', phone: '(555) 567-8901', appointments: 20, lastVisit: 'Jan 10, 2025' },
            ].map((client, idx) => (
              <div
                key={idx}
                className={`p-3 md:p-6 rounded-xl border ${
                  isDark ? (isAbsolute ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-[#232938] border-white/10 hover:bg-[#2d3545]') : 'bg-white border-gray-200 hover:bg-gray-50'
                } transition-colors cursor-pointer`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
                    <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-sm md:text-lg flex-shrink-0 ${
                      isDark ? 'bg-sky-500/20 text-sky-400' : 'bg-sky-100 text-sky-600'
                    }`}>
                      {client.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-sm md:text-base font-semibold truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {client.name}
                      </div>
                      <div className={`text-xs md:text-sm truncate ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {client.email}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:gap-8 flex-shrink-0">
                    <div className="text-center hidden sm:block">
                      <div className={`text-xs md:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Appointments
                      </div>
                      <div className={`text-base md:text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {client.appointments}
                      </div>
                    </div>
                    <div className="text-center hidden md:block">
                      <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Last Visit
                      </div>
                      <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {client.lastVisit}
                      </div>
                    </div>
                    <button className={`p-1.5 md:p-2 rounded-lg flex-shrink-0 ${
                      isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                    }`}>
                      <MoreHorizontal className={`w-4 h-4 md:w-5 md:h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ) : activeView === 'settings' ? (
      // Global Settings View - iOS Style
      <div className={`flex-1 overflow-auto transition-colors duration-300 ${
        isDark ? (isAbsolute ? 'bg-black' : 'bg-[#1a1f2e]') : 'bg-[#f2f2f7]'
      }`}>
        <div className="max-w-2xl mx-auto p-4 md:p-6 pb-24">
          {/* Header - Simple, minimal */}
          <div className="mb-6 px-1">
            <h1 className={`text-[34px] font-bold tracking-tight mb-1 ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              Settings
            </h1>
          </div>

          {/* Theme Section */}
          <div className="mb-8">
            <div className={`rounded-xl overflow-hidden ${
              isDark ? (isAbsolute ? 'bg-white/[0.05]' : 'bg-white/[0.05]') : 'bg-white'
            }`}>
              <div className={`px-4 py-3.5 flex items-center justify-between border-b ${
                isDark ? 'border-white/[0.08]' : 'border-gray-200/60'
              }`}>
                <div className="flex items-center gap-3">
                  <Moon className={`w-[22px] h-[22px] ${
                    isDark ? 'text-white/90' : 'text-black/80'
                  }`} />
                  <span className={`text-[17px] ${
                    isDark ? 'text-white' : 'text-black'
                  }`}>
                    Theme
                  </span>
                </div>
              </div>
              
              {/* Theme Options */}
              <button
                onClick={() => setThemeMode('light')}
                className={`w-full px-4 py-3.5 flex items-center justify-between border-b transition-colors ${
                  isDark ? 'border-white/[0.08] hover:bg-white/[0.03]' : 'border-gray-200/60 hover:bg-gray-50/50'
                }`}
              >
                <span className={`text-[17px] ${
                  isDark ? 'text-white/90' : 'text-black/90'
                }`}>
                  Light
                </span>
                {themeMode === 'light' && (
                  <CheckCircle className="w-[22px] h-[22px] text-[#007AFF]" />
                )}
              </button>

              <button
                onClick={() => setThemeMode('dark')}
                className={`w-full px-4 py-3.5 flex items-center justify-between border-b transition-colors ${
                  isDark ? 'border-white/[0.08] hover:bg-white/[0.03]' : 'border-gray-200/60 hover:bg-gray-50/50'
                }`}
              >
                <span className={`text-[17px] ${
                  isDark ? 'text-white/90' : 'text-black/90'
                }`}>
                  Dark
                </span>
                {themeMode === 'dark' && (
                  <CheckCircle className="w-[22px] h-[22px] text-[#007AFF]" />
                )}
              </button>

              <button
                onClick={() => setThemeMode('absolute')}
                className={`w-full px-4 py-3.5 flex items-center justify-between transition-colors ${
                  isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-gray-50/50'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className={`text-[17px] ${
                    isDark ? 'text-white/90' : 'text-black/90'
                  }`}>
                    Absolute Dark
                  </span>
                  <span className={`text-[13px] ${
                    isDark ? 'text-white/40' : 'text-black/40'
                  }`}>
                    Pure black background
                  </span>
                </div>
                {themeMode === 'absolute' && (
                  <CheckCircle className="w-[22px] h-[22px] text-[#007AFF]" />
                )}
              </button>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="mb-8">
            <h2 className={`text-[13px] font-semibold uppercase tracking-wider mb-2 px-4 ${
              isDark ? 'text-white/40' : 'text-black/40'
            }`}>
              Notifications
            </h2>
            <div className={`rounded-xl overflow-hidden ${
              isDark ? (isAbsolute ? 'bg-white/[0.05]' : 'bg-white/[0.05]') : 'bg-white'
            }`}>
              <div className={`px-4 py-3.5 flex items-center justify-between border-b ${
                isDark ? 'border-white/[0.08]' : 'border-gray-200/60'
              }`}>
                <div className="flex items-center gap-3">
                  <Bell className={`w-[22px] h-[22px] ${
                    isDark ? 'text-white/90' : 'text-black/80'
                  }`} />
                  <span className={`text-[17px] ${
                    isDark ? 'text-white' : 'text-black'
                  }`}>
                    Push Notifications
                  </span>
                </div>
                <button
                  className={`relative inline-flex h-[31px] w-[51px] items-center rounded-full transition-colors ${
                    isDark ? 'bg-[#34C759]' : 'bg-[#34C759]'
                  }`}
                >
                  <span className="inline-block h-[27px] w-[27px] transform rounded-full bg-white shadow-sm translate-x-[22px] transition-transform" />
                </button>
              </div>
              
              <div className={`px-4 py-3.5 flex items-center justify-between ${
                isDark ? '' : ''
              }`}>
                <div className="flex items-center gap-3">
                  <Mail className={`w-[22px] h-[22px] ${
                    isDark ? 'text-white/90' : 'text-black/80'
                  }`} />
                  <span className={`text-[17px] ${
                    isDark ? 'text-white' : 'text-black'
                  }`}>
                    Email Notifications
                  </span>
                </div>
                <button
                  className={`relative inline-flex h-[31px] w-[51px] items-center rounded-full transition-colors ${
                    isDark ? 'bg-[#34C759]' : 'bg-[#34C759]'
                  }`}
                >
                  <span className="inline-block h-[27px] w-[27px] transform rounded-full bg-white shadow-sm translate-x-[22px] transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Business Hours Section */}
          <div className="mb-8">
            <h2 className={`text-[13px] font-semibold uppercase tracking-wider mb-2 px-4 ${
              isDark ? 'text-white/40' : 'text-black/40'
            }`}>
              Business
            </h2>
            <div className={`rounded-xl overflow-hidden ${
              isDark ? (isAbsolute ? 'bg-white/[0.05]' : 'bg-white/[0.05]') : 'bg-white'
            }`}>
              <div className={`px-4 py-3.5 flex items-center justify-between ${
                isDark ? '' : ''
              }`}>
                <div className="flex items-center gap-3">
                  <Clock className={`w-[22px] h-[22px] ${
                    isDark ? 'text-white/90' : 'text-black/80'
                  }`} />
                  <div>
                    <div className={`text-[17px] ${
                      isDark ? 'text-white' : 'text-black'
                    }`}>
                      Operating Hours
                    </div>
                    <div className={`text-[13px] ${
                      isDark ? 'text-white/40' : 'text-black/40'
                    }`}>
                      8:00 AM - 6:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Account Section */}
          <div className="mb-8">
            <div className={`rounded-xl overflow-hidden ${
              isDark ? (isAbsolute ? 'bg-white/[0.05]' : 'bg-white/[0.05]') : 'bg-white'
            }`}>
              <button
                onClick={() => {
                  toast.success('Logged out successfully');
                  // Add logout logic here
                }}
                className={`w-full px-4 py-3.5 flex items-center justify-center gap-3 transition-colors ${
                  isDark ? 'hover:bg-white/[0.03]' : 'hover:bg-gray-50/50'
                }`}
              >
                <LogOut className={`w-[22px] h-[22px] ${
                  isDark ? 'text-red-400' : 'text-[#FF3B30]'
                }`} />
                <span className={`text-[17px] font-medium ${
                  isDark ? 'text-red-400' : 'text-[#FF3B30]'
                }`}>
                  Log Out
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    ) : null}
      </div>
    </div>
    
    {/* Full-Screen Settings View */}
    {showSettings && activeView === 'appointments' && (
      <SettingsView
        onClose={() => setShowSettings(false)}
        appointmentCardStyle={appointmentCardStyle}
        setAppointmentCardStyle={setAppointmentCardStyle}
        autoFitGapEnabled={autoFitGapEnabled}
        setAutoFitGapEnabled={setAutoFitGapEnabled}
        showAddAppointmentPrompts={showAddAppointmentPrompts}
        setShowAddAppointmentPrompts={setShowAddAppointmentPrompts}
        sampleAppointments={appointments}
        isDarkMode={isDarkMode}
      />
    )}

    {/* Profile Settings View */}
    {showSettings && activeView === 'profile' && (
      <ProfileSettingsView
        onClose={() => setShowSettings(false)}
        isDarkMode={isDarkMode}
        themeMode={themeMode}
      />
    )}
    
    {/* Date Range Picker Portal */}
    <DropdownPortal
      triggerRef={rangePickerTriggerRef}
      isOpen={showRangePicker}
      align="center"
      width="420px"
      offsetY={8}
    >
      <div className={`border rounded-lg shadow-2xl p-6 ${isDarkMode ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'}`} ref={rangePickerRef}>
        <div className="flex items-center justify-between mb-4">
          <h4 className={`font-semibold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {rangePickerMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h4>
          <div className="flex gap-1">
            <button
              onClick={goToRangePickerPreviousMonth}
              className={`p-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-100 text-gray-900'}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goToRangePickerNextMonth}
              className={`p-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-white/10 text-white' : 'hover:bg-gray-100 text-gray-900'}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div>
          <div className="grid grid-cols-7 gap-2 mb-3">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className={`text-sm text-center font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {generateRangePickerCalendar().map((dayObj, idx) => {
              if (!dayObj.isCurrentMonth) {
                return (
                  <div
                    key={idx}
                    className={`aspect-square flex items-center justify-center text-sm ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}
                  >
                    {dayObj.day}
                  </div>
                );
              }

              const isStart = startDate && isSameDay(dayObj.date, startDate);
              const isEnd = endDate && isSameDay(dayObj.date, endDate);
              const isInRange = startDate && endDate && dayObj.date > startDate && dayObj.date < endDate;
              const isHoveredInRange = startDate && !endDate && hoveredDate && dayObj.date > startDate && dayObj.date <= hoveredDate;
              const isSelected = isSameDay(dayObj.date, selectedDate);
              const hasAppointments = appointments.some(apt => isSameDay(apt.date, dayObj.date));

              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (!startDate || (startDate && endDate)) {
                      setStartDate(dayObj.date);
                      setEndDate(null);
                      setRangeError(null);
                    } else if (dayObj.date < startDate) {
                      const newEndDate = startDate;
                      const newStartDate = dayObj.date;
                      const diffInDays = Math.ceil((newEndDate.getTime() - newStartDate.getTime()) / (1000 * 60 * 60 * 24));
                      
                      if (diffInDays > 7) {
                        setRangeError('Range must be 7 days or less');
                      } else {
                        setRangeError(null);
                      }
                      setEndDate(newEndDate);
                      setStartDate(newStartDate);
                    } else {
                      const diffInDays = Math.ceil((dayObj.date.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
                      
                      if (diffInDays > 7) {
                        setRangeError('Range must be 7 days or less');
                      } else {
                        setRangeError(null);
                      }
                      setEndDate(dayObj.date);
                    }
                  }}
                  onMouseEnter={() => setHoveredDate(dayObj.date)}
                  onMouseLeave={() => setHoveredDate(null)}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg transition-all relative text-base ${ 
                    isStart || isEnd
                      ? 'bg-sky-400 text-white font-semibold shadow-md z-10'
                      : isInRange || isHoveredInRange
                      ? (isDarkMode ? 'bg-sky-500/20 text-sky-300' : 'bg-sky-100 text-sky-600')
                      : isSelected
                      ? (isDarkMode ? 'bg-white text-black font-semibold' : 'bg-gray-900 text-white font-semibold')
                      : (isDarkMode ? 'text-white hover:bg-white/10 hover:text-white' : 'hover:bg-gray-100 hover:text-gray-900')
                  }`}
                >
                  {dayObj.day}
                  {hasAppointments && (
                    <div className={`absolute bottom-1 ${isStart || isEnd || isSelected ? 'text-white' : 'text-sky-500'}`}>
                      <User className="w-2.5 h-2.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`mt-4 pt-4 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
          {rangeError && (
            <div className="mb-3 px-3 py-2.5 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/60 rounded-lg shadow-sm">
              <div className="flex items-start gap-2">
                <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                </div>
                <p className="text-xs text-red-700 font-medium leading-relaxed">{rangeError}</p>
              </div>
            </div>
          )}
          <div className="flex gap-2">
            <button
              onClick={() => {
                // Clear any ranges and go to today
                const today = new Date();
                setStartDate(null);
                setEndDate(null);
                setRangeError(null);
                setSelectedDate(today);
                setCalendarViewDate(today);
                setRangePickerMonth(today);
                setViewMode('day');
                setShowRangePicker(false);
              }}
              className={`flex-1 px-3 py-2 text-sm border rounded-lg transition-all ${isDarkMode ? 'border-white/10 text-white hover:bg-white/10' : 'border-gray-300 hover:bg-gray-50'}`}
            >
              Today
            </button>
            <button
              onClick={() => {
                if (rangeError) return;
                if (startDate) {
                  setSelectedDate(startDate);
                  if (endDate) {
                    // Set view mode to show multiple days
                    setViewMode('week');
                  } else {
                    setViewMode('day');
                  }
                }
                setShowRangePicker(false);
              }}
              disabled={!!rangeError}
              className={`flex-1 px-3 py-2 text-sm rounded-lg transition-all font-medium ${
                rangeError 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-sky-400 text-white hover:bg-sky-500'
              }`}
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </DropdownPortal>
    
    <Toaster position="top-right" />

    {/* Expanded Preview Side Panel */}
    {showExpandedPreview && expandedPreviewData && (
      <div 
        className={`fixed right-0 top-0 bottom-0 w-[420px] shadow-2xl overflow-y-auto z-[100] border-l animate-in slide-in-from-right duration-300 ${
          isDarkMode ? 'bg-[#252a38] border-white/10' : 'bg-white border-gray-200'
        }`}
      >
          {/* Header */}
          <div className={`px-6 py-5 border-b ${isDarkMode ? 'border-gray-700/50 bg-gradient-to-r from-blue-500/10 to-purple-500/10' : 'border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50'}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  isDarkMode ? 'bg-blue-500/20 border border-blue-400/30' : 'bg-blue-100 border border-blue-200'
                }`}>
                  <Eye className={`w-6 h-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div>
                  <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Preview Time Slot
                  </h3>
                  <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {expandedPreviewData.label}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCloseExpandedPreview}
                className={`p-2 rounded-lg transition-all ${
                  isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
              >
                <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-8">
            {/* Date & Time Display */}
            <div className={`rounded-xl p-6 mb-6 border ${
              isDarkMode ? 'bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20' : 'bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200'
            }`}>
              <div className="grid grid-cols-2 gap-6">
                {/* Date */}
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wide mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Date
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className={`w-5 h-5 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                    <div>
                      <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {expandedPreviewData.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {(() => {
                          const today = new Date();
                          const tomorrow = new Date(today);
                          tomorrow.setDate(tomorrow.getDate() + 1);
                          
                          if (expandedPreviewData.date.toDateString() === today.toDateString()) return 'Today';
                          if (expandedPreviewData.date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
                          
                          const diffTime = expandedPreviewData.date.getTime() - today.getTime();
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                          return diffDays > 0 ? `In ${diffDays} days` : `${Math.abs(diffDays)} days ago`;
                        })()}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Time */}
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-wide mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Time Slot
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                    <div>
                      <div className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {(() => {
                          const time24To12 = (time24: string) => {
                            const [hours, minutes] = time24.split(':').map(Number);
                            const period = hours >= 12 ? 'PM' : 'AM';
                            const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
                            return `${hour12}:${minutes.toString().padStart(2, '0')} ${period}`;
                          };
                          return `${time24To12(expandedPreviewData.gap.startTime)} - ${time24To12(expandedPreviewData.gap.endTime)}`;
                        })()}
                      </div>
                      <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {(() => {
                          const [startHours, startMins] = expandedPreviewData.gap.startTime.split(':').map(Number);
                          const [endHours, endMins] = expandedPreviewData.gap.endTime.split(':').map(Number);
                          const duration = (endHours * 60 + endMins) - (startHours * 60 + startMins);
                          return `${duration} minutes`;
                        })()} duration
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Summary */}
            {serviceCart.length > 0 && (
              <div className={`rounded-lg p-4 mb-6 ${isDarkMode ? 'bg-white/5' : 'bg-gray-50'}`}>
                <div className={`text-xs font-semibold uppercase tracking-wide mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Services to book
                </div>
                <div className="space-y-2">
                  {serviceCart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-blue-400' : 'bg-blue-600'}`} />
                        <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {item.service}
                        </span>
                      </div>
                      <span className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        {item.duration} min
                      </span>
                    </div>
                  ))}
                </div>
                <div className={`mt-3 pt-3 border-t flex items-center justify-between ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <span className={`text-xs font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Total Duration
                  </span>
                  <span className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {serviceCart.reduce((sum, item) => sum + (item.duration * item.quantity), 0)} minutes
                  </span>
                </div>
              </div>
            )}

            {/* Info Banner */}
            <div className={`rounded-lg p-3 mb-6 flex items-start gap-3 ${
              isDarkMode ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-blue-50 border border-blue-200'
            }`}>
              <Info className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              <div>
                <p className={`text-xs ${isDarkMode ? 'text-blue-300' : 'text-blue-900'}`}>
                  <strong>Preview Mode:</strong> Your appointment form fields remain unchanged. Click "Accept & Fill Form" to commit to this time slot.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleCloseExpandedPreview}
                className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isDarkMode 
                    ? 'bg-white/5 text-white hover:bg-white/10 border border-white/10' 
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                } active:scale-98`}
              >
                Close Preview
              </button>
              <button
                onClick={handleAcceptFromPreview}
                className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  expandedPreviewData.type === 'globalEarliest'
                    ? isDarkMode
                      ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : isDarkMode
                      ? 'bg-sky-500 text-white hover:bg-sky-400'
                      : 'bg-sky-600 text-white hover:bg-sky-700'
                } active:scale-98 flex items-center justify-center gap-2`}
              >
                <Check className="w-4 h-4" />
                Accept & Fill Form
              </button>
            </div>
          </div>
      </div>
    )}

    {/* Cancellation Confirmation Modal */}
    {showCancelModal && (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowCancelModal(false)}
        ></div>
        
        {/* Modal */}
        <div className={`relative w-full max-w-md rounded-xl shadow-2xl overflow-hidden ${
          isDark ? (isAbsolute ? 'bg-black' : 'bg-[#2d3748]') : 'bg-white'
        }`}>
          {/* Header */}
          <div className={`px-4 md:px-6 py-4 border-b ${
            isDark ? (isAbsolute ? 'border-white/10 bg-red-500/10' : 'border-white/10 bg-red-500/10') : 'border-gray-200 bg-red-50'
          }`}>
            {/* Mobile Back Button */}
            <button
              onClick={() => setShowCancelModal(false)}
              className={`md:hidden p-2 -ml-2 mb-3 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className={`w-5 h-5 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`} />
            </button>

            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                isDarkMode ? 'bg-red-500/20' : 'bg-red-100'
              }`}>
                <AlertTriangle className={`w-6 h-6 ${
                  isDarkMode ? 'text-red-400' : 'text-red-600'
                }`} />
              </div>
              <div className="flex-1">
                <h3 className={`text-lg font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Cancel Appointments
                </h3>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {appointmentsToCancel.length} appointment{appointmentsToCancel.length > 1 ? 's' : ''} selected
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-4 max-h-96 overflow-y-auto">
            <p className={`text-sm mb-4 ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              You're about to cancel the following appointment{appointmentsToCancel.length > 1 ? 's' : ''}. 
              All affected clients will be notified.
            </p>

            {/* Appointments List */}
            <div className="space-y-2">
              {appointmentsToCancel.map((apt) => (
                <div 
                  key={apt.id}
                  className={`p-3 rounded-lg border ${
                    isDarkMode ? 'bg-[#343949] border-white/10' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {apt.clientImage ? (
                      <ImageWithFallback
                        src={apt.clientImage}
                        alt={apt.clientName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-red-400"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">
                        {apt.clientAvatar}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {apt.clientName}
                      </p>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {formatDateForDisplay(formatDateToLocalString(new Date(apt.date)))} • {apt.startTime} - {apt.endTime}
                      </p>
                      {apt.service && (
                        <p className={`text-xs mt-1 ${
                          isDarkMode ? 'text-gray-500' : 'text-gray-500'
                        }`}>
                          {apt.service}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-4 p-3 rounded-lg ${
              isDarkMode ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-amber-50 border border-amber-200'
            }`}>
              <p className={`text-xs ${
                isDarkMode ? 'text-amber-300' : 'text-amber-800'
              }`}>
                <strong>Note:</strong> This action cannot be undone. Clients will receive cancellation notifications.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className={`px-6 py-4 border-t flex gap-3 ${
            isDarkMode ? 'border-white/10 bg-[#1a1f2e]' : 'border-gray-200 bg-gray-50'
          }`}>
            <button
              onClick={() => setShowCancelModal(false)}
              className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors ${
                isDarkMode 
                  ? 'bg-[#343949] text-gray-300 hover:bg-[#3d4556]' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Keep Appointments
            </button>
            <button
              onClick={() => {
                // Cancel all appointments
                setAppointmentsState(prev => prev.map(apt => {
                  if (appointmentsToCancel.find(ca => ca.id === apt.id)) {
                    return { ...apt, status: 'cancelled' as AppointmentStatus };
                  }
                  return apt;
                }));
                // Clear selections
                setSelectedAppointmentIds(new Set());
                setShowCancelModal(false);
                setAppointmentsToCancel([]);
              }}
              className="flex-1 px-4 py-2.5 rounded-lg font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
            >
              Cancel & Notify
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Bottom Navigation - Mobile Only */}
    <div className={`fixed bottom-0 left-0 right-0 md:hidden z-50 border-t ${isDark ? (isAbsolute ? 'bg-black border-white/10' : 'bg-[#232938] border-white/10') : 'bg-white border-gray-200'}`}>
      <div className="flex items-center justify-around px-1 py-1 safe-area-inset-bottom">
        {/* Calendar/Appointments */}
        <button
          onClick={() => {
            setActiveView('appointments');
            setShowDatePicker(false);
          }}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5"
        >
          <Calendar className={`w-[18px] h-[18px] mb-0.5 ${
            activeView === 'appointments' 
              ? (isDark ? 'text-white' : 'text-gray-900')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`} />
          <span className={`text-[9px] ${
            activeView === 'appointments'
              ? (isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`}>Calendar</span>
        </button>

        {/* Analytics */}
        <button
          onClick={() => setActiveView('analytics')}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5"
        >
          <BarChart2 className={`w-[18px] h-[18px] mb-0.5 ${
            activeView === 'analytics'
              ? (isDark ? 'text-white' : 'text-gray-900')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`} />
          <span className={`text-[9px] ${
            activeView === 'analytics'
              ? (isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`}>Analytics</span>
        </button>

        {/* Clients */}
        <button
          onClick={() => setActiveView('clients')}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5"
        >
          <Users className={`w-[18px] h-[18px] mb-0.5 ${
            activeView === 'clients'
              ? (isDark ? 'text-white' : 'text-gray-900')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`} />
          <span className={`text-[9px] ${
            activeView === 'clients'
              ? (isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`}>Clients</span>
        </button>

        {/* Create Button - Center, Prominent */}
        <button
          onClick={() => {
            // If on profile and posts tab, open upload post modal
            if (activeView === 'profile' && activeBusinessTab === 'posts') {
              setShowUploadPost(true);
            } else {
              // Otherwise, open create dropdown for appointments/blocks
              setDropdownPosition(null);
              setShowCreateDropdown(!showCreateDropdown);
            }
          }}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5 -mt-4"
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg mb-0.5 ${
            isDark ? 'bg-white' : 'bg-gray-900'
          }`}>
            <Plus className={`w-6 h-6 stroke-[2.5] ${
              isDark ? 'text-gray-900' : 'text-white'
            }`} />
          </div>
          <span className={`text-[9px] ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>Create</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveView('profile')}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5"
        >
          <User className={`w-[18px] h-[18px] mb-0.5 ${
            activeView === 'profile'
              ? (isDark ? 'text-white' : 'text-gray-900')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`} />
          <span className={`text-[9px] ${
            activeView === 'profile'
              ? (isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`}>Profile</span>
        </button>

        {/* Settings */}
        <button
          onClick={() => setActiveView('settings')}
          className="flex flex-col items-center justify-center flex-1 py-1 px-0.5"
        >
          <Settings className={`w-[18px] h-[18px] mb-0.5 ${
            activeView === 'settings'
              ? (isDark ? 'text-white' : 'text-gray-900')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`} />
          <span className={`text-[9px] ${
            activeView === 'settings'
              ? (isDark ? 'text-white font-semibold' : 'text-gray-900 font-semibold')
              : (isDark ? 'text-gray-400' : 'text-gray-500')
          }`}>Settings</span>
        </button>
      </div>
    </div>

    {/* Full-Screen Post Viewer - Analytics View */}
    {showFullScreenPost && selectedPost && (
      <div className={`fixed inset-0 z-[9999] ${
        themeMode === 'light' 
          ? 'bg-white' 
          : themeMode === 'absolute' 
            ? 'bg-black' 
            : 'bg-gray-900'
      }`}>
        {/* Mobile Layout - Vertical Stack */}
        <div className="md:hidden h-full flex flex-col">
          {/* Top Control Bar - Mobile */}
          <div 
            className={`transition-all duration-300 ${
              showFullScreenUI ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-between p-3">
              {/* Back Button */}
              <button
                onClick={() => {
                  setShowFullScreenPost(false);
                  setShowFullScreenUI(true);
                }}
                className={`p-2 rounded-full transition-colors ${
                  themeMode === 'light' 
                    ? 'hover:bg-black/10 text-gray-900' 
                    : 'hover:bg-white/10 text-white'
                }`}
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Share Button - Secondary */}
                <button
                  onClick={() => setShowShareModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                    themeMode === 'light'
                      ? 'border-gray-300 hover:bg-gray-100 text-gray-900'
                      : 'border-white/20 hover:bg-white/10 text-white'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                </button>

                {/* Edit Button - Primary */}
                <button
                  onClick={() => setShowEditPostModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                    themeMode === 'light'
                      ? 'bg-gray-900 text-white hover:bg-gray-800'
                      : 'bg-white text-black hover:bg-white/90'
                  }`}
                >
                  <Pencil className="w-4 h-4" />
                  <span className="text-sm font-semibold">Edit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Media - Mobile */}
          <div 
            className="flex-1 flex items-center justify-center overflow-hidden"
            onClick={() => setShowFullScreenUI(!showFullScreenUI)}
          >
            <img 
              src={selectedPost.img} 
              alt="Post"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Analytics Strip - Mobile */}
          <div 
            className={`backdrop-blur-md border-t transition-all duration-300 ${
              themeMode === 'light'
                ? 'bg-white/40 border-gray-200'
                : themeMode === 'absolute'
                  ? 'bg-black/40 border-white/5'
                  : 'bg-gray-900/40 border-white/10'
            } ${
              showFullScreenUI ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
            }`}
          >
            <div className="flex items-center justify-around px-4 py-4">
              {/* Likes */}
              <div className="flex items-center gap-2">
                <Heart className={`w-5 h-5 ${
                  themeMode === 'light' ? 'text-gray-900 fill-gray-900' : 'text-white fill-white'
                }`} />
                <span className={`text-sm font-mono font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>{selectedPost.likes}</span>
              </div>

              <div className={`w-px h-8 ${
                themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
              }`} />

              {/* Saves */}
              <div className="flex items-center gap-2">
                <Bookmark className={`w-5 h-5 ${
                  themeMode === 'light' ? 'text-gray-900 fill-gray-900' : 'text-white fill-white'
                }`} />
                <span className={`text-sm font-mono font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>{selectedPost.saves}</span>
              </div>

              <div className={`w-px h-8 ${
                themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
              }`} />

              {/* Views */}
              <div className="flex items-center gap-2">
                <Eye className={`w-5 h-5 ${
                  themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
                }`} />
                <span className={`text-sm font-mono font-semibold ${
                  themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
                }`}>{selectedPost.views}</span>
              </div>

              <div className={`w-px h-8 ${
                themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
              }`} />

              {/* Shares */}
              <div className="flex items-center gap-2">
                <Share2 className={`w-5 h-5 ${
                  themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
                }`} />
                <span className={`text-sm font-mono font-semibold ${
                  themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
                }`}>142</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Vertical Analytics Strip + Controls + Image */}
        <div className="hidden md:flex h-full">
          {/* Top Control Bar - Desktop */}
          <div 
            className={`absolute top-0 left-0 right-0 z-10 transition-all duration-300 ${
              showFullScreenUI ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
            }`}
          >
            <div className="flex items-center justify-between p-4">
              {/* Back Button */}
              <button
                onClick={() => {
                  setShowFullScreenPost(false);
                  setShowFullScreenUI(true);
                }}
                className={`p-2 rounded-full transition-colors ${
                  themeMode === 'light' 
                    ? 'hover:bg-black/10 text-gray-900' 
                    : 'hover:bg-white/10 text-white'
                }`}
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Share Button - Secondary */}
                <button
                  onClick={() => setShowShareModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                    themeMode === 'light'
                      ? 'border-gray-300 hover:bg-gray-100 text-gray-900'
                      : 'border-white/20 hover:bg-white/10 text-white'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                </button>

                {/* Edit Button - Primary */}
                <button
                  onClick={() => setShowEditPostModal(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                    themeMode === 'light'
                      ? 'bg-gray-900 text-white hover:bg-gray-800'
                      : 'bg-white text-black hover:bg-white/90'
                  }`}
                >
                  <Pencil className="w-4 h-4" />
                  <span className="text-sm font-semibold">Edit</span>
                </button>
              </div>
            </div>
          </div>

          {/* Analytics Strip - Vertical Left Side */}
          <div 
            className={`w-20 backdrop-blur-md border-r flex flex-col items-center justify-center gap-8 py-8 transition-all duration-300 ${
              themeMode === 'light'
                ? 'bg-white/40 border-gray-200'
                : themeMode === 'absolute'
                  ? 'bg-black/40 border-white/5'
                  : 'bg-gray-900/40 border-white/10'
            } ${
              showFullScreenUI ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
            }`}
          >
            {/* Likes */}
            <div className="flex flex-col items-center gap-1">
              <Heart className={`w-6 h-6 ${
                themeMode === 'light' ? 'text-gray-900 fill-gray-900' : 'text-white fill-white'
              }`} />
              <span className={`text-sm font-mono font-semibold ${
                themeMode === 'light' ? 'text-gray-900' : 'text-white'
              }`}>{selectedPost.likes}</span>
            </div>

            <div className={`h-px w-10 ${
              themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
            }`} />

            {/* Saves */}
            <div className="flex flex-col items-center gap-1">
              <Bookmark className={`w-6 h-6 ${
                themeMode === 'light' ? 'text-gray-900 fill-gray-900' : 'text-white fill-white'
              }`} />
              <span className={`text-sm font-mono font-semibold ${
                themeMode === 'light' ? 'text-gray-900' : 'text-white'
              }`}>{selectedPost.saves}</span>
            </div>

            <div className={`h-px w-10 ${
              themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
            }`} />

            {/* Views */}
            <div className="flex flex-col items-center gap-1">
              <Eye className={`w-6 h-6 ${
                themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
              }`} />
              <span className={`text-sm font-mono font-semibold ${
                themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
              }`}>{selectedPost.views}</span>
            </div>

            <div className={`h-px w-10 ${
              themeMode === 'light' ? 'bg-gray-300' : 'bg-white/10'
            }`} />

            {/* Shares */}
            <div className="flex flex-col items-center gap-1">
              <Share2 className={`w-6 h-6 ${
                themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
              }`} />
              <span className={`text-sm font-mono font-semibold ${
                themeMode === 'light' ? 'text-gray-600' : 'text-white/70'
              }`}>142</span>
            </div>
          </div>

          {/* Image - Center */}
          <div 
            className="flex-1 flex items-center justify-center overflow-hidden"
            onClick={() => setShowFullScreenUI(!showFullScreenUI)}
          >
            <img 
              src={selectedPost.img} 
              alt="Post"
              className="w-full h-full object-contain cursor-pointer"
            />
          </div>
        </div>
      </div>
    )}

    {/* Share Modal */}
    {showShareModal && (
      <div 
        className={`fixed inset-0 z-[10000] flex items-end md:items-center justify-center ${
          themeMode === 'light' ? 'bg-black/40' : 'bg-black/60'
        }`}
        onClick={() => setShowShareModal(false)}
      >
        {/* Mobile: Bottom Sheet Style */}
        <div 
          className={`rounded-t-3xl md:rounded-3xl w-full md:max-w-md p-6 md:p-8 animate-in slide-in-from-bottom md:slide-in-from-bottom-0 ${
            themeMode === 'light' 
              ? 'bg-white' 
              : themeMode === 'absolute' 
                ? 'bg-black border border-white/10' 
                : 'bg-gray-900'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Handle Bar - Mobile Only */}
          <div className={`md:hidden w-12 h-1.5 rounded-full mx-auto mb-6 ${
            themeMode === 'light' ? 'bg-gray-300' : 'bg-gray-600'
          }`} />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-semibold ${
              themeMode === 'light' ? 'text-gray-900' : 'text-white'
            }`}>Share Post</h3>
            <button 
              onClick={() => setShowShareModal(false)}
              className={`p-2 rounded-full transition-colors ${
                themeMode === 'light' 
                  ? 'hover:bg-gray-100 text-gray-900' 
                  : 'hover:bg-white/10 text-white'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Share Options */}
          <div className="space-y-3">
            {/* Instagram */}
            <button 
              onClick={() => {
                // Share to Instagram logic
                alert('Opening Instagram share...');
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>Instagram</div>
                <div className={`text-sm ${
                  themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                }`}>Share to feed or story</div>
              </div>
            </button>

            {/* Instagram Threads */}
            <button 
              onClick={() => {
                alert('Opening Threads share...');
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                themeMode === 'light' ? 'bg-gray-900' : 'bg-white'
              }`}>
                <svg className={`w-6 h-6 ${
                  themeMode === 'light' ? 'text-white' : 'text-black'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.186 3.995c-.39 0-.77.02-1.14.06 3.915.39 6.99 3.62 6.99 7.565 0 3.945-3.075 7.175-6.99 7.565.37.04.75.06 1.14.06 4.425 0 8.01-3.585 8.01-8.01s-3.585-8.24-8.01-8.24zm0 0c-4.425 0-8.01 3.585-8.01 8.01s3.585 8.01 8.01 8.01M12 7.2c-2.64 0-4.8 2.16-4.8 4.8s2.16 4.8 4.8 4.8 4.8-2.16 4.8-4.8-2.16-4.8-4.8-4.8z"/>
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>Threads</div>
                <div className={`text-sm ${
                  themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                }`}>Share to Threads</div>
              </div>
            </button>

            {/* Facebook */}
            <button 
              onClick={() => {
                alert('Opening Facebook share...');
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-[#1877F2] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>Facebook</div>
                <div className={`text-sm ${
                  themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                }`}>Share to Facebook</div>
              </div>
            </button>

            {/* Twitter/X */}
            <button 
              onClick={() => {
                alert('Opening X (Twitter) share...');
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                themeMode === 'light' ? 'bg-gray-900' : 'bg-white'
              }`}>
                <svg className={`w-5 h-5 ${
                  themeMode === 'light' ? 'text-white' : 'text-black'
                }`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>X (Twitter)</div>
                <div className={`text-sm ${
                  themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                }`}>Share to X</div>
              </div>
            </button>

            {/* Copy Link */}
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard!');
              }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                themeMode === 'light' ? 'bg-gray-200' : 'bg-white/10'
              }`}>
                <svg className={`w-6 h-6 ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 text-left">
                <div className={`font-semibold ${
                  themeMode === 'light' ? 'text-gray-900' : 'text-white'
                }`}>Copy Link</div>
                <div className={`text-sm ${
                  themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                }`}>Copy to clipboard</div>
              </div>
            </button>

            {/* Native Share (Mobile Only) */}
            {typeof navigator !== 'undefined' && navigator.share && (
              <button 
                onClick={async () => {
                  try {
                    await navigator.share({
                      title: 'Check out this post',
                      text: 'Look at this amazing work from Jay\'s Barbershop!',
                      url: window.location.href,
                    });
                  } catch (err) {
                    console.log('Share cancelled');
                  }
                }}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-colors group ${
                  themeMode === 'light' ? 'hover:bg-gray-100' : 'hover:bg-white/5'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-sky-400 flex items-center justify-center">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className={`font-semibold ${
                    themeMode === 'light' ? 'text-gray-900' : 'text-white'
                  }`}>More Options</div>
                  <div className={`text-sm ${
                    themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
                  }`}>Use native share menu</div>
                </div>
              </button>
            )}

            {/* Divider */}
            <div className={`my-4 border-t ${
              themeMode === 'light' ? 'border-gray-200' : 'border-white/10'
            }`} />

            {/* Share All Button */}
            <button 
              onClick={() => {
                // Share to all platforms logic
                alert('Sharing to all platforms: Instagram, Threads, Facebook, and X!');
                setShowShareModal(false);
              }}
              className={`w-full p-4 rounded-2xl transition-all group relative overflow-hidden ${
                themeMode === 'light' 
                  ? 'bg-gray-900 hover:bg-black' 
                  : 'bg-white hover:bg-gray-100'
              }`}
            >
              {/* Platform Icons Row */}
              <div className="flex items-center justify-center gap-1.5 mb-2">
                {/* Instagram */}
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                
                {/* Threads */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  themeMode === 'light' ? 'bg-white' : 'bg-gray-900'
                }`}>
                  <svg className={`w-3 h-3 ${
                    themeMode === 'light' ? 'text-black' : 'text-white'
                  }`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.186 3.995c-.39 0-.77.02-1.14.06 3.915.39 6.99 3.62 6.99 7.565 0 3.945-3.075 7.175-6.99 7.565.37.04.75.06 1.14.06 4.425 0 8.01-3.585 8.01-8.01s-3.585-8.24-8.01-8.24zm0 0c-4.425 0-8.01 3.585-8.01 8.01s3.585 8.01 8.01 8.01M12 7.2c-2.64 0-4.8 2.16-4.8 4.8s2.16 4.8 4.8 4.8 4.8-2.16 4.8-4.8-2.16-4.8-4.8-4.8z"/>
                  </svg>
                </div>

                {/* Facebook */}
                <div className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>

                {/* X/Twitter */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  themeMode === 'light' ? 'bg-white' : 'bg-gray-900'
                }`}>
                  <svg className={`w-3.5 h-3.5 ${
                    themeMode === 'light' ? 'text-black' : 'text-white'
                  }`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </div>
              </div>

              {/* Text */}
              <div className="text-center">
                <div className={`font-semibold text-sm ${
                  themeMode === 'light' ? 'text-white' : 'text-gray-900'
                }`}>Share to All Platforms</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Edit Post Modal */}
    {showEditPostModal && (
      <div 
        className={`fixed inset-0 z-[10000] flex items-end md:items-center justify-center ${
          themeMode === 'light' ? 'bg-black/40' : 'bg-black/60'
        }`}
        onClick={() => setShowEditPostModal(false)}
      >
        {/* Mobile: Bottom Sheet Style */}
        <div 
          className={`rounded-t-3xl md:rounded-3xl w-full md:max-w-md p-6 md:p-8 animate-in slide-in-from-bottom md:slide-in-from-bottom-0 ${
            themeMode === 'light' 
              ? 'bg-white' 
              : themeMode === 'absolute' 
                ? 'bg-black border border-white/10' 
                : 'bg-gray-900'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Handle Bar - Mobile Only */}
          <div className={`md:hidden w-12 h-1.5 rounded-full mx-auto mb-6 ${
            themeMode === 'light' ? 'bg-gray-300' : 'bg-gray-600'
          }`} />
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-semibold ${
              themeMode === 'light' ? 'text-gray-900' : 'text-white'
            }`}>Edit Post</h3>
            <button 
              onClick={() => setShowEditPostModal(false)}
              className={`p-2 rounded-full transition-colors ${
                themeMode === 'light' 
                  ? 'hover:bg-gray-100 text-gray-900' 
                  : 'hover:bg-white/10 text-white'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Edit Description */}
          <div className="space-y-4 mb-6">
            <label className="block">
              <span className={`text-sm font-medium mb-2 block ${
                themeMode === 'light' ? 'text-gray-900' : 'text-white'
              }`}>Description</span>
              <textarea
                value={postDescription}
                onChange={(e) => setPostDescription(e.target.value)}
                rows={4}
                className={`w-full px-4 py-3 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                  themeMode === 'light' 
                    ? 'bg-gray-100 text-gray-900 placeholder:text-gray-500' 
                    : themeMode === 'absolute'
                      ? 'bg-white/5 text-white placeholder:text-gray-500'
                      : 'bg-white/10 text-white placeholder:text-gray-400'
                }`}
                placeholder="Add a description..."
              />
            </label>
            <p className={`text-xs ${
              themeMode === 'light' ? 'text-gray-500' : 'text-gray-400'
            }`}>{postDescription.length} characters</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {/* Save Changes */}
            <button 
              onClick={() => {
                alert('Description updated!');
                setShowEditPostModal(false);
              }}
              className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-sky-400 hover:bg-sky-500 text-white transition-colors font-semibold"
            >
              <Check className="w-5 h-5" />
              Save Changes
            </button>

            {/* Delete Post */}
            <button 
              onClick={() => {
                if (confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
                  alert('Post deleted!');
                  setShowEditPostModal(false);
                  setShowFullScreenPost(false);
                }
              }}
              className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors font-semibold"
            >
              <Trash2 className="w-5 h-5" />
              Delete Post
            </button>

            {/* Cancel */}
            <button 
              onClick={() => setShowEditPostModal(false)}
              className={`w-full p-4 rounded-2xl transition-colors font-semibold ${
                themeMode === 'light' 
                  ? 'hover:bg-gray-100 text-gray-900' 
                  : 'hover:bg-white/5 text-white'
              }`}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )}

    </>
  );
}