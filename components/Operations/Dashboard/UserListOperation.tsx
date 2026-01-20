"use client";

import { useCallback, useEffect, useState } from "react";

import { getUsers } from "@/lib/web/services/userService";
import type {
  IGetUsersParams,
  IUserTypes,
  IUseUserListReturn,
} from "@/src/types/web/user.types";

const useUserList = (): IUseUserListReturn => {
  const [users, setUsers] = useState<IUserTypes[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Filters state
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    isActive: null as boolean | null,
  });

  const fetchUsers = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);

      // Build query params
      const params: IGetUsersParams = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (filters.search) params.search = filters.search;
      if (filters.role) params.role = filters.role;
      if (filters.status) params.status = filters.status;
      if (filters.isActive !== null) params.isActive = filters.isActive;

      const response = await getUsers(params);

      if (response.data?.success) {
        setUsers(response.data.data);
        setPagination((prev) => ({
          ...prev,
          total: response.data?.pagination?.total || 0,
          totalPages: response.data?.pagination?.totalPages || 1,
        }));
      } else {
        setError(response.data?.message || "Failed to load users");
      }
    } catch (err) {
      setError("An error occurred while fetching users");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.limit, filters]);

  // Fetch users when filters or pagination changes
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset to first page when filters change
  useEffect(() => {
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, [filters.search, filters.role, filters.status, filters.isActive]);

  const refreshUsers = () => {
    fetchUsers();
  };

  // Handler functions for pagination and filters
  const setPage = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  };

  const setLimit = (limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  };

  const setSearch = (search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  };

  const setRoleFilter = (role: string) => {
    setFilters((prev) => ({ ...prev, role }));
  };

  const setStatusFilter = (status: string) => {
    setFilters((prev) => ({ ...prev, status }));
  };

  const setIsActiveFilter = (isActive: boolean | null) => {
    setFilters((prev) => ({ ...prev, isActive }));
  };

  return {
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
  };
};

export default useUserList;
