import { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import { DATE_PICKER_CUSTOM_STYLE } from "./DatePickerCustomStyle";

import "react-datepicker/dist/react-datepicker.css";

interface IDatePickerProps {
  value: string | null;
  onChange: (date: string | null) => void;
}

const CustomDatePicker = ({ value, onChange }: IDatePickerProps) => {
  const [startDate, setStartDate] = useState<Date | null>(
    value ? new Date(value) : null
  );
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleDateChange = (date: Date | null) => {
    setStartDate(date);
    onChange(date ? date.toISOString() : null);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <style>{DATE_PICKER_CUSTOM_STYLE}</style>
      {isMobile && isOpen && (
        <div
          className="mobile-calendar-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}
      <DatePicker
        selected={startDate}
        onChange={handleDateChange}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        placeholderText="Select date"
        dateFormat="dd/MM/yyyy"
        wrapperClassName="w-full"
        showMonthDropdown
        showYearDropdown
        dropdownMode="select"
        shouldCloseOnSelect
        open={isOpen}
        onInputClick={() => setIsOpen(true)}
        onClickOutside={() => setIsOpen(false)}
        calendarClassName={`shadow-lg !w-[320px] ${isMobile ? "mobile-calendar" : ""}`}
        popperPlacement="bottom-start"
        popperProps={{
          strategy: "fixed",
        }}
      />
    </div>
  );
};

export default CustomDatePicker;
