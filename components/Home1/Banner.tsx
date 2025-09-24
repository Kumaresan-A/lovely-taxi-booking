import { Button } from "@/components/ui/button";
import { Link } from "lucide-react";
import ImageSlider from "../Shared/ImageSlider";

export const Banner = () => {
  return (
    <section className="py-12 flex justify-center items-center bg-gradient-to-r from-rose-100 to-teal-100">
      <div className="max-w-7xl w-full">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Book Your Ride in Seconds
              </h1>
              <p className="max-w-[600px] text-gray-500 md:text-xl">
                Fast, reliable, and comfortable taxi service at your fingertips.
                Download our app or book online now.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="#booking">
                <Button size="lg" className="px-8">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
          <div className="mx-auto lg:mr-0">
            <ImageSlider />
          </div>
        </div>
      </div>
    </section>
  );
};
