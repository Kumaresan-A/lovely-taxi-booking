import { MapPin, Calendar, Car } from "lucide-react"

export function HowItWorks() {
  return (
    <div className="grid gap-6 mt-8 md:grid-cols-3">
      <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <MapPin className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Enter Location</h3>
        <p className="text-gray-500">Enter your pickup location and destination to get started.</p>
      </div>
      <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Calendar className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Choose Date & Time</h3>
        <p className="text-gray-500">Select when you need the ride and choose your preferred vehicle.</p>
      </div>
      <div className="flex flex-col items-center text-center p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Car className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Confirm & Ride</h3>
        <p className="text-gray-500">Confirm your booking and enjoy your comfortable ride.</p>
      </div>
    </div>
  )
}
