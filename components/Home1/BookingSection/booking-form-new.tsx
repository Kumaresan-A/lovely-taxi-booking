"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Clock, MapPin } from "lucide-react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { FORM_SCHEMA, FROM_INTIAL_VALUE } from "@/lib/Validations/bookingForm.validation"


const BookingFormNew = (props: any) => {
  const {isLoading, handleFormSubmit} = props;

  const form = useForm({
    resolver: zodResolver(FORM_SCHEMA),
    defaultValues: FROM_INTIAL_VALUE,
  }) as any // Type assertion to handle complex types

  const onSubmit = (data: any) => {
    const formattedValues = {
      ...data,
      pickup_location: data.pickup_location || { lat: 0, lng: 0 },
      dropoff_location: data.dropoff_location || { lat: 0, lng: 0 },
      status: data.status || 'pending'
    };
    handleFormSubmit(formattedValues);
  };

    return (
      <section className="w-full bg-gradient-to-r from-pink-100 to-teal-100 py-20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">

        {/* Left Banner Text */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Book Your Ride in Seconds</h1>
          <p className="text-gray-600 text-lg mb-6">
            Fast, reliable, and comfortable taxi service at your fingertips.<br />
            Download our app or book online now.
          </p>
          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">Book Now</button>
            {/* <button className="bg-white text-black border px-6 py-3 rounded hover:bg-gray-100 transition">Download App</button> */}
          </div>
        </div>

        {/* Right Booking Form */}
        <div className="flex-1 max-w-md w-full">
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Full Name */}
                  <FormField
                    control={form.control}
                    name="full_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your full name"
                            {...field}
                            value={field.value || ''}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Mobile Number */}
                  <FormField
                    control={form.control}
                    name="mobile_number"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mobile Number</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-muted-foreground">+91</span>
                            <Input
                              type="tel"
                              placeholder="Enter mobile number"
                              className="pl-12"
                              {...field}
                              value={field.value || ''}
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
                          <div className="relative">
                            <MapPin className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              placeholder="Enter pickup address"
                              className="pl-8"
                              {...field}
                              value={field.value || ''}
                            />
                          </div>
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
                          <div className="relative">
                            <MapPin className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              placeholder="Enter drop address"
                              className="pl-8"
                              {...field}
                              value={field.value || ''}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Date & Time */}
                  <FormField
                    control={form.control}
                    name="booking_time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Booking Time</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Clock className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                              type="datetime-local"
                              className="pl-8"
                              {...field}
                              min={new Date().toISOString().slice(0, 16)}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Vehicle Type */}
                  {/* <FormField
                    control={form.control}
                    name="vehicleType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vehicle Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select vehicle type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                            <SelectItem value="suv">SUV</SelectItem>
                            <SelectItem value="van">Van</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}

                  {/* Submit Button */}
                  <div className="flex flex-col gap-4">
                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? "Processing..." : "Book Now"}
                    </Button>

                    <button
                      type="button"
                      onClick={() => form.reset(FROM_INTIAL_VALUE)}
                      disabled={isLoading}
                      className="text-sm text-gray-600 hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed underline underline-offset-4 decoration-1"
                    >
                      Clear Form
                    </button>
                  </div>


                </form>
              </Form>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
    )
}

export default BookingFormNew;
