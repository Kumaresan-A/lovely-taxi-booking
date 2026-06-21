import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { SharedModal } from "@/components/Shared/Modal/SharedModal";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ITripStatus, IUserTypes } from "@/src/types/web/user.types";

const tripStatusUpdateSchema = z.object({
  trip_status: z.enum(["available", "on_trip", "off_duty"]),
});

type ITripStatusUpdateFormValues = z.infer<typeof tripStatusUpdateSchema>;

interface ITripStatusUpdateDialogProps {
  driver: IUserTypes | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (driverId: string, tripStatus: ITripStatus) => Promise<void>;
  isSaving: boolean;
  errorMessage: string | null;
}

const tripStatusOptions: {
  value: ITripStatus;
  label: string;
  color: string;
}[] = [
  {
    value: "available",
    label: "Available",
    color: "bg-green-100 text-green-800",
  },
  { value: "on_trip", label: "On Trip", color: "bg-blue-100 text-blue-800" },
  { value: "off_duty", label: "Off Duty", color: "bg-gray-100 text-gray-800" },
];

export const TripStatusUpdateDialog: React.FC<ITripStatusUpdateDialogProps> = ({
  driver,
  open,
  onOpenChange,
  onSave,
  isSaving,
  errorMessage,
}) => {
  const form = useForm<ITripStatusUpdateFormValues>({
    resolver: zodResolver(tripStatusUpdateSchema),
    defaultValues: {
      trip_status: "available",
    },
    mode: "onChange",
  });

  // Set form values when driver data is provided
  useEffect(() => {
    if (driver) {
      form.reset({
        trip_status: driver.trip_status,
      });
    }
  }, [driver, form]);

  const onSubmit = async (formData: ITripStatusUpdateFormValues) => {
    try {
      if (driver) {
        await onSave(driver.id, formData.trip_status);
        toast.success(
          `Trip status updated to ${tripStatusOptions.find((opt) => opt.value === formData.trip_status)?.label}`,
        );
      }
    } catch (error) {
      console.error("Error updating trip status:", error);
      toast.error("Failed to update trip status");
    }
  };

  const handleOpenChange = (isOpen: boolean) => {
    // Only allow closing when not in the middle of saving
    if (!isSaving) {
      onOpenChange(isOpen);
    }
  };

  const modalFooter = (
    <>
      {errorMessage && (
        <div className="text-red-500 text-sm mb-4">{errorMessage}</div>
      )}
      <div className="flex justify-end space-x-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
          disabled={isSaving}
        >
          Cancel
        </Button>
        <Button type="submit" form="tripStatusForm" disabled={isSaving}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Updating...
            </>
          ) : (
            "Update Trip Status"
          )}
        </Button>
      </div>
    </>
  );

  return (
    <SharedModal
      title="Update Driver Trip Status"
      open={open}
      onOpenChange={handleOpenChange}
      preventClose={isSaving}
      footer={modalFooter}
    >
      {driver && (
        <div className="space-y-4">
          {/* Driver Information */}
          <div className="bg-gray-50 p-3 rounded-lg">
            <h3 className="font-medium text-sm text-gray-700 mb-2">
              Driver Information
            </h3>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Name:</span> {driver.name}
              </p>
              <p>
                <span className="font-medium">Email:</span> {driver.email}
              </p>
              <p>
                <span className="font-medium">Phone:</span>{" "}
                {driver.phone || "N/A"}
              </p>
              <p>
                <span className="font-medium">Current Status:</span>
                <span
                  className={`ml-2 px-2 py-1 rounded-full text-xs ${tripStatusOptions.find((opt) => opt.value === driver.trip_status)?.color}`}
                >
                  {
                    tripStatusOptions.find(
                      (opt) => opt.value === driver.trip_status,
                    )?.label
                  }
                </span>
              </p>
            </div>
          </div>

          <Form {...form}>
            <form
              id="tripStatusForm"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="trip_status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Trip Status</FormLabel>
                    <Select
                      onValueChange={(value: ITripStatus) =>
                        field.onChange(value)
                      }
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select trip status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tripStatusOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3 h-3 rounded-full ${option.color}`}
                              />
                              <span>{option.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
      )}
    </SharedModal>
  );
};
