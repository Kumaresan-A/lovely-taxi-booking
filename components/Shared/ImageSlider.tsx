"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const SHOW_ARROW = false;

// List of car images
const carImages = [
  // { src: "/car/innova1.png", alt: "Innova Car" },
  // { src: "/car/sedan-prime.png", alt: "Sedan Prime" },
  // { src: "/car/suv-prime.png", alt: "SUV Prime" },
  // { src: "/car/fortuner-car.png", alt: "Fortuner" },
  { src: "/car/sedan-lovely-taxi.png", alt: "Sedan Lovely Taxi" },
  { src: "/car/green-car.png", alt: "Green Car" },
  { src: "/car/swift-car.png", alt: "Swift Car" },
  { src: "/car/bolero-car.png", alt: "Bolero Car" },
  { src: "/car/sedan-car.png", alt: "Sedan Car" },
  { src: "/car/pink-car.png", alt: "Pink Car" },
];

interface IImageSliderProps {
  className?: string;
}

const ImageSlider = ({ className = "" }: IImageSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slider functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === carImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // 5 seconds interval

    return () => clearInterval(timer);
  }, []);

  // Function to go to previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? carImages.length - 1 : prevIndex - 1
    );
  };

  // Function to go to next slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === carImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div
      className={`relative flex w-full justify-center ${className}`}
      aria-live="polite"
    >
      <div className="relative w-full min-w-[260px] sm:min-w-[340px] md:w-[420px] lg:w-[520px] max-w-[550px] overflow-hidden h-[220px] sm:h-[260px] md:h-[300px] lg:h-[340px]">
        <Image
          src={carImages[currentIndex].src}
          alt={carImages[currentIndex].alt}
          fill
          className="object-contain transition-all duration-500"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 450px"
          priority
        />
      </div>

      {/* Navigation buttons */}
      {SHOW_ARROW && (
        <Button
          variant="outline"
          size="icon"
          className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white shadow-md hover:bg-white/90 md:-left-6"
          onClick={prevSlide}
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
        </Button>
      )}

      {SHOW_ARROW && (
        <Button
          variant="outline"
          size="icon"
          className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white shadow-md hover:bg-white/90 md:-right-6"
          onClick={nextSlide}
        >
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
        </Button>
      )}
    </div>
  );
};

export default ImageSlider;
