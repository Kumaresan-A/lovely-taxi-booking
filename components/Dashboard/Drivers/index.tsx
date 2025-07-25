"use client";

import { ErrorModal } from "@/components/Shared/ErrorModal";
import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import { getUsers } from "@/lib/web/services/userService";
import { IUserTypes, IUserListResponse } from "@/src/types/web/user.types";
import { Loader2, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

type UserStatus = IUserTypes['status'];

interface IPaginationState {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const statusColors: Record<UserStatus, string> = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
  suspended: "bg-red-100 text-red-800",
} as const;

interface DriversComponentProps {
  // Add any props if needed in the future
}

const DriversComponent: React.FC<DriversComponentProps> = () => {
  const [drivers, setDrivers] = useState<IUserTypes[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<{ title: string; message: string } | null>(null);
  const [pagination, setPagination] = useState<IPaginationState>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchDrivers = async () => {
    try {
      setIsLoading(true);
      const response = await getUsers({
        role: 'driver',
        page: pagination.page,
        limit: pagination.limit,
      });
      
      if (response.data?.success) {
        const data = response.data as IUserListResponse;
        setDrivers(data.data || []);
        setPagination((prev: IPaginationState) => ({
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
  };

  const handlePageChange = (page: number) => {
    setPagination((prev: IPaginationState) => ({ ...prev, page }));
  };

  const handleLimitChange = (limit: number) => {
    setPagination((prev: IPaginationState) => ({ ...prev, limit, page: 1 }));
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  useEffect(() => {
    fetchDrivers();
  }, [refreshKey, pagination.page, pagination.limit]);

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
          <Button onClick={handleRefresh} variant="outline" disabled={isLoading}>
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
            key: 'name',
            header: 'Name',
            className: 'font-medium'
          },
          {
            key: 'email',
            header: 'Email'
          },
          {
            key: 'phone',
            header: 'Phone',
            render: (driver: IUserTypes) => driver.phone || 'N/A'
          },
          {
            key: 'status',
            header: 'Status',
            render: (driver: IUserTypes) => (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  statusColors[driver.status] || 'bg-gray-100 text-gray-800'
                }`}
              >
                {driver.status}
              </span>
            )
          }
        ]}
        pagination={{
          ...pagination,
          onPageChange: handlePageChange,
          onLimitChange: handleLimitChange,
        }}
        emptyMessage="No drivers found"
      />
    </div>
  );
};

export default DriversComponent;
