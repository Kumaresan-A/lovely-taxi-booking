import { MoreHorizontal, Pencil, Plus, RefreshCw, Trash } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Rupee } from "@/components/Shared/CurrencySymbol";
import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TableCell } from "@/components/ui/table";
import { createVehicleType } from "@/lib/web/services/vehicleTypeService";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import type {
  IVehicleTypeFormValues} from "../../../../lib/web/Validations/dashboard/vehicle-type.validations";
import {
  formToApiData
} from "../../../../lib/web/Validations/dashboard/vehicle-type.validations";
import { useVehicleTypes } from "../../../Operations/Dashboard/vehicleTypesOperation";

import { AddEditVehicleTypeDialog } from "./AddEditVehicleTypeDialog";
import { ConfirmationDialog } from "./ConfirmationDialog";

export default function VehicleTypesComponent() {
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

  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [isUpdating, setIsUpdating] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedVehicleType, setSelectedVehicleType] =
    useState<IVehicleType | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    action: () => Promise<void>;
  }>({
    isOpen: false,
    title: "",
    description: "",
    action: async () => {},
  });

  const handleStatusChange = (id: number, isActive: boolean) => {
    setConfirmDialog({
      isOpen: true,
      title: "Update Status",
      description: `Are you sure you want to ${isActive ? "activate" : "deactivate"} this vehicle type?`,
      action: async () => {
        try {
          setIsUpdating(id);
          await updateVehicleType?.(id, { is_active: isActive });
          toast.success("Vehicle type status updated successfully");
        } catch (error) {
          toast.error(
            error instanceof Error ? error.message : "Failed to update status"
          );
        } finally {
          setIsUpdating(null);
        }
      },
    });
  };

  const handleDelete = (id: number) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Vehicle Type",
      description:
        "Are you sure you want to delete this vehicle type? This action cannot be undone.",
      action: async () => {
        try {
          setIsDeleting(id);
          await deleteVehicleType?.(id);
          toast.success("Vehicle type deleted successfully");
        } catch (error) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Failed to delete vehicle type"
          );
        } finally {
          setIsDeleting(null);
        }
      },
    });
  };

  const handleAddClick = () => {
    setSelectedVehicleType(null);
    setIsDialogOpen(true);
  };

  const handleEditClick = (vehicleType: IVehicleType) => {
    setSelectedVehicleType(vehicleType);
    setIsDialogOpen(true);
  };

  const handleSaveVehicleType = async (
    vehicleTypeData: IVehicleTypeFormValues
  ) => {
    if (!vehicleTypeData) return;

    setIsSaving(true);
    try {
      const apiData = formToApiData(vehicleTypeData);
      if ("id" in vehicleTypeData) {
        await updateVehicleType?.(vehicleTypeData.id!, apiData);
        toast.success("Vehicle type updated successfully");
      } else {
        await createVehicleType?.({
          ...apiData,
          created_at: null,
          updated_at: null,
        });
        toast.success("Vehicle type created successfully");
      }
      refreshVehicleTypes();
      setIsDialogOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save vehicle type"
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (error) {
    return (
      <div className="p-4 text-red-500">
        Error: {error}
        <Button
          onClick={refreshVehicleTypes}
          variant="outline"
          className="ml-2"
        >
          Retry
        </Button>
      </div>
    );
  }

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

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Vehicle Types</h2>
        <div className="flex gap-2">
          <Button
            onClick={handleAddClick}
            variant="outline"
            disabled={isLoading}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Vehicle Type
          </Button>
          <Button
            onClick={refreshVehicleTypes}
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
        data={vehicleTypes || []}
        columns={[
          {
            key: "name",
            header: "Name",
            className: "font-medium",
          },
          { key: "description", header: "Description" },
          {
            key: "base_fare",
            header: "Base Fare",
            render: (type: IVehicleType) => (
              <>
                <Rupee />
                {type.base_fare}
              </>
            ),
          },
          {
            key: "per_km_rate",
            header: "Per KM Rate",
            render: (type: IVehicleType) => (
              <>
                <Rupee />
                {type.per_km_rate}
              </>
            ),
          },
          {
            key: "per_hour_rate",
            header: "Per Hour Rate",
            render: (type: IVehicleType) => (
              <>
                <Rupee />
                {type.per_hour_rate}
              </>
            ),
          },
          {
            key: "is_active",
            header: "Status",
            render: (type: IVehicleType) => (
              <Switch
                checked={type.is_active ?? false}
                disabled={isUpdating === type.id}
                onCheckedChange={(checked) =>
                  handleStatusChange(type.id!, checked)
                }
              />
            ),
          },
          {
            key: "actions",
            header: "Actions",
            render: (type: IVehicleType) => (
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEditClick(type)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => handleDelete(type.id!)}
                      disabled={isDeleting === type.id}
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
          onPageChange: setPage,
          onLimitChange: setLimit,
        }}
        emptyMessage="No vehicle types found"
      />

      <ConfirmationDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        description={confirmDialog.description}
        onOpenChange={(isOpen) =>
          setConfirmDialog((prev) => ({ ...prev, isOpen }))
        }
        onConfirm={confirmDialog.action}
      />

      <AddEditVehicleTypeDialog
        open={isDialogOpen}
        onSave={handleSaveVehicleType}
        onClose={() => setIsDialogOpen(false)}
        isSaving={isSaving}
        vehicleType={selectedVehicleType}
      />
    </div>
  );
}
