import { Clock, Phone, Star } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export const WhyChooseSection = () => {
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-teal-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose TaxiGo?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the best taxi service with our commitment to safety,
            reliability, and convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">24/7 Availability</h3>
              <p className="text-muted-foreground">
                Book a ride anytime, anywhere. Our drivers are available round
                the clock.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Top-Rated Drivers</h3>
              <p className="text-muted-foreground">
                All our drivers are verified, experienced, and highly rated by
                customers.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6">
              <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Easy Booking</h3>
              <p className="text-muted-foreground">
                Simple and quick booking process. Get a ride in just a few taps.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
