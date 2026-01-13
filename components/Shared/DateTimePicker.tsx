import { Calendar } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import TimePicker from "@/components/ui/time-picker";

import CustomDatePicker from "./DatePicker";

interface DateTimePickerProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  minDate?: string; // YYYY-MM-DD format
  maxDate?: string; // YYYY-MM-DD format
  disabled?: boolean;
}

const DateTimePicker = ({
  name,
  label,
  placeholder = "Select date and time",
  required = false,
  className = "",
  minDate,
  maxDate,
  disabled = false,
}: DateTimePickerProps) => {
  const form = useFormContext();

  // Determine which fields to use based on the name
  const isPickup = name === "pickupDateTime";
  const dateFieldName = isPickup ? "bookingDate" : "returnDate";
  const timeFieldName = isPickup ? "bookingTime" : "returnTime";

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => {
        const [selectedDate, setSelectedDate] = useState<string>("");
        const [selectedTime, setSelectedTime] = useState<string>("");

        const handleDateChange = useCallback(
          (date: string | null) => {
            const dateString = date || "";
            setSelectedDate(dateString);

            // Update the separate date field
            form.setValue(dateFieldName, dateString);

            // Only create combined value if both date and time are present
            if (dateString && selectedTime) {
              const combinedValue = `${dateString}T${selectedTime}`;
              field.onChange(combinedValue);
            } else {
              // Clear combined field if either date or time is missing
              field.onChange("");
            }

            // Trigger validation when user interacts with the field
            form.trigger([name, dateFieldName, timeFieldName]);
          },
          [selectedTime, field, form, dateFieldName, timeFieldName, name]
        );

        const handleTimeChange = useCallback(
          (time: string) => {
            setSelectedTime(time);

            // Update the separate time field
            form.setValue(timeFieldName, time);

            // Only create combined value if both date and time are present
            if (selectedDate && time) {
              const combinedValue = `${selectedDate}T${time}`;
              field.onChange(combinedValue);
            } else {
              // Clear combined field if either date or time is missing
              field.onChange("");
            }

            // Trigger validation when user interacts with the field
            form.trigger([name, dateFieldName, timeFieldName]);
          },
          [selectedDate, field, form, timeFieldName, dateFieldName, name]
        );

        // Initialize with form default values and handle form resets
        useEffect(() => {
          const dateValue = form.watch(dateFieldName);
          const timeValue = form.watch(timeFieldName);

          // Update state for any partial or complete selections
          if (dateValue || timeValue) {
            setSelectedDate(dateValue || "");
            setSelectedTime(timeValue || "");

            // Set combined field only if both are present
            if (dateValue && timeValue) {
              const combinedValue = `${dateValue}T${timeValue}`;
              field.onChange(combinedValue);
            } else {
              // Clear combined field if either is missing
              field.onChange("");
            }
          } else {
            // Clear the fields if no values (form reset)
            setSelectedDate("");
            setSelectedTime("");
            field.onChange("");
          }
        }, [
          form.watch(dateFieldName),
          form.watch(timeFieldName),
          field,
          dateFieldName,
          timeFieldName,
        ]);

        // Watch for changes in form values - optimized to prevent excessive re-renders
        useEffect(() => {
          const subscription = form.watch(
            (value, { name: changedFieldName }) => {
              // Only update if the relevant fields changed
              if (
                changedFieldName === dateFieldName ||
                changedFieldName === timeFieldName ||
                changedFieldName === name ||
                changedFieldName === "tripType" // Watch for trip type changes
              ) {
                const currentDateValue = value[
                  dateFieldName as keyof typeof value
                ] as string;
                const currentTimeValue = value[
                  timeFieldName as keyof typeof value
                ] as string;
                const currentCombinedValue = value[
                  name as keyof typeof value
                ] as string;
                const tripType = value.tripType as string;

                // Update state only if values actually changed
                if (
                  currentDateValue !== selectedDate ||
                  currentTimeValue !== selectedTime
                ) {
                  if (
                    currentCombinedValue &&
                    typeof currentCombinedValue === "string" &&
                    currentCombinedValue.includes("T")
                  ) {
                    const [date, time] = currentCombinedValue.split("T");
                    setSelectedDate(date);
                    setSelectedTime(time);
                  } else if (currentDateValue && currentTimeValue) {
                    setSelectedDate(currentDateValue);
                    setSelectedTime(currentTimeValue);
                  }
                }

                // Don't trigger validation on trip type change to avoid showing errors prematurely
                // Validation will be triggered when user actually interacts with the fields
              }
            }
          );

          return () => subscription.unsubscribe();
        }, [
          form,
          dateFieldName,
          timeFieldName,
          name,
          selectedDate,
          selectedTime,
        ]);

        return (
          <FormItem className={className}>
            <FormLabel className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4" />
              {label} {required && "*"}
            </FormLabel>
            <div className="grid grid-cols-2 gap-3">
              {/* Date Picker */}
              <FormControl>
                <CustomDatePicker
                  value={selectedDate}
                  onChange={handleDateChange}
                  disabled={disabled}
                  minDate={
                    isPickup
                      ? new Date() // For pickup: disable dates before today
                      : form.watch("bookingDate") // For return: disable dates before pickup date
                        ? new Date(form.watch("bookingDate"))
                        : new Date() // Fallback to today if no pickup date selected
                  }
                />
              </FormControl>

              {/* Time Picker */}
              <FormControl>
                <TimePicker
                  className="h-11"
                  value={selectedTime}
                  onChange={handleTimeChange}
                  disabled={disabled}
                />
              </FormControl>
            </div>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default DateTimePicker;
