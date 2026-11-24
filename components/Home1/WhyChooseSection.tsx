import { Clock, Phone, Star } from "lucide-react";

import { Card, CardContent } from "../ui/card";

export const WhyChooseSection = () => {
  return (
    <section className="bg-[linear-gradient(135deg,#fff7fa_0%,#fff2ee_38%,#f7f4ff_100%)] px-4 py-12 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF5C8A]/10 bg-white/80 px-3 py-1.5 text-sm font-medium text-[#FF5C8A] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#6C3BFF]" />
            Why travellers choose us
          </div>
          <h2 className="mb-4 text-3xl font-black tracking-[-0.06em] text-slate-900 md:text-5xl">
            Why Choose Lovely Taxi?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Experience the best taxi service with our commitment to safety,
            reliability, and convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <Card className="border-white/60 bg-white/80 text-center shadow-[0_18px_40px_rgba(108,59,255,0.08)]">
            <CardContent className="pt-6">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6C3BFF] to-[#8F5BFF] text-white shadow-lg shadow-[#6C3BFF]/20">
                <Clock className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">24/7 Availability</h3>
              <p className="text-slate-600">
                Book a ride anytime, anywhere. Our drivers are available round
                the clock.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/60 bg-white/80 text-center shadow-[0_18px_40px_rgba(255,92,138,0.08)]">
            <CardContent className="pt-6">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF5C8A] to-[#FF7A45] text-white shadow-lg shadow-[#FF5C8A]/20">
                <Star className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Top-Rated Drivers</h3>
              <p className="text-slate-600">
                All our drivers are verified, experienced, and highly rated by
                customers.
              </p>
            </CardContent>
          </Card>

          <Card className="border-white/60 bg-white/80 text-center shadow-[0_18px_40px_rgba(255,122,69,0.08)]">
            <CardContent className="pt-6">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF7A45] to-[#FFB066] text-white shadow-lg shadow-[#FF7A45]/20">
                <Phone className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Easy Booking</h3>
              <p className="text-slate-600">
                Simple and quick booking process. Get a ride in just a few taps.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
