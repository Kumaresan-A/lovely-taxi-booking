import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteBooking } from "@/lib/web/services/bookingService";
import {
  IBookingListTypes,
  IBookingsComponentProps,
} from "@/src/types/web/bookingPage.types";
import { format } from "date-fns";
import { Eye, Loader2, MoreHorizontal, Pencil, Trash } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  assigned: "bg-blue-100 text-blue-800",
  in_progress: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  rejected: "bg-gray-100 text-gray-800",
};

const BookingsComponent: React.FC<IBookingsComponentProps> = ({
  bookings,
  isLoading,
  error,
  onRefresh,
}) => {
  const [isDeleting, setIsDeleting] = useState<number | null>(null);
  const [selectedBooking, setSelectedBooking] =
    useState<IBookingListTypes | null>(null);

  const handleViewClick = (booking: IBookingListTypes) => {
    setSelectedBooking(booking);
    // TODO: Implement view booking details dialog
  };

  const handleEditClick = (booking: IBookingListTypes) => {
    setSelectedBooking(booking);
    // TODO: Implement edit booking dialog
  };

  const handleDelete = async (id: number) => {
    setIsDeleting(id);
    try {
      await deleteBooking(id.toString());
      toast.success("Booking deleted successfully");
      onRefresh();
    } catch (error: any) {
      console.error("Error deleting booking:", error);
      toast.error(error.message || "Failed to delete booking");
    } finally {
      setIsDeleting(null);
    }
  };
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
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
        <h1 className="text-2xl font-bold">Bookings</h1>
        <Button onClick={onRefresh} variant="outline">
          Refresh
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Scheduled Time</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}
                    >
                      {booking.status.replace("_", " ")}
                    </span>
                  </TableCell>
                  <TableCell>{booking.pickup_address}</TableCell>
                  <TableCell>{booking.dropoff_address}</TableCell>
                  <TableCell>
                    {format(new Date(booking.booking_time), "PPpp")}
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
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewClick(booking);
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditClick(booking);
                          }}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(booking.id!);
                          }}
                          disabled={isDeleting === booking.id}
                        >
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  No bookings found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BookingsComponent;
