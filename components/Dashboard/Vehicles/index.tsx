import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import { Edit, Plus, RefreshCw } from "lucide-react";
import { IPaginationResponse } from "../../../src/types/web/user.types";
import { IVehicle } from "../../../src/types/web/vehiclePage.types";

interface VehiclesComponentProps {
  vehicles: IVehicle[];
  isLoading: boolean;
  error: string | null;
  pagination: IPaginationResponse;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  handleAddClick: () => void;
}

const VehiclesComponent: React.FC<VehiclesComponentProps> = ({
  vehicles,
  isLoading,
  error,
  pagination,
  onRefresh,
  onPageChange,
  onLimitChange,
  handleAddClick,
}) => {
  // Badge color helpers for status/active fields
  const statusColors: Record<string, string> = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    suspended: "bg-red-100 text-red-800",
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{error}</p>
        <Button onClick={onRefresh} variant="outline">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Vehicles</h2>
        <div className="flex gap-2">
          <Button
            onClick={handleAddClick}
            variant="outline"
            disabled={isLoading}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
          <Button onClick={onRefresh} variant="outline" disabled={isLoading}>
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>
      <Table
        data={vehicles}
        columns={[
          {
            key: "license_plate_number",
            header: "Plate Number",
            className: "font-medium",
          },
          { key: "model", header: "Model" },
          { key: "type", header: "Type" },
          {
            key: "status",
            header: "Status",
            render: (v: IVehicle) => (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  statusColors[v.status?.toLowerCase?.()] ||
                  "bg-gray-100 text-gray-800"
                }`}
              >
                {v.status}
              </span>
            ),
          },
          {
            key: "is_active",
            header: "Active",
            render: (v: IVehicle) => (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  v.is_active
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {v.is_active ? "Yes" : "No"}
              </span>
            ),
          },
          {
            key: "actions",
            header: "Actions",
            render: (v: IVehicle) => (
              <Edit
                className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground"
                onClick={() => {
                  /* handle edit */
                }}
              />
            ),
          },
        ]}
        pagination={{
          ...pagination,
          onPageChange,
          onLimitChange,
        }}
        emptyMessage="No vehicles found"
        onRowClick={(vehicle) => {
          console.log(vehicle);
        }}
      />
    </div>
  );
};

export default VehiclesComponent;
