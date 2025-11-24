import { useState } from "react";
import UsersPage from "./pages/UserPage";
import UserPostsPage from "./pages/UserPostsPage";
import "./App.css"
export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  if (selectedUser) {
    return (
      <UserPostsPage
        userId={selectedUser}
        onBack={() => setSelectedUser(null)}
      />
    );
  }

  return <UsersPage onUserSelect={(id) => setSelectedUser(id)} />;
}
