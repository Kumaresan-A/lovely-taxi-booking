"use client";

import UsersComponent from '@/components/Dashboard/Users';
import useUserList from '@/components/Operations/Dashboard/UserListOperation';
import { IUserTypes } from '@/src/types/web/user.types';

const UsersPage = () => {
  const { users, isLoading, error, refreshUsers } = useUserList();

  return (
    <UsersComponent
      users={users as IUserTypes[]}
      isLoading={isLoading}
      error={error}
      onRefresh={refreshUsers}
    />
  );
};

export default UsersPage;
