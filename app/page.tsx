import { caller } from "@/services/trpc/server";

export default async function Page() {
  const users = await caller.getUsers();
  return <h1>{JSON.stringify(users)}</h1>;
}
