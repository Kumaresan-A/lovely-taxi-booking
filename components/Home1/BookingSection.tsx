import { BookingOperation } from "../Operations/BookingOperation";

export const BookingSection = () => {
  return (
    <div>
      <section className="w-full bg-gradient-to-r from-pink-100 to-teal-100 py-8 md:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            {/* Left Banner Text - Mobile First */}
            <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                Book Your Ride in Seconds
              </h1>
              <p className="text-gray-600 text-base md:text-lg mb-4 md:mb-6 px-4 lg:px-0">
                Fast, reliable, and comfortable taxi service at your fingertips.
                <br className="hidden md:block" />
                Download our app or book online now.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  Book Now
                </button>
              </div>
            </div>

            <BookingOperation />
          </div>
        </div>
      </section>
    </div>
  );
};
