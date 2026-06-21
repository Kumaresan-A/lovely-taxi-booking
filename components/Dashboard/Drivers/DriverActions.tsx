import { MoreHorizontal, Pencil, RefreshCw, Trash } from "lucide-react";
import React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell } from "@/components/ui/table";
import { deleteUser } from "@/lib/web/services/userService";
import type { IUserTypes } from "@/src/types/web/user.types";
import { canDeleteDriver } from "../../../lib/web/constants/booking.constants";

interface DriverActionsProps {
  driver: IUserTypes;
  onEdit: (driver: IUserTypes) => void;
  onDelete: () => void;
  onUpdateTripStatus: (driver: IUserTypes) => void;
  isDeleting: boolean;
}

const DriverActions: React.FC<DriverActionsProps> = ({
  driver,
  onEdit,
  onDelete,
  onUpdateTripStatus,
  isDeleting,
}) => {
  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();

    // Check if driver can be deleted
    if (!canDeleteDriver(driver)) {
      if (driver.trip_status === "on_trip") {
        toast.error("Cannot delete driver: Driver is currently on a trip");
        return;
      }
      if (driver.status !== "active") {
        toast.error("Cannot delete driver: Account is not active");
        return;
      }
      toast.error("Cannot delete driver: Driver is not available");
      return;
    }

    try {
      await deleteUser(driver.id);
      toast.success("Driver deleted successfully");
      onDelete();
    } catch (error: any) {
      console.error("Error deleting driver:", error);
      toast.error(error.message || "Failed to delete driver");
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(driver);
  };

  const handleUpdateTripStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdateTripStatus(driver);
  };

  const canDelete = canDeleteDriver(driver);

  return (
    <TableCell className="text-right">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={handleEdit}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleUpdateTripStatus}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Update Trip Status
          </DropdownMenuItem>
          <DropdownMenuItem
            className={`text-red-600 ${!canDelete ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleDelete}
            disabled={isDeleting || !canDelete}
          >
            {isDeleting ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Trash className="mr-2 h-4 w-4" />
            )}
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </TableCell>
  );
};

export default DriverActions;
