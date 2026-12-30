import { Suspense } from "react";

export default function UsersPage() {
  return (
    <div>
      <h1>Users</h1>
      <Suspense fallback={<p>Loading users...</p>}>
        <UserList />
      </Suspense>
    </div>
  );
}

async function UserList() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} ({user.email}) ({user.address.city})
        </li>
      ))}
    </ul>
  );
}