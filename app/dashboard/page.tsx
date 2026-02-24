import type { Metadata } from "next";
import { requireUser } from "@/services/data/user/require-user";
import { UserDropdown } from "./_components/user-dropdown";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function Dashboard() {
  await requireUser();
  return (
    <div>
      <UserDropdown />
    </div>
  );
}
