import ImageSlider from "../Shared/ImageSlider";

export const Banner = () => {
  return (
    <section className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(108,59,255,0.28),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,92,138,0.24),transparent_28%),linear-gradient(135deg,#e8deff_0%,#ffe8f0_48%,#ffe0d4_100%)]" />
      <div className="absolute -left-16 top-12 h-56 w-56 rounded-full bg-[#6C3BFF]/25 blur-3xl" />
      <div className="absolute bottom-10 right-8 h-52 w-52 rounded-full bg-[#FF7A45]/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl w-full">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#6C3BFF]/15 bg-white/70 px-3 py-1.5 text-sm font-medium text-[#6C3BFF] shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF7A45]" />
              Fast & premium city rides
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl xl:text-6xl">
                Book your<br />
                <span className="gradient-text">ride in seconds</span>
              </h1>
              <p className="max-w-[600px] text-base text-slate-600 md:text-xl">
                Fast, reliable, and comfortable taxi service at your fingertips.
                Download our app or book online now.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl lg:mr-0">
            <ImageSlider />
          </div>
        </div>
      </div>
    </section>
  );
};
