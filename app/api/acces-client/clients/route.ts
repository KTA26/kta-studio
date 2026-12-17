import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function verifierAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  const email = data?.claims?.email;
  const adminEmail = process.env.ADMIN_EMAIL;

  if (
    error ||
    !adminEmail ||
    typeof email !== "string" ||
    email.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    return false;
  }

  return true;
}

export async function GET() {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "Impossible de charger les clients." },
      { status: 500 }
    );
  }

  return NextResponse.json({ clients: data });
}

export async function POST(request: Request) {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  const body = await request.json();

  const nom = String(body.nom ?? "").trim();
  const telephone = String(body.telephone ?? "").trim();
  const evenement = String(body.evenement ?? "").trim();

  if (!nom || !telephone || !evenement) {
    return NextResponse.json(
      { error: "Veuillez remplir tous les champs." },
      { status: 400 }
    );
  }

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("clients")
    .insert({
      nom,
      telephone,
      evenement,
      statut: "Actif",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: "Erreur lors de l'enregistrement du client." },
      { status: 500 }
    );
  }

  return NextResponse.json({ client: data });
}

export async function DELETE(request: Request) {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  const body = await request.json();
  const id = Number(body.id);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: "Identifiant client invalide." },
      { status: 400 }
    );
  }

  const supabase = createAdminClient();

  const { error } = await supabase
    .from("clients")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json(
      { error: "Erreur lors de la suppression du client." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}