"use client";

import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Clock, MapPin, Phone, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  IBookingFormNewProps,
  ITripTypeEnum,
} from "@/src/types/web/bookingPage.types";
import {
  FORM_SCHEMA,
  getFormInitialValue,
} from "../../../lib/web/Validations/bookingForm.validation";
import {
  BOOKING_FORM_TABS,
  TRIP_TYPES,
} from "../../../lib/web/constants/booking.constants";
import TimePicker from "../../ui/time-picker";

const BookingFormNew = (props: IBookingFormNewProps) => {
  const { isLoading, handleFormSubmit, resetTrigger = false } = props;
  const [activeTab, setActiveTab] = useState<ITripTypeEnum>(
    TRIP_TYPES.one_way.id
  );

  const form = useForm({
    resolver: zodResolver(FORM_SCHEMA),
    defaultValues: getFormInitialValue(),
  });

  // Reset form when resetTrigger changes
  useEffect(() => {
    if (resetTrigger) {
      form.reset(getFormInitialValue());
      setActiveTab(TRIP_TYPES.one_way.id);
    }
  }, [resetTrigger, form]);

  // Update tripType when tab changes
  useEffect(() => {
    form.setValue("tripType", activeTab);
  }, [activeTab, form]);

  const onSubmit = (data: any) => {
    const formattedValues = {
      ...data,
      pickupLocation: data.pickupLocation || { lat: 0, lng: 0 },
      dropoffLocation: data.dropoffLocation || { lat: 0, lng: 0 },
      status: data.status || "pending",
    };
    handleFormSubmit(formattedValues);
  };

  return (
    <section className="w-full bg-gradient-to-r from-pink-100 to-teal-100 py-8 md:py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
          {/* Left Banner Text - Mobile First */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Book Your Ride in Seconds
            </h1>
            <p className="text-gray-600 text-base md:text-lg mb-4 md:mb-6 px-4 lg:px-0">
              Fast, reliable, and comfortable taxi service at your fingertips.
              <br className="hidden md:block" />
              Download our app or book online now.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                Book Now
              </button>
            </div>
          </div>

          {/* Right Booking Form - Mobile First */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg order-1 lg:order-2">
            <div className="rounded-xl border bg-white text-card-foreground shadow-lg">
              {/* Tab Navigation */}
              <div className="flex bg-gray-100 rounded-t-xl overflow-hidden">
                {BOOKING_FORM_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as ITripTypeEnum)}
                    className={`flex-1 py-3 px-2 text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-yellow-400 text-black shadow-sm"
                        : "text-gray-600 hover:text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-lg">{tab.icon}</span>
                      <span className="hidden sm:block">{tab.label}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-4 md:p-6">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4 md:space-y-6"
                  >
                    {/* Customer Name */}
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2 text-sm font-medium">
                            <User className="h-4 w-4" />
                            Full Name *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your full name"
                              className="h-11"
                              {...field}
                              value={field.value || ""}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Mobile Number */}
                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2 text-sm font-medium">
                            <Phone className="h-4 w-4" />
                            Mobile Number *
                          </FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                                +91
                              </span>
                              <Input
                                type="tel"
                                placeholder="Enter mobile number"
                                className="h-11 pl-12"
                                {...field}
                                value={field.value || ""}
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
                      name="pickupAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2 text-sm font-medium">
                            <MapPin className="h-4 w-4" />
                            Pickup Location *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter pickup address"
                              className="h-11"
                              {...field}
                              value={field.value || ""}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Dropoff Location */}
                    <FormField
                      control={form.control}
                      name="dropoffAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2 text-sm font-medium">
                            <MapPin className="h-4 w-4" />
                            Drop Location *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter drop address"
                              className="h-11"
                              {...field}
                              value={field.value || ""}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Date and Time Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Booking Date */}
                      <FormField
                        control={form.control}
                        name="bookingDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-sm font-medium">
                              <Calendar className="h-4 w-4" />
                              Date *
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="date"
                                className="h-11"
                                {...field}
                                value={field.value || ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Booking Time */}
                      <FormField
                        control={form.control}
                        name="bookingTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-sm font-medium">
                              <Clock className="h-4 w-4" />
                              Time *
                            </FormLabel>
                            <FormControl>
                              {/* <Input
                                type="time"
                                className="h-11"
                                {...field}
                                value={field.value || ""}
                              /> */}
                              <TimePicker
                                className="h-11"
                                {...field}
                                value={field.value || ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Conditional Fields based on Trip Type */}
                    {activeTab === "round_trip" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Return Date */}
                        <FormField
                          control={form.control}
                          name="returnDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="flex items-center gap-2 text-sm font-medium">
                                <Calendar className="h-4 w-4" />
                                Return Date
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="date"
                                  className="h-11"
                                  {...field}
                                  value={field.value || ""}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {/* Return Time */}
                        <FormField
                          control={form.control}
                          name="returnTime"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="flex items-center gap-2 text-sm font-medium">
                                <Clock className="h-4 w-4" />
                                Return Time
                              </FormLabel>
                              <FormControl>
                                <TimePicker
                                  {...field}
                                  value={field.value || ""}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    {activeTab === "local" && (
                      <FormField
                        control={form.control}
                        name="localHours"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-sm font-medium">
                              <Clock className="h-4 w-4" />
                              Hours Required
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                min="1"
                                max="24"
                                placeholder="Enter hours (1-24)"
                                className="h-11"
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

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-black hover:bg-gray-800 text-white font-medium text-base rounded-lg transition-colors"
                    >
                      {isLoading ? "Processing..." : "Book Now"}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingFormNew;
