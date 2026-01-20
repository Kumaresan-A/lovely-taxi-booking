import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Rupee } from "@/components/Shared/CurrencySymbol";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

import type {
  IVehicleTypeFormValues} from "../../../../lib/web/Validations/dashboard/vehicle-type.validations";
import {
  apiToFormData,
  vehicleTypeInitialState,
  webVehicleTypeSchema,
} from "../../../../lib/web/Validations/dashboard/vehicle-type.validations";

export interface IAddEditVehicleTypeDialogProps {
  vehicleType?: IVehicleType | null;
  open: boolean;
  onSave: (vehicleTypeData: IVehicleTypeFormValues) => Promise<void>;
  isSaving: boolean;
  onClose: () => void;
}

export const AddEditVehicleTypeDialog: React.FC<
  IAddEditVehicleTypeDialogProps
> = ({ vehicleType, open, onSave, isSaving, onClose }) => {
  const isEditMode = !!vehicleType;

  const form = useForm({
    defaultValues: vehicleTypeInitialState,
    resolver: zodResolver(webVehicleTypeSchema),
    mode: "onChange",
  });

  const onSubmit = async (formData: IVehicleTypeFormValues) => {
    try {
      if (isEditMode && vehicleType?.id) {
        await onSave({
          ...formData,
          id: vehicleType.id,
        });
      } else {
        await onSave(formData);
      }
      form.reset();
    } catch (error) {
      console.error("Error saving vehicle type:", error);
    }
  };

  useEffect(() => {
    if (vehicleType) {
      form.reset(apiToFormData(vehicleType));
    } else {
      form.reset(vehicleTypeInitialState);
    }
  }, [vehicleType, form]);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? "Edit Vehicle Type" : "Add New Vehicle Type"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Vehicle Type Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Description"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="base_fare"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Base Fare (<Rupee />)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="10"
                        placeholder="0"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value
                            ? parseFloat(e.target.value)
                            : 0;
                          field.onChange(value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="per_km_rate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Per KM Rate (<Rupee />)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="1"
                        placeholder="0"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value
                            ? parseFloat(e.target.value)
                            : 0;
                          field.onChange(value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="per_hour_rate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Per Hour Rate (<Rupee />)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="5"
                        placeholder="0"
                        {...field}
                        onChange={(e) => {
                          const value = e.target.value
                            ? parseFloat(e.target.value)
                            : 0;
                          field.onChange(value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="is_active"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel>Active Status</FormLabel>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-2 mt-6 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isEditMode ? "Updating..." : "Creating..."}
                  </>
                ) : isEditMode ? (
                  "Update Vehicle Type"
                ) : (
                  "Create Vehicle Type"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
