import { MoreHorizontal, Pencil, Plus, RefreshCw, Trash } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell } from "@/components/ui/table";
import {
  createVehicle,
  deleteVehicle,
  updateVehicle,
} from "@/lib/web/services/vehicleService";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import type { IPaginationResponse } from "../../../src/types/web/user.types";
import type { IVehicle } from "../../../src/types/web/vehiclePage.types";
import ErrorModal from "../../Shared/ErrorModal";

import { AddEditVehicleDialog } from "./AddEditVehicleDialog";

interface IVehiclesComponentProps {
  vehicles: IVehicle[];
  isLoading: boolean;
  error: string | null;
  pagination: IPaginationResponse;
  vehicleTypes: IVehicleType[];
  isLoadingVehicleTypes: boolean;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const VehiclesComponent: React.FC<IVehiclesComponentProps> = ({
  vehicles,
  isLoading,
  error: initialError,
  pagination,
  isLoadingVehicleTypes,
  onRefresh,
  onPageChange,
  onLimitChange,
  vehicleTypes,
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<IVehicle | null>(null);
  const [apiError, setApiError] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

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

  const handleDelete = async (id: number) => {
    setIsDeleting(id);
    try {
      await deleteVehicle(id);
      toast.success("Vehicle deleted successfully");
      onRefresh();
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      setApiError({
        title: "Error",
        message: "Failed to delete vehicle",
      });
    } finally {
      setIsDeleting(null);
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
          {
            key: "vehicle_type",
            header: "Type",
            render: (v: IVehicle) => <span>{v.vehicle_type?.name || "-"}</span>,
          },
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
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(v);
                      }}
                    >
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(v.id!);
                      }}
                      disabled={isDeleting === v.id}
                    >
                      <Trash className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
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

      {isDialogOpen && (
        <AddEditVehicleDialog
          open={isDialogOpen}
          onSave={handleSaveVehicle}
          onClose={() => setIsDialogOpen(false)}
          isSaving={isSaving}
          vehicle={selectedVehicle}
          vehicleTypes={vehicleTypes}
          isLoadingVehicleTypes={isLoadingVehicleTypes}
        />
      )}
    </div>
  );
};

export default VehiclesComponent;
