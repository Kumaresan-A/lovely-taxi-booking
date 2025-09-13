"use client";

import { ImageWithFallback } from "@/components/Shared/ImageWithFallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Clock, Filter, MapPin, Star, Users } from "lucide-react";
import { useState } from "react";

interface Vehicle {
  id: string;
  name: string;
  type: string;
  capacity: number;
  pricePerKm: number;
  hourlyRate: number;
  features: string[];
  rating: number;
  reviews: number;
  availability: "available" | "busy" | "maintenance";
  description: string;
  image: string;
  estimatedTime: string;
}

const vehicles: Vehicle[] = [
  {
    id: "1",
    name: "Economy Sedan",
    type: "Sedan",
    capacity: 4,
    pricePerKm: 1.2,
    hourlyRate: 25,
    features: ["AC", "GPS", "Music System"],
    rating: 4.5,
    reviews: 128,
    availability: "available",
    description: "Comfortable and affordable rides for daily commutes",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    estimatedTime: "5 mins",
  },
  {
    id: "2",
    name: "Premium SUV",
    type: "SUV",
    capacity: 7,
    pricePerKm: 2.0,
    hourlyRate: 45,
    features: ["AC", "GPS", "Premium Audio", "Leather Seats", "WiFi"],
    rating: 4.8,
    reviews: 89,
    availability: "available",
    description: "Spacious luxury vehicle perfect for families and groups",
    image:
      "https://images.unsplash.com/photo-1581540222194-0def2dda95b8?w=400&h=300&fit=crop",
    estimatedTime: "8 mins",
  },
  {
    id: "3",
    name: "Compact Hatchback",
    type: "Hatchback",
    capacity: 4,
    pricePerKm: 1.0,
    hourlyRate: 20,
    features: ["AC", "GPS"],
    rating: 4.2,
    reviews: 156,
    availability: "available",
    description: "Budget-friendly option for short trips around the city",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop",
    estimatedTime: "3 mins",
  },
  {
    id: "4",
    name: "Executive Sedan",
    type: "Sedan",
    capacity: 4,
    pricePerKm: 1.8,
    hourlyRate: 40,
    features: ["AC", "GPS", "Premium Audio", "Leather Seats", "Privacy Glass"],
    rating: 4.7,
    reviews: 73,
    availability: "available",
    description: "Professional service for business travelers and executives",
    image:
      "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=400&h=300&fit=crop",
    estimatedTime: "12 mins",
  },
  {
    id: "5",
    name: "Mini Van",
    type: "Van",
    capacity: 8,
    pricePerKm: 2.2,
    hourlyRate: 50,
    features: ["AC", "GPS", "Extra Storage", "USB Charging"],
    rating: 4.4,
    reviews: 45,
    availability: "busy",
    description: "Perfect for large groups and airport transfers",
    image:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
    estimatedTime: "15 mins",
  },
  {
    id: "6",
    name: "Electric Car",
    type: "Electric",
    capacity: 4,
    pricePerKm: 1.5,
    hourlyRate: 35,
    features: ["AC", "GPS", "Silent Drive", "Eco-Friendly", "Phone Charging"],
    rating: 4.6,
    reviews: 92,
    availability: "available",
    description: "Environmentally friendly rides with zero emissions",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
    estimatedTime: "7 mins",
  },
];

const vehicleTypes = ["All", "Sedan", "SUV", "Hatchback", "Van", "Electric"];

const ServicesPage = () => {
  const [selectedType, setSelectedType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = vehicles.filter(
    (vehicle) => selectedType === "All" || vehicle.type === selectedType
  );

  const availableVehicles = filteredVehicles.filter(
    (v) => v.availability === "available"
  ).length;

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      case "busy":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "maintenance":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleBookNow = (vehicleId: string) => {
    // Navigate to booking with selected vehicle
    window.location.href = `/?vehicle=${vehicleId}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our Vehicle Fleet
            </h1>
            <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Choose from our diverse range of vehicles to suit your travel
              needs and budget
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5" />
                <span>{availableVehicles} vehicles available</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>24/7 service</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>City-wide coverage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white border-b border-border sticky top-16 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Vehicle Types</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Desktop Filters */}
          <div className="hidden md:flex flex-wrap gap-2 mt-4">
            {vehicleTypes.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedType(type)}
                className="text-xs sm:text-sm"
              >
                {type}
              </Button>
            ))}
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="md:hidden flex flex-wrap gap-2 mt-4">
              {vehicleTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSelectedType(type);
                    setShowFilters(false);
                  }}
                  className="text-xs"
                >
                  {type}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Vehicles Grid */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <Card
                key={vehicle.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <ImageWithFallback
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-48 sm:h-56 object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge
                      className={getAvailabilityColor(vehicle.availability)}
                    >
                      {vehicle.availability}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded text-xs">
                    <Clock className="h-3 w-3 inline mr-1" />
                    {vehicle.estimatedTime}
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {vehicle.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{vehicle.rating}</span>
                      <span className="text-muted-foreground">
                        ({vehicle.reviews})
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-4">
                    {vehicle.description}
                  </p>

                  <div className="space-y-3">
                    {/* Capacity and Pricing */}
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{vehicle.capacity} passengers</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          ${vehicle.pricePerKm}/km
                        </div>
                        <div className="text-xs text-muted-foreground">
                          ${vehicle.hourlyRate}/hour
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {vehicle.features.slice(0, 3).map((feature) => (
                          <Badge
                            key={feature}
                            variant="secondary"
                            className="text-xs"
                          >
                            {feature}
                          </Badge>
                        ))}
                        {vehicle.features.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{vehicle.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Book Button */}
                    <Button
                      className="w-full"
                      disabled={vehicle.availability !== "available"}
                      onClick={() => handleBookNow(vehicle.id)}
                    >
                      {vehicle.availability === "available"
                        ? "Book Now"
                        : "Not Available"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredVehicles.length === 0 && (
            <div className="text-center py-12">
              <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No vehicles found</h3>
              <p className="text-muted-foreground">
                Try selecting a different vehicle type or check back later.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
