"use client";

import { Car, Clock, Filter, MapPin, Star, Users } from "lucide-react";
import { useState } from "react";

import { ImageWithFallback } from "@/components/Shared/ImageWithFallback";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { FEATURE_FLAGS } from "../../config/featureFlag.constant";
import { VEHICLE_IMAGES } from "../../lib/web/constants/vehicleList.constant";
import type { IVehicle } from "../../src/types/web/vehiclePage.types";
import type { IVehicleType } from "../../src/types/web/vehicleType.types";

interface ServicesPageClientProps {
  vehicleTypes: IVehicleType[];
  vehicles: IVehicle[];
  _slug?: string | null;
}

function ServicesPageClient({
  vehicleTypes,
  vehicles,
  _slug,
}: ServicesPageClientProps) {
  const [selectedType, setSelectedType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (selectedType === "All") return true;
    return vehicle.vehicle_type?.name === selectedType;
  });

  console.log("filteredVehicles", filteredVehicles);
  const availableVehicles = filteredVehicles.filter(
    (v) => v.status === "active" || v.is_active,
  ).length;

  const getAvailabilityColor = (status: string, isActive: boolean) => {
    if (status === "active" || isActive) {
      return "bg-green-100 text-green-800 border-green-200";
    } else if (status === "busy") {
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    } else if (status === "maintenance") {
      return "bg-red-100 text-red-800 border-red-200";
    }
    return "bg-gray-100 text-gray-800 border-gray-200";
  };

  const handleBookNow = (vehicleId: number) => {
    // Navigate to booking with selected vehicle
    window.location.href = `/?vehicle=${vehicleId}`;
  };

  // Create vehicle type options including "All"
  const vehicleTypeOptions = ["All", ...vehicleTypes.map((type) => type.name)];

  // Helper function to get vehicle image
  const getVehicleImage = (vehicle: IVehicle) => {
    const vehicleName = vehicle?.model;
    const formatedVehicleName = vehicleName.replaceAll(" ", "-").toLowerCase();
    const vehicleImgSrc =
      VEHICLE_IMAGES[formatedVehicleName as keyof typeof VEHICLE_IMAGES]?.src;
    return vehicleImgSrc || "/car/swift-car.png";
  };

  // Helper function to get estimated time (mock data for now)
  const getEstimatedTime = () => {
    const times = [
      "3 mins",
      "5 mins",
      "7 mins",
      "8 mins",
      "12 mins",
      "15 mins",
    ];
    return times[Math.floor(Math.random() * times.length)];
  };

  // Helper function to format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  // Helper function to check if vehicle is expiring soon (within 30 days)
  const isExpiringSoon = (dateString: string) => {
    const expiryDate = new Date(dateString);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30 && diffDays > 0;
  };

  // Helper function to get vehicle features based on available data
  /*  const getVehicleFeatures = (vehicle: IVehicle) => {
    const features = [];

    if (vehicle.color) features.push(vehicle.color);
    if (vehicle.year) features.push(`${vehicle.year}`);
    if (vehicle.model) features.push(vehicle.model);

    // Add expiry warnings
    if (isExpiringSoon(vehicle.insurance_expiry_date)) {
      features.push("Insurance Expiring Soon");
    }
    if (isExpiringSoon(vehicle.fitness_expiry_date)) {
      features.push("Fitness Expiring Soon");
    }

    return features;
  }; */

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="brand-gradient text-primary-foreground">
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
            {vehicleTypeOptions.map((type) => (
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
              {vehicleTypeOptions.map((type) => (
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
            {filteredVehicles.map((vehicle) => {
              const vehicleImageSrc = getVehicleImage(vehicle);
              return (
                <Card
                  key={vehicle.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="relative">
                    <ImageWithFallback
                      src={vehicleImageSrc}
                      alt={`${vehicle.vehicle_type?.name || "Vehicle"} - ${vehicle.license_plate_number}`}
                      className="w-full h-48 sm:h-56 object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge
                        className={getAvailabilityColor(
                          vehicle.status,
                          vehicle.is_active,
                        )}
                      >
                        {vehicle.status === "active" || vehicle.is_active
                          ? "Available"
                          : vehicle.status}
                      </Badge>
                    </div>
                    {FEATURE_FLAGS.IS_SHOW_ESTIMATE_TIME && (
                      <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded text-xs">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {getEstimatedTime()}
                      </div>
                    )}
                  </div>

                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">
                          {vehicle.vehicle_type?.name || "Vehicle"} -{" "}
                          {vehicle.license_plate_number}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {vehicle.model} ({vehicle.year}) • {vehicle.color}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Owner: {vehicle.owner_name} {vehicle.owner_surname}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>4.5</span>
                        <span className="text-muted-foreground">(128)</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-4">
                      {vehicle.vehicle_type?.description ||
                        `${vehicle.color} ${vehicle.model} ${vehicle.year} - Professional service`}
                    </p>

                    <div className="space-y-3">
                      {/* Vehicle Info and Pricing */}
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{vehicle.vehicle_type?.name || "Vehicle"}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">
                            ${vehicle.vehicle_type?.per_km_rate || "0"}/km
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ${vehicle.vehicle_type?.per_hour_rate || "0"}/hour
                          </div>
                        </div>
                      </div>

                      {/* Vehicle Details */}
                      <div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          <Badge variant="secondary" className="text-xs">
                            {vehicle.color}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {vehicle.year}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {vehicle.model}
                          </Badge>
                          {isExpiringSoon(vehicle.insurance_expiry_date) && (
                            <Badge variant="destructive" className="text-xs">
                              Insurance Expiring
                            </Badge>
                          )}
                          {isExpiringSoon(vehicle.fitness_expiry_date) && (
                            <Badge variant="destructive" className="text-xs">
                              Fitness Expiring
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Important Dates */}
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div className="flex justify-between">
                          <span>Insurance:</span>
                          <span
                            className={
                              isExpiringSoon(vehicle.insurance_expiry_date)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            {formatDate(vehicle.insurance_expiry_date)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fitness:</span>
                          <span
                            className={
                              isExpiringSoon(vehicle.fitness_expiry_date)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            {formatDate(vehicle.fitness_expiry_date)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Registration:</span>
                          <span
                            className={
                              isExpiringSoon(vehicle.registration_end_date)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            {formatDate(vehicle.registration_end_date)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax Paid Until:</span>
                          <span
                            className={
                              isExpiringSoon(vehicle.tax_paid_until)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            {formatDate(vehicle.tax_paid_until)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Commercial Permit:</span>
                          <span
                            className={
                              isExpiringSoon(vehicle.commercial_permit_end_date)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            {formatDate(vehicle.commercial_permit_end_date)}
                          </span>
                        </div>
                      </div>

                      {/* Book Button */}
                      <Button
                        className="w-full bg-[#FF5C8A] hover:bg-[#FF5C8A]/90 text-white"
                        disabled={
                          vehicle.status !== "active" && !vehicle.is_active
                        }
                        onClick={() => handleBookNow(vehicle.id)}
                      >
                        {vehicle.status === "active" || vehicle.is_active
                          ? "Book Now"
                          : "Not Available"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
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
}

export default ServicesPageClient;
