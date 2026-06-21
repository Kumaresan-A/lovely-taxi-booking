"use client";

import { Loader2, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import { getUsers, updateUser } from "@/lib/web/services/userService";
import type { IUserListResponse, IUserTypes } from "@/src/types/web/user.types";

import type { IPagination } from "../../../src/types/web/common.types";
import DriverActions from "./DriverActions";
import DriverStatusBadge from "./DriverStatusBadge";
import { TripStatusUpdateDialog } from "./TripStatusUpdateDialog";

const DriversComponent = () => {
  const [drivers, setDrivers] = useState<IUserTypes[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<{ title: string; message: string } | null>(
    null,
  );
  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [tripStatusDialogOpen, setTripStatusDialogOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<IUserTypes | null>(null);
  const [isUpdatingTripStatus, setIsUpdatingTripStatus] = useState(false);
  const [tripStatusError, setTripStatusError] = useState<string | null>(null);

  const fetchDrivers = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await getUsers({
        role: "driver",
        page: pagination.page,
        limit: pagination.limit,
      });

      if (response.data?.success) {
        const data = response.data as IUserListResponse;
        setDrivers(data.data || []);
        setPagination((prev: IPagination) => ({
          ...prev,
          total: data.pagination?.total || 0,
          totalPages: data.pagination?.totalPages || 1,
        }));
      }
    } catch (err: any) {
      setError({
        title: "Error loading drivers",
        message: err.message || "Failed to load drivers. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [pagination.limit, pagination.page]);

  const handlePageChange = (page: number) => {
    setPagination((prev: IPagination) => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setPagination((prev: IPagination) => ({ ...prev, limit, page: 1 }));
  };

  const handleRefresh = () => {
    fetchDrivers();
  };

  const handleEdit = (driver: IUserTypes) => {
    // TODO: Implement edit functionality
    console.log("Edit driver:", driver);
  };

  const handleUpdateTripStatus = (driver: IUserTypes) => {
    setSelectedDriver(driver);
    setTripStatusDialogOpen(true);
    setTripStatusError(null);
  };

  const handleSaveTripStatus = async (
    driverId: string,
    tripStatus: "available" | "on_trip" | "off_duty",
  ) => {
    setIsUpdatingTripStatus(true);
    setTripStatusError(null);

    try {
      const driver = drivers.find((d) => d.id === driverId);
      if (!driver) {
        throw new Error("Driver not found");
      }

      const response = await updateUser({
        id: driverId,
        name: driver.name,
        email: driver.email,
        phone: driver.phone,
        role: driver.role,
        status: driver.status,
        trip_status: tripStatus,
      });

      if (response.data?.success) {
        // Update local state to reflect the change
        setDrivers((prevDrivers) =>
          prevDrivers.map((driver) =>
            driver.id === driverId
              ? { ...driver, trip_status: tripStatus }
              : driver,
          ),
        );

        setTripStatusDialogOpen(false);
        setSelectedDriver(null);
      } else {
        throw new Error(
          response.data?.message || "Failed to update trip status",
        );
      }
    } catch (error: any) {
      setTripStatusError(error.message || "Failed to update trip status");
    } finally {
      setIsUpdatingTripStatus(false);
    }
  };

  const handleDelete = () => {
    fetchDrivers();
  };

  useEffect(() => {
    fetchDrivers();
  }, [fetchDrivers]);

  if (isLoading && drivers.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{error.message}</p>
        <Button onClick={handleRefresh} variant="outline">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Drivers</h1>
        <div className="flex gap-2">
          <Button
            onClick={handleRefresh}
            variant="outline"
            disabled={isLoading}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      <Table
        data={drivers}
        columns={[
          {
            key: "name",
            header: "Name",
            className: "font-medium",
          },
          {
            key: "email",
            header: "Email",
          },
          {
            key: "phone",
            header: "Phone",
            render: (driver: IUserTypes) => driver.phone || "N/A",
          },
          {
            key: "trip_status",
            header: "Trip Status",
            render: (driver: IUserTypes) => (
              <DriverStatusBadge driver={driver} showAccountStatus={true} />
            ),
          },
          {
            key: "actions",
            header: "Actions",
            render: (driver: IUserTypes) => (
              <DriverActions
                driver={driver}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onUpdateTripStatus={handleUpdateTripStatus}
                isDeleting={false}
              />
            ),
          },
        ]}
        pagination={{
          ...pagination,
          onPageChange: handlePageChange,
          onLimitChange: handleLimitChange,
        }}
        emptyMessage="No drivers found"
      />

      <TripStatusUpdateDialog
        driver={selectedDriver}
        open={tripStatusDialogOpen}
        onOpenChange={setTripStatusDialogOpen}
        onSave={handleSaveTripStatus}
        isSaving={isUpdatingTripStatus}
        errorMessage={tripStatusError}
      />
    </div>
  );
};

export default DriversComponent;
