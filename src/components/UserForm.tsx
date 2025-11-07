import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import axios from "axios";
import { listUsers } from "@/services/listUsers";

export default function UserForm() {
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");

  async function handleAddUser(event: React.FormEvent) {
    event.preventDefault();

    // validação simples
    if (!name.trim() || !userName.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await axios.post("http://localhost:3000/users", {
        name,
        username: userName,
        blocked: false,
      });

      setName("");
      setUserName("");

      // opcional: atualizar a lista de usuários após adicionar um novo
      await listUsers();
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error);
      alert("Erro ao adicionar usuário. Tente novamente.");
    }
  }

  return (
    <form
      className="bg-muted/50 p-4 rounded-md"
      action=""
      onSubmit={handleAddUser}
    >
      <div className="flex gap-3">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome do usuário"
        />
        <Input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="@ do gitHub"
        />
      </div>

      <Button className="mt-3 w-full cursor-pointer">Cadastrar</Button>
    </form>
  );
}
