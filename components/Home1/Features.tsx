import { Car, Clock, CreditCard, Shield, Smartphone, Users } from "lucide-react"

export function Features() {
  return (
    <section id="services" className="py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Services</h2>
                  <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    We offer a variety of services to meet your transportation needs
                  </p>
                </div>
              </div>
    <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Car className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Standard Taxi</h3>
        <p className="text-gray-500">Comfortable sedans for everyday travel needs. Perfect for 1-4 passengers.</p>
      </div>
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Users className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Family Van</h3>
        <p className="text-gray-500">
          Spacious vans for larger groups or families. Can accommodate up to 7 passengers.
        </p>
      </div>
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Shield className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Premium Service</h3>
        <p className="text-gray-500">Luxury vehicles with professional drivers for a premium experience.</p>
      </div>
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Clock className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Airport Transfers</h3>
        <p className="text-gray-500">Reliable airport pickup and drop-off services with flight tracking.</p>
      </div>
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <CreditCard className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Corporate Accounts</h3>
        <p className="text-gray-500">Business accounts with monthly billing and detailed reports.</p>
      </div>
      <div className="flex flex-col p-6 rounded-lg border bg-card">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Smartphone className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold mb-2">Mobile App</h3>
        <p className="text-gray-500">Book, track, and manage your rides with our easy-to-use mobile app.</p>
      </div>
    </div>
    </div>
          </section>
  )
}
