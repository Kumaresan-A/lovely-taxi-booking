import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type * as z from "zod";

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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  ICreateUserPayload,
  IUpdateUserPayload,
  IUserRole,
  IUserStatus,
  IUserTypes,
} from "@/src/types/web/user.types";

import {
  USER_ROLES,
  USER_STATUS,
} from "../../../lib/web/constants/rolesAndPermissions";
import {
  createUserSchema,
  updateUserSchema,
} from "../../../lib/web/Validations/dashboard/user.validations";

type IUserRoleType = (typeof USER_ROLES)[keyof typeof USER_ROLES];
type IUserStatusType = (typeof USER_STATUS)[keyof typeof USER_STATUS];

type ICreateUserFormValues = z.infer<typeof createUserSchema>;
type IUpdateUserFormValues = z.infer<typeof updateUserSchema>;
type IFormValues = ICreateUserFormValues | IUpdateUserFormValues;

interface IAddEditUserDialogProps {
  user: IUserTypes | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (
    userData: ICreateUserPayload | (IUpdateUserPayload & { id: string })
  ) => Promise<void>;
  isSaving: boolean;
  errorMessage: string | null;
}

export const AddEditUserDialog: React.FC<IAddEditUserDialogProps> = ({
  user,
  open,
  onOpenChange,
  onSave,
  isSaving,
  errorMessage,
}) => {
  const isEditMode = !!user;

  const form = useForm<IFormValues>({
    resolver: zodResolver(isEditMode ? updateUserSchema : createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: USER_ROLES.CUSTOMER as IUserRoleType,
      status: USER_STATUS.ACTIVE as IUserStatusType,
      // Initialize password as empty string for both modes, but make it optional in the schema
      password: "",
    },
    mode: "onChange",
  });

  // Set form values when user data is provided (edit mode)
  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        role: user.role as IUserRoleType,
        status: user.status as IUserStatusType,
        // Set empty string for password in edit mode
        password: "",
      } as IFormValues);
    }
  }, [user, form]);

  const onSubmit = async (formData: IFormValues) => {
    try {
      if (isEditMode && user) {
        // For edit mode
        const updateData: IUpdateUserPayload = {
          id: user.id,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role as IUserRole,
          status: formData.status as IUserStatus,
        };

        // Only include password if it was provided and not empty
        if (formData.password && formData.password.trim() !== "") {
          updateData.password = formData.password;
        }

        await onSave(updateData);
      } else if (!isEditMode) {
        // For create mode - we know password is required here
        const createData = formData as ICreateUserFormValues;
        await onSave({
          name: createData.name,
          email: createData.email,
          phone: createData.phone,
          role: createData.role as IUserRole,
          status: createData.status as IUserStatus,
          password: createData.password,
        });
      }

      form.reset();
    } catch (error) {
      console.error("Error saving user:", error);
      toast.error(`Failed to ${isEditMode ? "update" : "create"} user`);
    }
  };

  useEffect(() => {
    if (open) {
      if (user) {
        form.reset({
          name: user.name,
          email: user.email,
          phone: user.phone || "",
          role: user.role as IUserRoleType,
          status: user.status as IUserStatusType,
          password: "",
        });
      } else {
        form.reset({
          name: "",
          email: "",
          phone: "",
          role: USER_ROLES.CUSTOMER,
          status: USER_STATUS.ACTIVE,
          password: "",
        });
      }
    }
  }, [open, user, form]);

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
        <Button type="submit" form="userForm" disabled={isSaving}>
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditMode ? "Updating..." : "Creating..."}
            </>
          ) : isEditMode ? (
            "Update User"
          ) : (
            "Create User"
          )}
        </Button>
      </div>
    </>
  );

  return (
    <SharedModal
      title={isEditMode ? "Edit User" : "Add New User"}
      open={open}
      onOpenChange={handleOpenChange}
      preventClose={isSaving}
      footer={modalFooter}
    >
      <Form {...form}>
        <form
          id="userForm"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder="Phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select
                  onValueChange={(value: IUserRole) => field.onChange(value)}
                  value={field.value as IUserRole}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={USER_ROLES.ADMIN}>Admin</SelectItem>
                    <SelectItem value={USER_ROLES.CUSTOMER}>
                      Customer
                    </SelectItem>
                    <SelectItem value={USER_ROLES.DRIVER}>Driver</SelectItem>
                    <SelectItem value={USER_ROLES.OWNER}>Owner</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select
                  onValueChange={(value: IUserStatus) => field.onChange(value)}
                  value={field.value as IUserStatus}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={USER_STATUS.ACTIVE}>Active</SelectItem>
                    <SelectItem value={USER_STATUS.IN_ACTIVE}>
                      In Active
                    </SelectItem>
                    <SelectItem value={USER_STATUS.SUSPENDED}>
                      Suspended
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {isEditMode
                    ? "New Password (Leave blank to keep current)"
                    : "Password"}
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="password"
                    {...field}
                    value={field.value || ""}
                    onChange={(e) => {
                      // Convert empty string to undefined to match the optional field
                      const value = e.target.value || undefined;
                      field.onChange(value);
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>
    </SharedModal>
  );
};
