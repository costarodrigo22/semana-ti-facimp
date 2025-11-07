import Header from "./components/Header";
import UserForm from "./components/UserForm";
import UsersList from "./components/UsersList";

function App() {
  return (
    <div className="max-w-[500px] mx-auto mt-20">
      <Header />

      <main className="mt-10 space-y-3">
        <UserForm />

        <UsersList />
      </main>
    </div>
  );
}

export default App;
