import { useEffect, useState } from "react";

interface ITimePicker12Hour {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

const TimePicker12Hour = ({ onChange, value }: ITimePicker12Hour) => {
  const [hour, setHour] = useState("01");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmPm] = useState("AM");

  // This effect synchronizes the internal state with the parent's value prop.
  // It only runs when the parent's 'value' changes.
  useEffect(() => {
    if (value) {
      const [h, m] = value.split(":");
      const formattedHour = parseInt(h, 10);
      let ampmValue = "AM";
      let displayHour = formattedHour;

      if (formattedHour >= 12) {
        ampmValue = "PM";
        displayHour = formattedHour > 12 ? formattedHour - 12 : 12;
      }
      if (formattedHour === 0) {
        displayHour = 12;
      }

      setHour(displayHour.toString().padStart(2, "0"));
      setMinute(m);
      setAmPm(ampmValue);
    }
  }, [value]);

  // Function to convert the 12-hour format to a 24-hour string
  const get24HourTime = (h: string, m: string, period: string) => {
    let hour24 = parseInt(h, 10);
    if (period === "PM" && hour24 !== 12) {
      hour24 += 12;
    }
    if (period === "AM" && hour24 === 12) {
      hour24 = 0;
    }
    return `${hour24.toString().padStart(2, "0")}:${m}`;
  };

  // Populate hours (1-12)
  const hours = Array.from({ length: 12 }, (_, i) =>
    (i + 1).toString().padStart(2, "0")
  );

  // Populate minutes (00-59)
  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, "0")
  );

  return (
    <div className="flex items-center space-x-2">
      <select
        value={hour}
        onChange={(e) => {
          const newHour = e.target.value;
          setHour(newHour);
          const newTime = get24HourTime(newHour, minute, ampm);
          onChange(newTime);
        }}
        className="w-16 h-10 border rounded-md px-2"
      >
        {hours.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
      <span>:</span>
      <select
        value={minute}
        onChange={(e) => {
          const newMinute = e.target.value;
          setMinute(newMinute);
          const newTime = get24HourTime(hour, newMinute, ampm);
          onChange(newTime);
        }}
        className="w-16 h-10 border rounded-md px-2"
      >
        {minutes.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select
        value={ampm}
        onChange={(e) => {
          const newAmPm = e.target.value;
          setAmPm(newAmPm);
          const newTime = get24HourTime(hour, minute, newAmPm);
          onChange(newTime);
        }}
        className="w-16 h-10 border rounded-md px-2"
      >
        <option value="AM">AM</option>
        <option value="PM">PM</option>
      </select>
    </div>
  );
};

export default TimePicker12Hour;
