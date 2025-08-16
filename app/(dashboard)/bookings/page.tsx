"use client";

import BookingsComponent from "@/components/Dashboard/Bookings";
import useBookingList from "@/components/Operations/Dashboard/bookingListOperation";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IUseBookingListReturn } from "@/src/types/web/bookingOperation.types";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { DateRange as IDateRangeType } from "react-day-picker";

const BookingsPage = () => {
  const {
    bookings,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setStatusFilter,
    setDateRange,
    setVehicleTypeFilter,
    refreshBookings,
  } = useBookingList() as IUseBookingListReturn;

  const [dateRange, setDateRangeState] = useState<IDateRangeType>({
    from: undefined,
    to: undefined,
  });

  // Update API filters when date range changes
  const handleDateRangeChange = (range: IDateRangeType | undefined) => {
    if (!range) return;
    setDateRangeState(range);
    setDateRange(
      range.from ? format(range.from, "yyyy-MM-dd") : "",
      range.to ? format(range.to, "yyyy-MM-dd") : ""
    );
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search by name or phone"
            value={filters?.search || ""}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={filters?.status || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Date Range</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={`w-full justify-start text-left font-normal ${
                  !dateRange.from && "text-muted-foreground"
                }`}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, y")} -{" "}
                      {format(dateRange.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={dateRange}
                onSelect={handleDateRangeChange}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="vehicleType">Vehicle Type</Label>
          <Select
            value={filters?.vehicleType || "all"}
            onValueChange={(value) =>
              setVehicleTypeFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by vehicle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="sedan">Sedan</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
              <SelectItem value="hatchback">Hatchback</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Bookings Table/List */}
      <BookingsComponent
        bookings={bookings}
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        onRefresh={refreshBookings}
        onPageChange={setPage}
        onLimitChange={setLimit}
      />
    </div>
  );
};

export default BookingsPage;
