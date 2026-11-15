import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LeadsClient from "./LeadsClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function LeadsPage() {
  const cookieStore = await cookies();
  if (!cookieStore.get("__va")?.value) redirect("/admin/login");
  return <LeadsClient />;
}
