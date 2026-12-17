import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function verifierAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    return false;
  }

  const email = data.claims.email;

  return (
    typeof email === "string" &&
    email === process.env.ADMIN_EMAIL
  );
}

// AFFICHER LES ÉVÉNEMENTS
export async function GET() {
  try {
    if (!(await verifierAdmin())) {
      return NextResponse.json(
        { error: "Accès non autorisé." },
        { status: 401 }
      );
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("evenements")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Erreur lors du chargement des événements." },
        { status: 500 }
      );
    }

    return NextResponse.json({ evenements: data ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}

// AJOUTER UN ÉVÉNEMENT
export async function POST(request: Request) {
  try {
    if (!(await verifierAdmin())) {
      return NextResponse.json(
        { error: "Accès non autorisé." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const nom = typeof body.nom === "string" ? body.nom.trim() : "";
    const client = typeof body.client === "string" ? body.client.trim() : "";
    const type = typeof body.type === "string" ? body.type.trim() : "";
    const date = typeof body.date === "string" ? body.date : "";
    const lieu = typeof body.lieu === "string" ? body.lieu.trim() : "";

    if (!nom || !client || !type || !date || !lieu) {
      return NextResponse.json(
        { error: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { error: "La date est invalide." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("evenements")
      .insert({
        nom,
        client,
        type,
        date,
        lieu,
        statut: "Planifié",
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Impossible d'enregistrer cet événement." },
        { status: 500 }
      );
    }

    return NextResponse.json({ evenement: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}

// SUPPRIMER UN ÉVÉNEMENT
export async function DELETE(request: Request) {
  try {
    if (!(await verifierAdmin())) {
      return NextResponse.json(
        { error: "Accès non autorisé." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const id = Number(body.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return NextResponse.json(
        { error: "Identifiant invalide." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { error } = await supabase
      .from("evenements")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { error: "Impossible de supprimer cet événement." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}