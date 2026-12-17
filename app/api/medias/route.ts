import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const BUCKET = "kta-medias";
const LIMITE_FICHIER = 50 * 1024 * 1024;

// Vérifier l'identité de l'administrateur
async function verifierAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  const email = data?.claims?.email;
  const adminEmail = process.env.ADMIN_EMAIL;

  return (
    !error &&
    !!adminEmail &&
    typeof email === "string" &&
    email.toLowerCase() === adminEmail.toLowerCase()
  );
}

// Générer les liens privés
async function ajouterLiens(
  supabase: ReturnType<typeof createAdminClient>,
  media: any
) {
  const { data: preview } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(media.chemin_fichier, 3600);

  const { data: download } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(media.chemin_fichier, 3600, {
      download: media.nom_fichier,
    });

  return {
    ...media,
    url: preview?.signedUrl,
    downloadUrl: download?.signedUrl,
  };
}

// AFFICHER LES MÉDIAS
export async function GET() {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("medias")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("ERREUR CHARGEMENT MÉDIAS :", error);
    return NextResponse.json(
      { error: "Impossible de charger les médias." },
      { status: 500 }
    );
  }

  const medias = await Promise.all(
    (data ?? []).map((media) => ajouterLiens(supabase, media))
  );

  return NextResponse.json({ medias });
}

// AJOUTER UN MÉDIA
export async function POST(request: Request) {
  if (!(await verifierAdmin())) {
    return NextResponse.json(
      { error: "Accès non autorisé." },
      { status: 403 }
    );
  }

  let chemin = "";

  try {
    const formData = await request.formData();

    const titre = String(formData.get("titre") ?? "").trim();
    const categorie = String(formData.get("categorie") ?? "").trim();
    const evenement = String(formData.get("evenement") ?? "").trim();
    const fichier = formData.get("fichier");

    if (
      !titre ||
      !categorie ||
      !evenement ||
      !(fichier instanceof File)
    ) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs et choisir un fichier." },
        { status: 400 }
      );
    }

    if (fichier.size <= 0 || fichier.size > LIMITE_FICHIER) {
      return NextResponse.json(
        { error: "Le fichier doit faire au maximum 50 Mo." },
        { status: 400 }
      );
    }

    if (
      !fichier.type.startsWith("image/") &&
      !fichier.type.startsWith("video/")
    ) {
      return NextResponse.json(
        { error: "Seules les photos et les vidéos sont autorisées." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const nomSecurise = fichier.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    chemin =
      "medias/" +
      Date.now() +
      "-" +
      crypto.randomUUID() +
      "-" +
      nomSecurise;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(chemin, fichier, {
        cacheControl: "3600",
        upsert: false,
        contentType: fichier.type,
      });

    if (uploadError) {
      console.error("ERREUR UPLOAD :", uploadError);
      return NextResponse.json(
        { error: "Impossible d'envoyer le fichier." },
        { status: 500 }
      );
    }

    const { data, error } = await supabase
      .from("medias")
      .insert({
        titre,
        categorie,
        evenement,
        nom_fichier: fichier.name,
        chemin_fichier: chemin,
        type_fichier: fichier.type,
        taille: fichier.size,
      })
      .select()
      .single();

    if (error) {
      await supabase.storage.from(BUCKET).remove([chemin]);

      console.error("ERREUR ENREGISTREMENT :", error);
      return NextResponse.json(
        { error: "Impossible d'enregistrer les informations du média." },
        { status: 500 }
      );
    }

    const media = await ajouterLiens(supabase, data);

    return NextResponse.json({ media });
  } catch (error) {
    console.error("ERREUR API MÉDIAS :", error);

    if (chemin) {
      const supabase = createAdminClient();
      await supabase.storage.from(BUCKET).remove([chemin]);
    }

    return NextResponse.json(
      { error: "Une erreur est survenue pendant l'envoi." },
      { status: 500 }
    );
  }
}

// SUPPRIMER UN MÉDIA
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
        { error: "Identifiant invalide." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    const { data: media, error: rechercheError } = await supabase
      .from("medias")
      .select("id, chemin_fichier")
      .eq("id", id)
      .single();

    if (rechercheError || !media) {
      return NextResponse.json(
        { error: "Média introuvable." },
        { status: 404 }
      );
    }

    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove([media.chemin_fichier]);

    if (storageError) {
      console.error("ERREUR SUPPRESSION FICHIER :", storageError);
      return NextResponse.json(
        { error: "Impossible de supprimer le fichier." },
        { status: 500 }
      );
    }

    const { error: databaseError } = await supabase
      .from("medias")
      .delete()
      .eq("id", id);

    if (databaseError) {
      console.error("ERREUR SUPPRESSION BASE :", databaseError);
      return NextResponse.json(
        { error: "Le fichier est supprimé, mais pas son enregistrement." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ERREUR DELETE MÉDIA :", error);

    return NextResponse.json(
      { error: "Impossible de traiter la suppression." },
      { status: 500 }
    );
  }
}