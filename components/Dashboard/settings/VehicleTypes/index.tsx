import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import { IPagination } from "@/src/types/web/common.types";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";
import { useState } from "react";
import { IVehicleType } from "../../../../lib/api/vehicle-type/vehicle.model";

interface VehicleTypesProps {
  vehicleTypes: IVehicleType[];
  isLoading: boolean;
  error: string | null;
  pagination: IPagination;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onUpdate?: (id: number, data: Partial<IVehicleType>) => Promise<IVehicleType>;
  onDelete?: (id: number) => Promise<void>;
}

export default function VehicleTypesComponent({
  vehicleTypes,
  isLoading,
  error,
  pagination,
  onRefresh,
  onPageChange,
  onLimitChange,
  onUpdate,
  onDelete,
}: VehicleTypesProps) {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [isUpdating, setIsUpdating] = useState<number | null>(null);

  const handleStatusChange = async (id: number, isActive: boolean) => {
    try {
      setIsUpdating(id);
      await onUpdate?.(id, { is_active: isActive });
      toast({
        title: "Success",
        description: "Vehicle type status updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to update status",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(null);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setIsDeleting(id);
      await onDelete?.(id);
      toast({
        title: "Success",
        description: "Vehicle type deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to delete vehicle type",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(null);
    }
  };

  if (error) {
    return (
      <div className="p-4 text-red-500">
        Error: {error}
        <Button onClick={onRefresh} variant="outline" className="ml-2">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Base Fare</TableHead>
              <TableHead>Per KM Rate</TableHead>
              <TableHead>Per Minute Rate</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : vehicleTypes.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center">
                  No vehicle types found
                </TableCell>
              </TableRow>
            ) : (
              vehicleTypes.map((type) => (
                <TableRow key={type.id}>
                  <TableCell className="font-medium">{type.name}</TableCell>
                  <TableCell>{type.description}</TableCell>
                  <TableCell>${type.base_fare}</TableCell>
                  <TableCell>${type.per_km_rate}</TableCell>
                  <TableCell>${type.per_minute_rate}</TableCell>
                  <TableCell>
                    <Switch
                      checked={type.is_active ?? false}
                      disabled={isUpdating === type.id}
                      onCheckedChange={(checked) =>
                        handleStatusChange(type.id!, checked)
                      }
                    />
                  </TableCell>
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
                          onClick={() => {
                            // Handle edit
                          }}
                        >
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
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page <= 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page >= pagination.totalPages}
          >
            Next
          </Button>
        </div>
        <div className="text-sm text-muted-foreground">
          Page {pagination.page} of {pagination.totalPages}
        </div>
      </div>
    </div>
  );
}
