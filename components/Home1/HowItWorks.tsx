import { Calendar, Car, MapPin } from "lucide-react";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-12 md:py-24 lg:py-32 bg-slate-50 flex justify-center"
    >
      <div className="container px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              How It Works
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Book your ride in three simple steps
            </p>
          </div>
        </div>
        <div className="grid gap-6 mt-8 md:grid-cols-3">
          <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Enter Location</h3>
            <p className="text-gray-500">
              Enter your pickup location and destination to get started.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Calendar className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Choose Date & Time</h3>
            <p className="text-gray-500">
              Select when you need the ride and choose your preferred vehicle.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Car className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Confirm & Ride</h3>
            <p className="text-gray-500">
              Confirm your booking and enjoy your comfortable ride.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
