import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { updateUser } from '@/lib/web/services/userService';
import { IUserTypes } from '@/src/types/web/user.types';
import { Edit, Loader2, RefreshCw } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { getUserStatus } from '../../../lib/helpers/string.helpers';
import { EditUserDialog } from './EditUserDialog';

// User role and status colors for the table
const roleColors = {
  admin: 'bg-purple-100 text-purple-800',
  user: 'bg-blue-100 text-blue-800',
  driver: 'bg-green-100 text-green-800',
  operator: 'bg-yellow-100 text-yellow-800',
};

const statusColors = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  suspended: 'bg-red-100 text-red-800',
};

interface UsersComponentProps {
  users: IUserTypes[];
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const UsersComponent: React.FC<UsersComponentProps> = ({
  users,
  isLoading,
  error,
  onRefresh,
}) => {
  const [editingUser, setEditingUser] = useState<IUserTypes | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleEditClick = (user: IUserTypes) => {
    setEditingUser(user);
    setIsEditDialogOpen(true);
  };

  const handleSaveUser = async (userData: IUserTypes) => {
    if (!userData.id) return;

    setIsSaving(true);
    try {
      const response = await updateUser(userData.id, userData);
      if (response.data.success) {
        toast.success('User updated successfully');
        onRefresh();
        setIsEditDialogOpen(false);
      } else {
        toast.error(response.data.message || 'Failed to update user');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('An error occurred while updating the user');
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

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500 mb-4">{error}</p>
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
        <Button onClick={onRefresh} variant="outline" disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.length > 0 ? (
              users.map((user) => {
                return (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.name}
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone || 'N/A'}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${roleColors[user.role as keyof typeof roleColors] || 'bg-gray-100 text-gray-800'}`}
                    >
                      {user.role}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[user.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'}`}
                    >
                      {getUserStatus(user.status)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Edit
                      className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(user);
                      }}
                    />
                  </TableCell>
                </TableRow>
              )})
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <EditUserDialog
        user={editingUser}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveUser}
        isSaving={isSaving}
      />
    </div>
  );
};

export default UsersComponent;
