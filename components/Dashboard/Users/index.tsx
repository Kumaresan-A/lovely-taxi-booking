import {
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  Trash,
} from "lucide-react";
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
  createUser,
  deleteUser,
  updateUser,
} from "@/lib/web/services/userService";
import type {
  ICreateUserPayload,
  IPaginationResponse,
  IUpdateUserPayload,
  IUserTypes,
} from "@/src/types/web/user.types";

import { getUserStatus } from "../../../lib/helpers/string.helpers";

import { AddEditUserDialog } from "./AddEditUserDialog";

type ITableColumn<T> = {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
};

// User role and status colors for the table
type UserRole = IUserTypes["role"];
type UserStatus = IUserTypes["status"];

const roleColors: Record<UserRole, string> = {
  admin: "bg-purple-100 text-purple-800",
  customer: "bg-blue-100 text-blue-800",
  driver: "bg-green-100 text-green-800",
} as const;

const statusColors: Record<UserStatus, string> = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
  suspended: "bg-red-100 text-red-800",
} as const;

interface UsersComponentProps {
  users: IUserTypes[];
  isLoading: boolean;
  error: string | null;
  pagination: IPaginationResponse;
  onRefresh: () => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

const UsersComponent: React.FC<UsersComponentProps> = ({
  users,
  isLoading,
  error: initialError,
  pagination,
  onRefresh,
  onPageChange,
  onLimitChange,
}) => {
  const [selectedUser, setSelectedUser] = useState<IUserTypes | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleEditClick = (user: IUserTypes) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const handleAddClick = () => {
    setSelectedUser(null);
    setIsDialogOpen(true);
  };

  const handleSaveUser = async (
    userData: ICreateUserPayload | (IUpdateUserPayload & { id: string })
  ) => {
    if (!userData) return;

    setIsSaving(true);
    try {
      if ("id" in userData) {
        // Update existing user
        await updateUser(userData);
        toast.success("User updated successfully");
      } else {
        // Create new user
        await createUser(userData);
        toast.success("User created successfully");
      }
      onRefresh();
      setIsDialogOpen(false);
    } catch (error: any) {
      console.error("Error saving user:", error);
      // Handle field validation errors
      if (error.response?.data?.errors) {
        const fieldErrors = error.response.data.errors;
        const errorMessages = fieldErrors
          .map(
            (err: { field: string; message: string }) =>
              `${err.field}: ${err.message}`
          )
          .join("\n");
        setErrorMessage(errorMessages);
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            error.message ||
            "An unknown error occurred"
        );
      }
      toast.error("User creation failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsDeleting(id);
    try {
      await deleteUser(id);
      toast.success("User deleted successfully");
      onRefresh();
    } catch (error: any) {
      console.error("Error deleting user:", error);
      // Handle field validation errors
      if (error.response?.data?.errors) {
        const fieldErrors = error.response.data.errors;
        const errorMessages = fieldErrors
          .map(
            (err: { field: string; message: string }) =>
              `${err.field}: ${err.message}`
          )
          .join("\n");
        setErrorMessage(errorMessages);
      } else {
        setErrorMessage(
          error.response?.data?.message ||
            error.message ||
            "An unknown error occurred"
        );
      }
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
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="flex gap-2">
          <Button
            onClick={handleAddClick}
            variant="outline"
            disabled={isLoading}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add User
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
        data={users}
        columns={
          [
            {
              key: "name",
              header: "Name",
              className: "font-medium",
            },
            {
              key: "email",
              header: "Email",
            },
            {
              key: "phone",
              header: "Phone",
              render: (user: IUserTypes) => user.phone || "N/A",
            },
            {
              key: "role",
              header: "Role",
              render: (user: IUserTypes) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    roleColors[user.role] || "bg-gray-100 text-gray-800"
                  }`}
                >
                  {user.role}
                </span>
              ),
            },
            {
              key: "status",
              header: "Status",
              render: (user: IUserTypes) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    statusColors[user.status] || "bg-gray-100 text-gray-800"
                  }`}
                >
                  {getUserStatus(user.status)}
                </span>
              ),
            },
            {
              key: "actions",
              header: "Actions",
              render: (user: IUserTypes) => (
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
                          handleEditClick(user);
                        }}
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(user.id!);
                        }}
                        disabled={isDeleting === user.id}
                      >
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              ),
            },
          ] as ITableColumn<IUserTypes>[]
        }
        pagination={{
          ...pagination,
          onPageChange,
          onLimitChange,
        }}
        emptyMessage="No users found"
        onRowClick={handleEditClick}
      />

      <AddEditUserDialog
        user={selectedUser}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveUser}
        isSaving={isSaving}
        errorMessage={errorMessage}
      />
    </div>
  );
};

export default UsersComponent;
