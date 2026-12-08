# Two-Column Appointment Transition Plan

## Changes Needed in DashboardFernando.tsx

### 1. Remove Hover Expansion System
- Remove `hoveredAppointmentId` state usage in appointments
- Remove `calculateAccordionScaling` function calls  
- Remove `timeToPositionScaled` function
- Remove all hover expansion logic

### 2. Simplify Appointment Rendering (Lines ~6597-6909)

Replace the complex appointment map section with:

```tsx
// TWO-COLUMN FIXED LAYOUT
const FIXED_APPOINTMENT_HEIGHT = 70;
const COLUMN_GAP = 8;

return dayAppointments.map((apt, aptIndex) => {
  const top = timeToPosition(apt.startTime);
  const columnIndex = aptIndex % 2; // Alternate: 0 = left, 1 = right
  
  const leftPosition = columnIndex === 0 ? '0' : '50%';
  const widthCalc = `calc(50% - ${COLUMN_GAP / 2}px)`;
  const marginLeft = columnIndex === 1 ? `${COLUMN_GAP / 2}px` : '0';
  
  return (
    <div
      key={apt.id}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedAppointment(apt);
        setShowCreateAppointment(false);
      }}
      className={`appointment-card absolute rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer border-l-4 ${
        apt.status === 'completed' ? 'bg-green-50 border-l-green-600' :
        apt.status === 'confirmed' ? 'bg-sky-50 border-l-sky-400' :
        apt.status === 'cancelled' ? 'bg-red-50 border-l-red-500' :
        'bg-red-50 border-l-red-500'
      }`}
      style={{
        top: `${top}px`,
        left: leftPosition,
        width: widthCalc,
        marginLeft,
        height: `${FIXED_APPOINTMENT_HEIGHT}px`,
      }}
    >
      <div className="h-full flex flex-col justify-between p-2">
        {/* Top: Name + Tags */}
        <div className="flex items-start justify-between gap-1">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            {apt.clientImage ? (
              <ImageWithFallback src={apt.clientImage} alt={apt.clientName} className="w-6 h-6 rounded-full" />
            ) : (
              <div className="w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center text-white text-[10px] font-semibold">
                {apt.clientAvatar}
              </div>
            )}
            <span className="font-semibold text-xs text-gray-900 truncate">{apt.clientName}</span>
          </div>
          {apt.tags?.[0] && (
            <div className="px-1 py-0.5 bg-gray-700 text-white rounded text-[9px] font-medium">
              {apt.tags[0]}
            </div>
          )}
        </div>
        
        {/* Middle: Time + Service */}
        <div className="space-y-0.5">
          <div className="text-[10px] text-gray-600 font-medium">
            {apt.startTime} - {apt.endTime}
          </div>
          <div className="text-[11px] text-gray-700 truncate">{apt.service}</div>
        </div>
        
        {/* Bottom: Status */}
        <div className="flex justify-end">
          <div className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
            apt.status === 'completed' ? 'bg-green-100 text-green-700' :
            apt.status === 'confirmed' ? 'bg-sky-100 text-sky-700' :
            apt.status === 'cancelled' ? 'bg-red-100 text-red-700' :
            'bg-red-100 text-red-700'
          }`}>
            {apt.status === 'confirmed' ? 'Confirmed' : 
             apt.status === 'completed' ? 'Completed' :
             apt.status === 'cancelled' ? 'Cancelled' : 'No Show'}
          </div>
        </div>
      </div>
    </div>
  );
});
```

### 3. Remove Conditional Height Logic
- Remove all `isHovered`, `displayHeight`, `tapExpandedAppointmentId` logic
- Remove tier-based rendering (Tier 1, Tier 2, etc.)
- Use FIXED_APPOINTMENT_HEIGHT for all

### 4. Clean up Time Ruler
- Remove 5-minute interval markers (lines ~5832-5922)
- Remove `isSlotExpanded` logic
- Keep only standard 10-minute markers
