import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="landing-hero relative bg-[linear-gradient(145deg,#1a0538_0%,var(--brand-hero-purple)_42%,#4a1a8a_78%,#2a0a55_100%)] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(255,122,69,0.35), transparent 28%), radial-gradient(circle at 78% 30%, rgba(255,92,138,0.22), transparent 30%), radial-gradient(circle at 50% 100%, rgba(108,59,255,0.35), transparent 40%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden bg-[linear-gradient(180deg,transparent,rgba(10,0,30,0.55))]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 flex h-20 items-end justify-around overflow-hidden opacity-30 sm:h-28"
      >
        <span className="h-10 w-8 rounded-t-sm bg-[#1a0a35] sm:h-14 sm:w-10" />
        <span className="h-16 w-10 rounded-t-sm bg-[#220d42] sm:h-24 sm:w-12" />
        <span className="h-12 w-8 rounded-t-sm bg-[#1a0a35] sm:h-16 sm:w-10" />
        <span className="mb-2 h-14 w-14 rounded-full border-4 border-[#3d1a6e] sm:h-20 sm:w-20" />
        <span className="h-20 w-12 rounded-t-sm bg-[#220d42] sm:h-28 sm:w-14" />
        <span className="h-14 w-9 rounded-t-sm bg-[#1a0a35] sm:h-20 sm:w-11" />
        <span className="h-10 w-8 rounded-t-sm bg-[#220d42] sm:h-14 sm:w-10" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:pb-28 lg:pt-16">
        <div className="order-1 text-center lg:text-left">
          <h1 className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Book Your Ride in Seconds
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/80 sm:mt-4 sm:text-base lg:mx-0 lg:text-lg">
            Fast, reliable, and comfortable rides anytime, anywhere.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 lg:justify-start">
            <a
              href="#booking"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--brand-orange)] px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110"
            >
              Book Now
            </a>
            <Link
              href="#how-it-works"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/70 bg-transparent px-6 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="order-2 flex justify-center lg:justify-end lg:pr-2">
          <div className="relative aspect-[8/5] w-full max-w-[280px] sm:max-w-[420px] lg:max-w-[520px]">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,122,69,0.28),transparent_65%)] blur-2xl sm:-inset-6"
            />
            <Image
              src="/car/sedan-lovely-taxi.png"
              alt="Lovely Taxi sedan"
              width={640}
              height={400}
              priority
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 560px"
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
