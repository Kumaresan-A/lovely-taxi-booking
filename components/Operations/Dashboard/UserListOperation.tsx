"use client";

import { getUsers } from '@/lib/web/services/userService';
import { IUserListResponse } from '@/src/types/web/user.types';
import { useEffect, useState } from 'react';

const useUserList = () => {
  const [users, setUsers] = useState<IUserListResponse['data']>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      if (response.data.success) {
        setUsers(response.data.data);
      } else {
        setError('Failed to load users');
      }
    } catch (err) {
      setError('An error occurred while fetching users');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const refreshUsers = () => {
    setIsLoading(true);
    fetchUsers();
  };

  return {
    users,
    isLoading,
    error,
    refreshUsers,
  };
};

export default useUserList;
