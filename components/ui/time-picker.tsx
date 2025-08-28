import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// Custom styles for the time picker (similar to DatePicker)
const TIME_PICKER_CUSTOM_STYLE = `
  .react-datepicker-wrapper {
    width: 100%;
  }
  .react-datepicker__input-container {
    width: 100%;
  }
  .react-datepicker-popper {
    z-index: 50;
  }
  .react-datepicker {
    font-family: inherit;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background-color: white;
  }
  .react-datepicker__header {
    background-color: #f8f9fa;
    border-bottom: 1px solid #e2e8f0;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    padding-top: 8px;
  }
  .react-datepicker__time-container {
    border-left: 1px solid #e2e8f0;
  }
  .react-datepicker__time {
    background-color: white;
  }
  .react-datepicker__time-box {
    border: none;
  }
  .react-datepicker__time-list-item {
    height: 2rem;
    line-height: 2rem;
    padding: 0 0.5rem;
    color: #1e293b;
  }
  .react-datepicker__time-list-item:hover {
    background-color: #f1f5f9;
  }
  .react-datepicker__time-list-item--selected {
    background-color: #000 !important;
    color: white !important;
    font-weight: 600;
  }
  .react-datepicker__triangle {
    display: none;
  }

  @media (max-width: 639px) {
    .react-datepicker-popper {
      position: fixed !important;
      top: 50% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;
      z-index: 9999;
    }
    .mobile-time-picker {
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
    }
    /* Mobile backdrop */
    .mobile-time-picker-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 9998;
    }
  }
`;

interface ITimePicker12Hour {
  value: string;
  onChange: (time: string) => void;
  className?: string;
  disabled?: boolean;
}

const TimePicker = ({
  onChange,
  value,
  disabled,
  className,
}: ITimePicker12Hour) => {
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Convert string time to Date object for react-datepicker
  const getDateFromTimeString = (timeString: string): Date | null => {
    if (!timeString) return null;

    const [hours, minutes] = timeString.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  // Convert Date object back to 24-hour time string
  const getTimeStringFromDate = (date: Date | null): string => {
    if (!date) return "";

    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setSelectedTime(getDateFromTimeString(value));
  }, [value]);

  const handleTimeChange = (date: Date | null) => {
    setSelectedTime(date);
    const timeString = getTimeStringFromDate(date);
    onChange(timeString);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <style>{TIME_PICKER_CUSTOM_STYLE}</style>
      {isMobile && isOpen && (
        <div
          className="mobile-time-picker-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
      <DatePicker
        selected={selectedTime}
        onChange={handleTimeChange}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={15}
        timeCaption="Time"
        dateFormat="h:mm aa"
        className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className || ""}`}
        wrapperClassName="w-full"
        placeholderText="Select time"
        shouldCloseOnSelect
        open={isOpen}
        onInputClick={() => setIsOpen(true)}
        onClickOutside={() => setIsOpen(false)}
        calendarClassName={`shadow-lg !w-[200px] ${isMobile ? "mobile-time-picker" : ""}`}
        popperPlacement="bottom-start"
        popperProps={{
          strategy: "fixed",
        }}
        disabled={disabled}
      />
    </div>
  );
};

export default TimePicker;
