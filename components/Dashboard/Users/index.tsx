import { ErrorModal } from "@/components/Shared/ErrorModal";
import { Table } from "@/components/Shared/Table";
import { Button } from "@/components/ui/button";
import { createUser, updateUser } from "@/lib/web/services/userService";
import {
  ICreateUserPayload,
  IPaginationResponse,
  IUpdateUserPayload,
  IUserTypes,
} from "@/src/types/web/user.types";
import { Edit, Loader2, Plus, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
  const [error, setError] = useState<{ title: string; message: string } | null>(
    null
  );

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
      setError({
        title: `Failed to ${"id" in userData ? "update" : "create"} user`,
        message:
          error.response?.data?.message ||
          error.message ||
          "An unknown error occurred",
      });
    } finally {
      setIsSaving(false);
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
                <Edit
                  className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditClick(user);
                  }}
                />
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

      {/* Error Modal */}
      <ErrorModal
        isOpen={!!error}
        onClose={() => setError(null)}
        title={error?.title || "Error"}
        errorMessage={error?.message || "An unknown error occurred"}
      />

      <AddEditUserDialog
        user={selectedUser}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveUser}
        isSaving={isSaving}
      />
    </div>
  );
};

export default UsersComponent;
