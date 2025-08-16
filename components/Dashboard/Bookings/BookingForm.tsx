"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PlacesAutocomplete } from "@/components/ui/places-autocomplete";
import { TimePicker } from "@/components/ui/time-picker";
import { FEATURE_FLAGS } from "@/config/featureFlag.constant";
import { IBookingFormNewProps } from "@/src/types/web/bookingPage.types";
import { Clock } from "lucide-react";
import { useState } from "react";

const BookingForm = ({
  form,
  isLoading,
  handleFormSubmit,
  mode = "create",
}: IBookingFormNewProps) => {
  // Set form to read-only in view mode
  const isViewMode = mode === "view";

  // Local state to toggle between autocomplete and normal input
  const [usePlaceAutocomplete, setUsePlaceAutocomplete] = useState(
    FEATURE_FLAGS.ENABLE_PLACE_AUTOCOMPLETE
  );

  return (
    <Form {...form}>
      <form
        id="booking-form"
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="space-y-4 md:space-y-6"
      >
        {/* Full Name */}
        <FormField
          control={form.control}
          name="customer_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your full name"
                  {...field}
                  value={field.value || ""}
                  disabled={isViewMode || isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Mobile Number */}
        <FormField
          control={form.control}
          name="customer_phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mobile Number</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-muted-foreground">
                    +91
                  </span>
                  <Input
                    type="tel"
                    placeholder="Enter mobile number"
                    className="pl-12"
                    {...field}
                    value={field.value || ""}
                    disabled={isViewMode || isLoading}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Pickup Location */}
        <FormField
          control={form.control}
          name="pickup_address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pickup Address</FormLabel>
              <FormControl>
                {usePlaceAutocomplete ? (
                  <PlacesAutocomplete
                    placeholder="Enter pickup address"
                    value={field.value || ""}
                    disabled={isViewMode || isLoading}
                    onChangeAction={(address, place) => {
                      field.onChange(address);
                      if (place?.geometry?.location) {
                        form.setValue("pickup_location", {
                          lat: place.geometry.location.lat(),
                          lng: place.geometry.location.lng(),
                        });
                      }
                    }}
                    onApiError={() => setUsePlaceAutocomplete(false)}
                  />
                ) : (
                  <Input
                    placeholder="Enter pickup address"
                    value={field.value || ""}
                    onChange={(e) => field.onChange(e.target.value)}
                    disabled={isViewMode || isLoading}
                  />
                )}
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Dropoff Location */}
        <FormField
          control={form.control}
          name="dropoff_address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Drop Address</FormLabel>
              <FormControl>
                {usePlaceAutocomplete ? (
                  <PlacesAutocomplete
                    placeholder="Enter drop address"
                    value={field.value || ""}
                    disabled={isViewMode || isLoading}
                    onChangeAction={(address, place) => {
                      field.onChange(address);
                      if (place?.geometry?.location) {
                        form.setValue("dropoff_location", {
                          lat: place.geometry.location.lat(),
                          lng: place.geometry.location.lng(),
                        });
                      }
                    }}
                    onApiError={() => setUsePlaceAutocomplete(false)}
                  />
                ) : (
                  <Input
                    placeholder="Enter drop address"
                    value={field.value || ""}
                    onChange={(e) => field.onChange(e.target.value)}
                    disabled={isViewMode || isLoading}
                  />
                )}
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Date & Time */}
        <div className="space-y-2">
          <FormLabel>Booking Time</FormLabel>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="booking_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Date</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Clock className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="date"
                        className="pl-8"
                        min={new Date().toISOString().split("T")[0]}
                        defaultValue={new Date().toISOString().split("T")[0]}
                        disabled={isViewMode || isLoading}
                        {...field}
                        onChange={(e) => {
                          const timeValue =
                            form.getValues("booking_time") || "";
                          const timePart = timeValue
                            ? timeValue.split("T")[1]
                            : "00:00";
                          const newDateTime = `${e.target.value}T${timePart}`;
                          form.setValue("booking_time", newDateTime, {
                            shouldValidate: true,
                          });
                          field.onChange(e);
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="booking_time_only"
              render={({ field }) => {
                // Calculate default time on client side
                let defaultTime = "12:00";
                if (typeof window !== "undefined") {
                  const now = new Date();
                  const futureTime = new Date(now.getTime() + 5 * 60000); // Add 5 minutes
                  const hours = String(futureTime.getHours()).padStart(2, "0");
                  const minutes = String(futureTime.getMinutes()).padStart(
                    2,
                    "0"
                  );
                  defaultTime = `${hours}:${minutes}`;
                }

                return (
                  <FormItem>
                    <FormLabel className="sr-only">Time</FormLabel>
                    <FormControl>
                      <TimePicker
                        value={field.value || defaultTime}
                        disabled={isViewMode || isLoading}
                        onTimeChangeAction={(time24: string) => {
                          const dateValue =
                            form.getValues("booking_date") ||
                            new Date().toISOString().split("T")[0];
                          const newDateTime = `${dateValue}T${time24}`;
                          form.setValue("booking_time", newDateTime, {
                            shouldValidate: true,
                          });
                          field.onChange(time24);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            {form.formState.errors.booking_time && (
              <div className="col-span-2 -mt-2">
                <p className="text-sm font-medium text-destructive">
                  {String(form.formState.errors.booking_time.message)}
                </p>
              </div>
            )}
          </div>
          <FormField
            control={form.control}
            name="booking_time"
            render={({ field }) => (
              <FormItem className="hidden">
                <FormControl>
                  <Input type="hidden" {...field} />
                </FormControl>
                <FormMessage>
                  {form.formState.errors.booking_time?.message && (
                    <span>
                      {String(form.formState.errors.booking_time.message)}
                    </span>
                  )}
                </FormMessage>
              </FormItem>
            )}
          />
        </div>
      </form>
    </Form>
  );
};

export default BookingForm;
