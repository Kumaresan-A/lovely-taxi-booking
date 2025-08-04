import { useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";

// Custom styles for the date picker
const customStyles = `
  .react-datepicker-wrapper {
    width: 100%;
  }
  .react-datepicker__input-container {
    width: 100%;
  }
  .react-datepicker-popper {
    z-index: 40;
  }
`;

interface IDatePickerProps {
  value: string | null;
  onChange: (date: string | null) => void;
}

const CustomDatePicker = ({ value, onChange }: IDatePickerProps) => {
  const [startDate, setStartDate] = useState<Date | null>(
    value ? new Date(value) : null
  );
  return (
    <div className="relative w-full">
      <style>{customStyles}</style>
      <DatePicker
        selected={startDate}
        onChange={(date) => {
          setStartDate(date);
          onChange(date ? date.toISOString() : null);
        }}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        placeholderText="Select date"
        dateFormat="dd/MM/yyyy"
        wrapperClassName="w-full"
      />
    </div>
  );
};

export default CustomDatePicker;
