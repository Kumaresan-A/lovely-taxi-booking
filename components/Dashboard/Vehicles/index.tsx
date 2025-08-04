import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import {
  createVehicle,
  updateVehicle,
} from "@/src/lib/web/services/vehicleService";
import { Edit, Plus, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { IPaginationResponse } from "../../../src/types/web/user.types";
import { IVehicle } from "../../../src/types/web/vehiclePage.types";
import ErrorModal from "../../Shared/ErrorModal";
import { AddEditVehicleDialog } from "./AddEditVehicleDialog";

interface VehiclesComponentProps {
  vehicles: IVehicle[];
  isLoading: boolean;
  error: string | null;
  pagination: IPaginationResponse;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const VehiclesComponent: React.FC<VehiclesComponentProps> = ({
  vehicles,
  isLoading,
  error: initialError,
  pagination,
  onRefresh,
  onPageChange,
  onLimitChange,
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<IVehicle | null>(null);
  const [apiError, setApiError] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const handleEditClick = (vehicle: IVehicle) => {
    setSelectedVehicle(vehicle);
    setIsDialogOpen(true);
  };

  const handleAddClick = () => {
    setSelectedVehicle(null);
    setIsDialogOpen(true);
  };

  const handleSaveVehicle = async (vehicleData: IVehicle) => {
    if (!vehicleData) return;

    setIsSaving(true);
    try {
      if ("id" in vehicleData) {
        await updateVehicle(vehicleData.id, vehicleData);
        toast.success("Vehicle updated successfully");
      } else {
        await createVehicle(vehicleData);
        toast.success("Vehicle created successfully");
      }

      onRefresh();
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error saving vehicle:", error);
      setApiError({
        title: "Error",
        message: `Failed to ${"id" in vehicleData ? "update" : "create"} vehicle`,
      });
    } finally {
      setIsSaving(false);
    }
  };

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

  if (initialError) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{initialError}</p>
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
            Add Vehicle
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
            key: "id",
            header: "ID",
            className: "font-medium",
          },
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
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(v);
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

      {/* Error Modal */}
      <ErrorModal
        isOpen={!!apiError}
        onClose={() => setApiError(null)}
        title={apiError?.title || "Error"}
        errorMessage={apiError?.message || "An unknown error occurred"}
      />

      <AddEditVehicleDialog
        open={isDialogOpen}
        onSave={handleSaveVehicle}
        onClose={() => setIsDialogOpen(false)}
        isSaving={isSaving}
        vehicle={selectedVehicle}
      />
    </div>
  );
};

export default VehiclesComponent;
