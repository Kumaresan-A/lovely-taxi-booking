"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, MapPin, Phone, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import DateTimePicker from "@/components/Shared/DateTimePicker";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type {
  IBookingFormNewProps,
  ITripTypeEnum,
} from "@/src/types/web/bookingPage.types";

import {
  getCurrentLocationWithAddress,
  getGeolocationErrorMessage,
  isGeolocationSupported,
} from "../../lib/helpers/location.helpers";
import {
  BOOKING_FORM_TABS,
  BOOKING_STATUS,
  TRIP_TYPES,
} from "../../lib/web/constants/booking.constants";
import {
  FORM_SCHEMA,
  getFormInitialValue,
} from "../../lib/web/Validations/bookingForm.validation";

const BookingForm = (props: IBookingFormNewProps) => {
  const { isLoading, handleFormSubmit, resetTrigger = false } = props;
  const [activeTab, setActiveTab] = useState<ITripTypeEnum>(
    TRIP_TYPES.one_way.id,
  );
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const form = useForm({
    resolver: zodResolver(FORM_SCHEMA),
    defaultValues: getFormInitialValue(),
    mode: "onChange",
  });

  useEffect(() => {
    if (resetTrigger) {
      form.reset(getFormInitialValue());
      setActiveTab(TRIP_TYPES.one_way.id);
    }
  }, [resetTrigger, form]);

  useEffect(() => {
    form.setValue("tripType", activeTab);
  }, [activeTab, form]);

  const handleGetCurrentLocation = async (fieldType: "pickup" | "drop") => {
    if (!isGeolocationSupported()) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    setIsGettingLocation(true);

    try {
      const locationResult = await getCurrentLocationWithAddress();

      if (fieldType === "pickup") {
        form.setValue("pickupAddress", locationResult.address);
        form.setValue("pickupLocation", locationResult.coordinates);
        form.clearErrors("pickupAddress");
      } else {
        form.setValue("dropoffAddress", locationResult.address);
        form.setValue("dropoffLocation", locationResult.coordinates);
        form.clearErrors("dropoffAddress");
      }
    } catch (error) {
      console.error("Error getting location:", error);
      alert(getGeolocationErrorMessage(error));
    } finally {
      setIsGettingLocation(false);
    }
  };

  const onSubmit = async (data: any) => {
    handleFormSubmit({
      ...data,
      pickupLocation: data.pickupLocation || { lat: 0, lng: 0 },
      dropoffLocation: data.dropoffLocation || { lat: 0, lng: 0 },
      status: data.status || BOOKING_STATUS.PENDING,
    });
  };

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-[#EDE4FF] bg-white shadow-[0_24px_60px_rgba(45,0,94,0.14)]">
        <div className="flex overflow-hidden rounded-t-2xl bg-[#F4F0FA]">
          {BOOKING_FORM_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as ITripTypeEnum)}
              className={`flex-1 px-2 py-3 text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[var(--brand-orange)] text-white shadow-sm"
                  : "text-slate-600 hover:bg-[#EBE4F7] hover:text-slate-900"
              }`}
            >
              <span className="block">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-5 md:p-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-3.5 sm:space-y-4"
            >
              <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <User className="h-4 w-4 text-[var(--brand-orange)]" />
                        Full Name *
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your full name"
                          className="h-11 rounded-xl border-[#E8E0F5]"
                          {...field}
                          value={field.value || ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customerPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Phone className="h-4 w-4 text-[var(--brand-orange)]" />
                        Mobile Number *
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                            +91
                          </span>
                          <Input
                            type="tel"
                            placeholder="Enter mobile number"
                            className="h-11 rounded-xl border-[#E8E0F5] pl-12"
                            {...field}
                            value={field.value || ""}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="pickupAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex w-full items-center justify-between text-sm font-medium text-slate-700">
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[var(--brand-orange)]" />
                        Pickup Location *
                      </span>
                      <button
                        type="button"
                        onClick={() => handleGetCurrentLocation("pickup")}
                        disabled={isGettingLocation}
                        className="text-sm font-medium text-[#4A6CF7] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGettingLocation
                          ? "Getting location..."
                          : "Current Location"}
                      </button>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter pickup address"
                        className="h-11 rounded-xl border-[#E8E0F5]"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dropoffAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex w-full items-center justify-between text-sm font-medium text-slate-700">
                      <span className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[var(--brand-orange)]" />
                        Drop Location *
                      </span>
                      <button
                        type="button"
                        onClick={() => handleGetCurrentLocation("drop")}
                        disabled={isGettingLocation}
                        className="text-sm font-medium text-[#4A6CF7] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isGettingLocation
                          ? "Getting location..."
                          : "Current Location"}
                      </button>
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter drop address"
                        className="h-11 rounded-xl border-[#E8E0F5]"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DateTimePicker
                name="pickupDateTime"
                label="Pickup Date & Time"
                required={true}
              />

              {activeTab === "round_trip" && (
                <DateTimePicker
                  name="returnDateTime"
                  label="Return Date & Time"
                  required={true}
                />
              )}

              {activeTab === "local" && (
                <FormField
                  control={form.control}
                  name="localHours"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Clock className="h-4 w-4 text-[var(--brand-orange)]" />
                        Hours Required
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          max="24"
                          placeholder="Enter hours (1-24)"
                          className="h-11 rounded-xl border-[#E8E0F5]"
                          {...field}
                          value={field.value || ""}
                          onChange={(e) =>
                            field.onChange(parseInt(e.target.value) || 1)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="h-12 w-full rounded-xl bg-[var(--brand-orange)] text-base font-semibold text-white shadow-md shadow-orange-500/20 transition hover:brightness-110"
              >
                {isLoading ? "Processing..." : "Book Now"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
