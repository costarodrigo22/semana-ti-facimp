import axios from "axios";

interface UsersListProps {
  id: string;
  name: string;
  username: string;
  blocked: boolean;
}

export async function listUsers() {
  const response = await axios.get<UsersListProps[]>(
    "http://localhost:3000/users"
  );

  return response.data;
}
