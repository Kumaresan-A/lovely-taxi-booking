import { BookingOperation } from "../Operations/BookingOperation";

export const BookingSection = () => {
  return (
    <div>
      <section className="relative w-full overflow-hidden bg-[linear-gradient(135deg,#f8f3ff_0%,#fff2f5_45%,#fff7f0_100%)] py-8 md:py-20">
        <div className="absolute -left-14 top-10 h-52 w-52 rounded-full bg-[#6C3BFF]/10 blur-3xl" />
        <div className="absolute -right-16 bottom-4 h-56 w-56 rounded-full bg-[#FF5C8A]/10 blur-3xl" />

        <div className="relative w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            <div className="order-2 flex-1 text-center lg:order-1 lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#6C3BFF]/10 bg-white/80 px-3 py-1.5 text-sm font-medium text-[#6C3BFF] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#FF7A45]" />
                Quick trip booking
              </div>
              <h1 className="mb-4 text-3xl font-black tracking-[-0.06em] text-slate-900 md:text-4xl lg:text-5xl">
                Book your
                <span className="gradient-text">ride in seconds</span>
              </h1>
              <p className="mb-4 px-4 text-base text-slate-600 md:mb-6 md:text-lg lg:px-0">
                Fast, reliable, and comfortable taxi service at your fingertips.
                <br className="hidden md:block" />
                Download our app or book online now.
              </p>
            </div>

            <BookingOperation />
          </div>
        </div>
      </section>
    </div>
  );
};
