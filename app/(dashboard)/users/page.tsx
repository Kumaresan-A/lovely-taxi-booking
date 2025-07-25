"use client";

import UsersComponent from "@/components/Dashboard/Users";
import useUserList from "@/components/Operations/Dashboard/UserListOperation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { IUserTypes } from "@/src/types/web/user.types";
import { RefreshCw } from "lucide-react";

const UsersPage = () => {
  const {
    users,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setRoleFilter,
    setStatusFilter,
    setIsActiveFilter,
    refreshUsers,
  } = useUserList();

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Search by name, email, or phone"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Select
            value={filters.role || "all"}
            onValueChange={(value) =>
              setRoleFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="driver">Driver</SelectItem>
              <SelectItem value="customer">Customer</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={filters.status || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" ? "" : value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-end space-x-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="active-filter"
              checked={filters.isActive ?? false}
              onCheckedChange={(checked) => setIsActiveFilter(checked)}
            />
            <Label htmlFor="active-filter">Active Only</Label>
          </div>

          <Button variant="outline" onClick={refreshUsers} disabled={isLoading}>
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      {/* Users Table with Pagination */}
      <UsersComponent
        users={users as IUserTypes[]}
        isLoading={isLoading}
        error={error}
        pagination={pagination}
        onRefresh={refreshUsers}
        onPageChange={setPage}
        onLimitChange={setLimit}
      />
    </div>
  );
};

export default UsersPage;
