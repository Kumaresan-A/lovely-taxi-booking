"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import VehicleTypesComponent from "../../../components/Dashboard/settings/VehicleTypes";
import { useVehicleTypes } from "../../../components/Operations/Dashboard/vehicleTypesOperation";

const VehicleTypesPage = () => {
  const {
    vehicleTypes,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setIsActiveFilter,
    refreshVehicleTypes,
    updateVehicleType,
    deleteVehicleType,
  } = useVehicleTypes();

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search by name or description"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2 flex flex-col gap-2">
          <Label htmlFor="status">Active Only</Label>
          <div className="flex items-center h-full content-end">
            <Switch
              id="active-filter"
              checked={filters.isActive ?? false}
              onCheckedChange={(checked) => setIsActiveFilter(checked)}
            />
          </div>
        </div>
      </div>

      {/* Vehicle Types Table */}
      <VehicleTypesComponent
        vehicleTypes={vehicleTypes}
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        onRefresh={refreshVehicleTypes}
        onPageChange={setPage}
        onLimitChange={setLimit}
        onUpdate={updateVehicleType}
        onDelete={deleteVehicleType}
      />
    </div>
  );
};

export default VehicleTypesPage;
