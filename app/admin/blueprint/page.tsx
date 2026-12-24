import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import BlueprintClient from "./BlueprintClient";

export const dynamic = "force-dynamic";

export default async function BlueprintPage() {
  const cookieStore = await cookies();
  if (!cookieStore.get("__va")?.value) redirect("/admin/login");
  return <BlueprintClient />;
}
