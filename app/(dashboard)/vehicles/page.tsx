"use client";

import VehiclesComponent from "@/components/Dashboard/Vehicles";
import useVehicleList from "@/components/Operations/Dashboard/VehicleListOperation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { RefreshCw } from "lucide-react";

const VehicleListPage = () => {
  const {
    vehicles,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setTypeFilter,
    setStatusFilter,
    setIsActiveFilter,
    refreshVehicles,
  } = useVehicleList();

  const handleAddClick = () => {
    // Implement add vehicle logic here
    console.log("Add vehicle clicked");
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search by plate, model, or type"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select
            value={filters.type || "all"}
            onValueChange={(value) =>
              setTypeFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="sedan">Sedan</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="hatchback">Hatchback</SelectItem>
              {/* Add more types as needed */}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={filters.status || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              {/* Add more statuses as needed */}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 justify-end">
          <div className="flex items-center gap-2">
            <Switch
              checked={filters.isActive ?? false}
              onCheckedChange={(checked) =>
                setIsActiveFilter(checked ? true : null)
              }
              id="active-switch"
            />
            <Label htmlFor="active-switch">Active Only</Label>
            <Button variant="outline" size="icon" onClick={refreshVehicles}>
              <RefreshCw className={isLoading ? "animate-spin" : ""} />
            </Button>
          </div>
        </div>
      </div>
      {/* Vehicle Table/List */}
      <VehiclesComponent
        vehicles={vehicles}
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        onRefresh={refreshVehicles}
        onPageChange={setPage}
        onLimitChange={setLimit}
        handleAddClick={handleAddClick}
      />
    </div>
  );
};

export default VehicleListPage;
