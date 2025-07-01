'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/uiClassMerge';
import { useEffect, useState } from 'react';
import { IS_BROWSER } from '../../lib/web/constants/common.constants';

interface ITimePickerProps {
  value: string;
  onTimeChangeAction: (time24: string) => void;
  className?: string;
}

// Format Date object to HH:mm string
const formatTime24 = (date: Date): string => {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

// Static time options in 30-minute intervals for 24 hours
const TIME_OPTIONS = [
  { value: '00:00', label: '12:00 AM' },
  { value: '00:30', label: '12:30 AM' },
  { value: '01:00', label: '1:00 AM' },
  { value: '01:30', label: '1:30 AM' },
  { value: '02:00', label: '2:00 AM' },
  { value: '02:30', label: '2:30 AM' },
  { value: '03:00', label: '3:00 AM' },
  { value: '03:30', label: '3:30 AM' },
  { value: '04:00', label: '4:00 AM' },
  { value: '04:30', label: '4:30 AM' },
  { value: '05:00', label: '5:00 AM' },
  { value: '05:30', label: '5:30 AM' },
  { value: '06:00', label: '6:00 AM' },
  { value: '06:30', label: '6:30 AM' },
  { value: '07:00', label: '7:00 AM' },
  { value: '07:30', label: '7:30 AM' },
  { value: '08:00', label: '8:00 AM' },
  { value: '08:30', label: '8:30 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '09:30', label: '9:30 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '10:30', label: '10:30 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '11:30', label: '11:30 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '12:30', label: '12:30 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '13:30', label: '1:30 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '14:30', label: '2:30 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '15:30', label: '3:30 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '16:30', label: '4:30 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '17:30', label: '5:30 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '18:30', label: '6:30 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '19:30', label: '7:30 PM' },
  { value: '20:00', label: '8:00 PM' },
  { value: '20:30', label: '8:30 PM' },
  { value: '21:00', label: '9:00 PM' },
  { value: '21:30', label: '9:30 PM' },
  { value: '22:00', label: '10:00 PM' },
  { value: '22:30', label: '10:30 PM' },
  { value: '23:00', label: '11:00 PM' },
  { value: '23:30', label: '11:30 PM' }
];

export function TimePicker({ value, onTimeChangeAction, className }: ITimePickerProps) {
  const [selectedTime, setSelectedTime] = useState('');
  const [timeOptions] = useState<Array<{value: string; label: string}>>(TIME_OPTIONS);

  // Set initial time to current time on client side
  useEffect(() => {
    if (value) {
      setSelectedTime(value);
    } else {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(Math.round(now.getMinutes() / 30) * 30).padStart(2, '0');
      const currentTime = `${hours}:${minutes}`;
      setSelectedTime(currentTime);
      onTimeChangeAction(currentTime);
    }
  }, [value, onTimeChangeAction]);
  // Update the selected time when the value prop changes
  useEffect(() => {
    console.log('condition value', value && value !== selectedTime, 'value', value, 'selectedTime', selectedTime);
    if (IS_BROWSER && value && value !== selectedTime) {
      setSelectedTime(value);
    }
  }, [value, selectedTime]);

  const handleTimeChange = (time24: string) => {
    if (time24 !== selectedTime) {
      setSelectedTime(time24);
      onTimeChangeAction(time24);
    }
  };

  // Format the display value to show in 12-hour format with AM/PM
  const formatDisplayValue = (time24: string) => {
    if (!time24) return 'Select time';

    const [hours, minutes] = time24.split(':');
    const hourNum = parseInt(hours, 10);
    const period = hourNum >= 12 ? 'PM' : 'AM';
    const displayHour = hourNum % 12 || 12;

    return `${displayHour}:${minutes} ${period}`;
  };


  return (
    <div className={cn("w-full", className)}>
      <Select
        value={selectedTime}
        onValueChange={handleTimeChange}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select time">
            {formatDisplayValue(selectedTime)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="max-h-60 overflow-y-auto">
          {timeOptions.map((time) => (
            <SelectItem
              key={time.value}
              value={time.value}
              className="cursor-pointer hover:bg-gray-100"
            >
              {time.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
