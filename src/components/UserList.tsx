import type { User } from "../types/user";

export type UserListProps = {
  users: User[];
};

export function UserList({ users }: UserListProps) {
  return (
    <ul>
      {users.map((user) => (
        <li data-testid={`li-${user.id}`}>{user.name}</li>
      ))}
    </ul>
  );
}
