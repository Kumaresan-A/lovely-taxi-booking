"use client"

import { Button } from "@/components/ui/button"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import Link from "next/link";
import Image from "next/image";

import { toast } from "@/components/ui/use-toast"
import BookingForm from "../Shared/BookingForm"
import { HowItWorks } from "../Home1/HowItWorks"

import InnovaCar from "@/public/car/innova1.png"
import { Features } from "../Home1/Features"
import { Testimonials } from "../Home1/Testimonials"



const formSchema = z.object({
  pickup: z.string().min(2, {
    message: "Pickup location must be at least 2 characters.",
  }),
  destination: z.string().min(2, {
    message: "Destination must be at least 2 characters.",
  }),
  date: z.date({
    required_error: "A date is required.",
  }),
  time: z.string({
    required_error: "A time is required.",
  }),
  vehicleType: z.string({
    required_error: "Please select a vehicle type.",
  }),
})

const HomeComponent = () => {
    const router = useRouter()

    const [isLoading, setIsLoading] = useState(false)
  
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        pickup: "",
        destination: "",
        time: "",
        vehicleType: "",
      },
    })
  
    const onSubmit = (values: z.infer<typeof formSchema>) => {
      setIsLoading(true)
  
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false)
        toast({
          title: "Booking Successful",
          description: "Your taxi has been booked successfully!",
        })
        console.log(values)
        // In a real app, you would redirect to a confirmation page
        // router.push('/booking-confirmation')
      }, 1500)
    }

    return (
        <main className="flex-1">
        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-r from-rose-100 to-teal-100">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Book Your Ride in Seconds
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl">
                    Fast, reliable, and comfortable taxi service at your fingertips. Download our app or book online
                    now.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="#booking">
                    <Button size="lg" className="px-8">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="mx-auto lg:mr-0 relative">
                <Image
                  src={InnovaCar}
                  alt="Taxi Service"
                  width={450}
                  height={550}
                  className="rounded-lg object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section id="booking" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Book Your Ride</h2>
                <p className="mt-4 text-gray-500 md:text-xl">
                  Enter your pickup and destination details to get an instant quote and book your ride.
                </p>
              </div>
              <div className="w-full max-w-md mx-auto lg:mx-0">
                <BookingForm />
              </div>
            </div>
          </div>
        </section>

        <HowItWorks />
        <Features />
        <Testimonials />

        {/* INFO: Download Section is not used in this component */}
        {/* <section id="download" className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <Download />
          </div>
        </section> */}
      </main>
    )
}

export default HomeComponent;
