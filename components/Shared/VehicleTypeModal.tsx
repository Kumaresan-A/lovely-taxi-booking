"use client";

import { Zap as LightningBoltIcon, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const Image = dynamic(() => import("next/image").then((mod) => mod.default), {
  ssr: false,
});

import { Rupee } from "@/components/Shared/CurrencySymbol";

import { VEHICLE_TYPES_RESPONSE } from "../../lib/apiResponses/vehicleTypes.constant";
import { excludeUndefined } from "../../lib/helpers/common.helpers";
import { cn } from "../../lib/uiClassMerge";
import type { IVehicleType } from "../../src/types/web/vehicleType.types";

interface IVehicleTypeProps {
  handleVehicleSelectAction: (vehicle: string) => void;
  handleClosePopupAction: () => void;
  vehicleTypes: IVehicleType[];
  isLoading: boolean;
  error: string | null;
}

export const VehicleType = ({
  handleVehicleSelectAction,
  handleClosePopupAction,
  vehicleTypes,
  isLoading,
  error,
}: IVehicleTypeProps) => {
  const [selectedVehicle, setSelectedVehicle] = useState<IVehicleType | null>(
    null,
  );

  const vehicleTypesList = vehicleTypes?.length
    ? vehicleTypes
    : VEHICLE_TYPES_RESPONSE.data || [];

  const handleSelectVehicle = (vehicle: IVehicleType) => {
    setSelectedVehicle(vehicle);
    if (vehicle.id) {
      handleVehicleSelectAction(vehicle.id.toString());
    }
  };

  const getVehicleDetails = (vehicle: IVehicleType) => {
    if (!vehicle) return "";

    const detailsArr = excludeUndefined([vehicle.description]);
    return detailsArr.join(" • ");
  };

  const getVehicleFare = (vehicle: IVehicleType) => {
    if (!vehicle) return 0;
    const baseFare = parseFloat(vehicle.base_fare.toString());
    const perKmRate = parseFloat(vehicle.per_km_rate.toString());
    const perHourRate = parseFloat(vehicle.per_hour_rate.toString());

    // For now, we'll use base fare + a default distance calculation
    // You can adjust this based on your business logic
    const defaultDistance = 5; // Default 5km for calculation
    const defaultTime = 1; // Default 1 hour for calculation

    return Math.round(
      baseFare + defaultDistance * perKmRate + defaultTime * perHourRate,
    );
  };

  // Mobile/Tablet View - Split Layout
  const renderFareBreakdown = (vehicle: IVehicleType) => {
    if (!vehicle) return null;

    const baseFare = parseFloat(vehicle.base_fare.toString());
    const perKmRate = parseFloat(vehicle.per_km_rate.toString());
    const perHourRate = parseFloat(vehicle.per_hour_rate.toString());

    const defaultDistance = 5; // Default 5km for calculation
    const defaultTime = 1; // Default 1 hour for calculation

    const distanceFare = Math.round(defaultDistance * perKmRate);
    const timeFare = Math.round(defaultTime * perHourRate);
    const totalFare = baseFare + distanceFare + timeFare;

    return (
      <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200">
        <h3 className="font-medium text-lg mb-3">Fare Estimate</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Base Fare</span>
            <span className="font-medium">
              <Rupee />
              {baseFare}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">
              Distance ({defaultDistance} km)
            </span>
            <span className="font-medium">
              <Rupee />
              {distanceFare}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Time ({defaultTime} hour)</span>
            <span className="font-medium">
              <Rupee />
              {timeFare}
            </span>
          </div>
          <div className="border-t border-gray-200 my-2"></div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>
              <Rupee />
              {totalFare}
            </span>
          </div>
        </div>
      </div>
    );
  };

  const renderMobileView = () => (
    <div className="space-y-4 md:hidden">
      {vehicleTypesList.map((vehicle: IVehicleType) => {
        const vehicleDetails = getVehicleDetails(vehicle);
        const totalFare = getVehicleFare(vehicle);

        return (
          <div
            key={vehicle.id}
            className={cn(
              "border rounded-2xl overflow-hidden bg-white shadow-sm",
              selectedVehicle?.id === vehicle.id
                ? "ring-2 ring-blue-500"
                : "border-gray-200",
            )}
          >
            <div className="p-4">
              <div className="flex gap-4">
                <div className="w-24 h-20 bg-gray-200 rounded-lg flex-shrink-0">
                  <Image
                    src="/car/sedan-prime.png"
                    alt={vehicle.name}
                    width={96}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900">{vehicle.name}</h3>
                  <p className="text-sm text-gray-500">{vehicleDetails}</p>
                  <div className="mt-1">
                    {/* {vehicle.driver ? (
                      <>
                        <p className="text-sm font-medium">
                          {vehicle.driver.name}
                        </p>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="text-yellow-400">★</span>
                          <span className="ml-1">{vehicle.driver.rating}</span>
                          <span className="mx-1">•</span>
                          <span>({vehicle.driver.trips} trips)</span>
                        </div>
                      </>
                    ) : null} */}
                    {/* {vehicle.distance ? (
                      <p className="text-sm text-gray-600">
                        {vehicle.distance.toFixed(1)} km away
                      </p>
                    ) : null} */}
                    {/* {vehicle.eta ? ( */}
                    <p className="text-sm text-green-600 font-medium">
                      {/* {vehicle.eta} minutes */}
                      Soon...!
                    </p>
                    {/* ) : null} */}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {/* {vehicle.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-gray-100 rounded-full"
                      >
                        {feature}
                      </span>
                    ))} */}
                  </div>
                </div>
              </div>
              <div className="mt-4 bg-gray-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium mb-2">Fare Breakdown</h4>
                {renderFareBreakdown(vehicle)}
                <div className="mt-4 bg-blue-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Fare</span>
                    <div className="text-xl font-bold text-blue-600">
                      <Rupee />
                      {totalFare}
                    </div>
                  </div>
                </div>
                <button
                  className={`w-full mt-3 py-2 px-4 bg-black text-white rounded-lg font-medium flex items-center justify-center gap-2 ${
                    selectedVehicle?.id === vehicle.id
                      ? "bg-blue-600"
                      : "hover:bg-gray-800"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectVehicle(vehicle);
                  }}
                >
                  <LightningBoltIcon className="h-4 w-4" />
                  Select This Vehicle
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  // Desktop View - Grid Layout
  const renderDesktopView = () => (
    <div className="hidden md:block space-y-4">
      <div className="grid grid-cols-1 gap-4">
        {vehicleTypes.map((vehicle: IVehicleType) => {
          const vehicleDetails = getVehicleDetails(vehicle);
          const totalFare = getVehicleFare(vehicle);

          return (
            <div
              key={vehicle.id}
              className={cn(
                "border rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow",
                selectedVehicle?.id === vehicle.id
                  ? "ring-2 ring-blue-500"
                  : "border-gray-200",
              )}
            >
              <div className="p-6">
                <div className="flex gap-6">
                  <div className="w-32 h-28 bg-gray-200 rounded-lg flex-shrink-0">
                    <Image
                      src="/car/sedan-prime.png"
                      alt={vehicle.name}
                      width={128}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm text-gray-500">{vehicleDetails}</p>
                    <div className="mt-2">
                      <p className="text-sm text-green-600 font-medium">
                        Available
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {/* <div className="text-3xl font-bold text-blue-600">
                    {vehicle.distance ? `${vehicle.baseFare + Math.round(vehicle.distance * vehicle.pricePerKm) + vehicle.timeSurcharge}` : `${vehicle.baseFare}`}
                  </div>
                  <div className="text-sm text-gray-500">Total Fare</div> */}
                    <div className="mt-4 text-left">
                      <h4 className="font-medium mb-2">Fare Breakdown</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Base Fare</span>
                          <span className="font-medium">
                            <Rupee />
                            {parseFloat(vehicle.base_fare.toString())}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Distance (5 km)</span>
                          <span className="font-medium">
                            <Rupee />
                            {Math.round(
                              5 * parseFloat(vehicle.per_km_rate.toString()),
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time (1 hour)</span>
                          <span className="font-medium">
                            <Rupee />
                            {Math.round(
                              1 * parseFloat(vehicle.per_hour_rate.toString()),
                            )}
                          </span>
                        </div>
                        <div className="border-t border-gray-200 my-2"></div>
                        <div className="flex justify-between text-base font-semibold">
                          <span>Total:</span>
                          <span>
                            <Rupee />
                            {totalFare}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      className={`w-full mt-4 py-2 px-6 rounded-lg font-medium flex items-center justify-center gap-2 ${
                        selectedVehicle?.id === vehicle.id
                          ? "bg-blue-600 text-white"
                          : "bg-black text-white hover:bg-gray-800"
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectVehicle(vehicle);
                      }}
                    >
                      <LightningBoltIcon className="h-4 w-4" />
                      Select This Vehicle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-gray-800 rounded-2xl shadow-2xl">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">
                {`Available Vehicles ${vehicleTypes.length > 1 ? `(${vehicleTypes.length})` : ""}`}
              </h2>
              <p className="text-gray-600">Select your preferred vehicle</p>
            </div>
            <button
              onClick={handleClosePopupAction}
              className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-full hover:bg-gray-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="p-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading vehicles...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                <p className="text-red-600 font-medium mb-2">
                  Failed to load vehicles
                </p>
                <p className="text-gray-600 text-sm">{error}</p>
              </div>
            </div>
          ) : vehicleTypes.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="text-gray-400 text-6xl mb-4">🚗</div>
                <p className="text-gray-600 font-medium mb-2">
                  No vehicles available
                </p>
                <p className="text-gray-500 text-sm">Please try again later</p>
              </div>
            </div>
          ) : (
            <>
              {renderMobileView()}
              {renderDesktopView()}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleType;
