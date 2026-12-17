import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Vérification de l'administrateur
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

// ================================
// AFFICHER LES CLIENTS
// ================================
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
    console.error("ERREUR SUPABASE CLIENTS :", error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ clients: data });
}

// ================================
// AJOUTER UN CLIENT
// ================================
export async function POST(request: Request) {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  try {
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
      console.error("ERREUR AJOUT CLIENT :", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ client: data });
  } catch (error) {
    console.error("ERREUR POST CLIENT :", error);

    return NextResponse.json(
      { error: "Impossible de traiter la demande." },
      { status: 500 }
    );
  }
}

// ================================
// SUPPRIMER UN CLIENT
// ================================
export async function DELETE(request: Request) {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  try {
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
      console.error("ERREUR SUPPRESSION CLIENT :", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ERREUR DELETE CLIENT :", error);

    return NextResponse.json(
      { error: "Impossible de traiter la demande." },
      { status: 500 }
    );
  }
}