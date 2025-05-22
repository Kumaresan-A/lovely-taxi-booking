import BookingForm from "../../Shared/BookingForm";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import BookingFormNew from "./booking-form-new";

const BookingSection = () => {

return (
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
                    <Link href="#download">
                      <Button size="lg" variant="outline" className="px-8">
                        Download App
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col space-y-4 justify-end"> 
                  <div className="w-[60%] mr-0">
                  <BookingFormNew />
                  </div>
                </div>
              </div>
            </div>
          </section>
)
}

export default BookingSection
