import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { randomInt } from "crypto";

async function verifierAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) return false;

  return (
    typeof data.claims.email === "string" &&
    data.claims.email === process.env.ADMIN_EMAIL
  );
}

function genererCode() {
  const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let partie = "";

  for (let i = 0; i < 6; i++) {
    partie += caracteres[randomInt(caracteres.length)];
  }

  return `KTA-${partie}`;
}

// AFFICHER LES CODES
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
      .from("codes_clients")
      .select("*")
      .order("date_creation", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Erreur de chargement des codes." },
        { status: 500 }
      );
    }

    const maintenant = new Date();

    await supabase
      .from("codes_clients")
      .update({ actif: false })
      .eq("actif", true)
      .lte("date_expiration", maintenant.toISOString());

    const codes = (data ?? []).map((item) => ({
      ...item,
      actif:
        item.actif &&
        new Date(item.date_expiration).getTime() > maintenant.getTime(),
    }));

    return NextResponse.json({ codes });
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}

// CRÉER UN CODE
export async function POST(request: Request) {
  try {
    if (!(await verifierAdmin())) {
      return NextResponse.json(
        { error: "Accès non autorisé." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const client =
      typeof body.client === "string" ? body.client.trim() : "";

    const evenement =
      typeof body.evenement === "string" ? body.evenement.trim() : "";

    if (!client || !evenement || client.length > 150 || evenement.length > 200) {
      return NextResponse.json(
        { error: "Veuillez vérifier les informations saisies." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const maintenant = new Date();
    const expiration = new Date(maintenant);
    expiration.setDate(expiration.getDate() + 30);

    for (let tentative = 0; tentative < 5; tentative++) {
      const code = genererCode();

      const { data, error } = await supabase
        .from("codes_clients")
        .insert({
          client,
          evenement,
          code,
          date_creation: maintenant.toISOString(),
          date_expiration: expiration.toISOString(),
          actif: true,
        })
        .select()
        .single();

      if (!error) {
        return NextResponse.json({ code: data }, { status: 201 });
      }

      if (error.code !== "23505") {
        return NextResponse.json(
          { error: "Impossible de créer le code." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: "Impossible de générer un code unique. Réessayez." },
      { status: 500 }
    );
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}

// SUPPRIMER UN CODE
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
      .from("codes_clients")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { error: "Impossible de supprimer ce code." },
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