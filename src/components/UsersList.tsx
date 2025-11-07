import axios from "axios";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Switch } from "./ui/switch";
import { Trash2Icon } from "lucide-react";
import { listUsers } from "@/services/listUsers";

interface UsersListProps {
  id: string;
  name: string;
  username: string;
  blocked: boolean;
}

export default function UsersList() {
  const [users, setUsers] = useState<UsersListProps[]>([]);

  const [isLoading, setIsLoading] = useState(false);

  async function fetchUsers() {
    setIsLoading(true);

    try {
      const data = await listUsers();

      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteUser(userId: string) {
    try {
      await axios.delete(`http://localhost:3000/users/${userId}`);
      // Atualiza a lista de usuários após a exclusão
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  if (isLoading) {
    return (
      <>
        <Skeleton className="h-[70px]" />
        <Skeleton className="h-[70px]" />
        <Skeleton className="h-[70px]" />
      </>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="border p-4 rounded-md flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={`https://github.com/${user.username}.png`} />

              <AvatarFallback>
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div>
              <strong className="text-lg block leading-4">{user.name}</strong>

              <small className="text-muted-foreground">@{user.username}</small>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Switch />

            <Trash2Icon
              className="cursor-pointer"
              color="#df5151"
              onClick={() => handleDeleteUser(user.id)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
