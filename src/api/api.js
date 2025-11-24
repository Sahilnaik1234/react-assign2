export async function fetchUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

export async function fetchPostsByUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}
