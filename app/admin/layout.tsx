import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Autorise les vérifications de connexion pendant le rendu.
export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const claims = data?.claims;

  if (error || !claims) {
    redirect("/connexion-admin");
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const userEmail = claims.email;

  if (
    !adminEmail ||
    typeof userEmail !== "string" ||
    userEmail.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    redirect("/connexion-admin");
  }

  return <>{children}</>;
}