import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ICreateUserPayload, IUpdateUserPayload, IUserTypes, UserRole, UserStatus } from '@/src/types/web/user.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';
import { USER_ROLES, USER_STATUS } from "../../../lib/web/constants/rolesAndPermissions";

type IUserRoleType = (typeof USER_ROLES)[keyof typeof USER_ROLES];
type IUserStatusType = (typeof USER_STATUS)[keyof typeof USER_STATUS];

// Create schema with password required
const createUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  role: z.enum([USER_ROLES.ADMIN, USER_ROLES.DRIVER, USER_ROLES.CUSTOMER] as const),
  status: z.enum([USER_STATUS.ACTIVE, USER_STATUS.IN_ACTIVE, USER_STATUS.SUSPENDED] as const),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

// Update schema with password optional
const updateUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  role: z.enum([USER_ROLES.ADMIN, USER_ROLES.DRIVER, USER_ROLES.CUSTOMER] as const),
  status: z.enum([USER_STATUS.ACTIVE, USER_STATUS.IN_ACTIVE, USER_STATUS.SUSPENDED] as const),
  password: z.string().min(6, 'Password must be at least 6 characters').optional()
});

type CreateUserFormValues = z.infer<typeof createUserSchema>;
type UpdateUserFormValues = z.infer<typeof updateUserSchema>;
type FormValues = CreateUserFormValues | UpdateUserFormValues;

interface AddEditUserDialogProps {
  user: IUserTypes | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (userData: ICreateUserPayload | (IUpdateUserPayload & { id: string })) => Promise<void>;
  isSaving: boolean;
}

export const AddEditUserDialog: React.FC<AddEditUserDialogProps> = ({
  user,
  open,
  onOpenChange,
  onSave,
  isSaving,
}) => {
  const isEditMode = !!user;

  const form = useForm<FormValues>({
    resolver: zodResolver(isEditMode ? updateUserSchema : createUserSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: USER_ROLES.CUSTOMER as IUserRoleType,
      status: USER_STATUS.ACTIVE as IUserStatusType,
      // Initialize password as undefined for edit mode, empty string for create
      ...(isEditMode ? { password: undefined } : { password: '' })
    },
  });

  console.log('errors', form.formState.errors);

  // Set form values when user data is provided (edit mode)
  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role as IUserRoleType,
        status: user.status as IUserStatusType,
        // Explicitly set password as undefined to avoid validation errors
        password: undefined
      } as FormValues);
    }
  }, [user, form]);

  const onSubmit = async (formData: FormValues) => {
    try {
      if (isEditMode && user) {
        // For edit mode
        const updateData: IUpdateUserPayload = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role as UserRole,
          status: formData.status as UserStatus,
        };

        // Only include password if it was provided
        if ('password' in formData && formData.password) {
          updateData.password = formData.password;
        }

        await onSave({
          ...updateData,
          id: user.id
        });
      } else if (!isEditMode) {
        // For create mode - we know password is required here
        const createData = formData as CreateUserFormValues;
        await onSave({
          name: createData.name,
          email: createData.email,
          phone: createData.phone,
          role: createData.role as UserRole,
          status: createData.status as UserStatus,
          password: createData.password
        });
      }

      onOpenChange(false);
      form.reset();
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error(`Failed to ${isEditMode ? 'update' : 'create'} user`);
    }
  };

  useEffect(() => {
    if (open) {
      if (user) {
        form.reset({
          name: user.name,
          email: user.email,
          phone: user.phone || '',
          role: user.role as IUserRoleType,
          status: user.status as IUserStatusType,
          password: '',
        });
      } else {
        form.reset({
          name: '',
          email: '',
          phone: '',
          role: USER_ROLES.CUSTOMER,
          status: USER_STATUS.ACTIVE,
          password: '',
        });
      }
    }
  }, [open, user, form]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit User' : 'Add New User'}</DialogTitle>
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
                    onValueChange={(value: UserRole) => field.onChange(value)}
                    value={field.value as UserRole}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={USER_ROLES.ADMIN}>Admin</SelectItem>
                      <SelectItem value={USER_ROLES.CUSTOMER}>Customer</SelectItem>
                      <SelectItem value={USER_ROLES.DRIVER}>Driver</SelectItem>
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
                    onValueChange={(value: UserStatus) => field.onChange(value)}
                    value={field.value as UserStatus}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={USER_STATUS.ACTIVE}>Active</SelectItem>
                      <SelectItem value={USER_STATUS.IN_ACTIVE}>In Active</SelectItem>
                      <SelectItem value={USER_STATUS.SUSPENDED}>Suspended</SelectItem>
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
                    {isEditMode ? 'New Password (Leave blank to keep current)' : 'Password'}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••"
                      {...field}
                      value={field.value || ''}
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

            <div className="flex justify-end space-x-2 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isEditMode ? 'Updating...' : 'Creating...'}
                  </>
                ) : isEditMode ? (
                  'Update User'
                ) : (
                  'Create User'
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
