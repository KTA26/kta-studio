import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body.code || "").trim().toUpperCase();

    if (!code) {
      return NextResponse.json(
        { success: false, message: "Veuillez saisir votre code." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    // Vérifier le code dans la base de données
    const { data: clientCode, error: codeError } = await supabase
      .from("codes_clients")
      .select("client, evenement, date_expiration, actif")
      .eq("code", code)
      .eq("actif", true)
      .gt("date_expiration", new Date().toISOString())
      .maybeSingle();

    if (codeError) {
      console.error("Erreur vérification code :", codeError);
      return NextResponse.json(
        { success: false, message: "Erreur lors de la vérification." },
        { status: 500 }
      );
    }

    if (!clientCode) {
      return NextResponse.json(
        {
          success: false,
          message: "Code invalide, désactivé ou expiré.",
        },
        { status: 401 }
      );
    }

    // Récupérer les médias de l'événement correspondant
    const { data: medias, error: mediasError } = await supabase
      .from("medias")
      .select("id, titre, categorie, nom_fichier, chemin_fichier, type_fichier")
      .eq("evenement", clientCode.evenement)
      .order("created_at", { ascending: false });

    if (mediasError) {
      console.error("Erreur récupération médias :", mediasError);
      return NextResponse.json(
        { success: false, message: "Impossible de récupérer vos fichiers." },
        { status: 500 }
      );
    }

    // Créer des liens temporaires pour les fichiers privés
    const fichiers = [];

    for (const media of medias || []) {
      const { data: lien, error: lienError } = await supabase.storage
        .from("kta-medias")
        .createSignedUrl(media.chemin_fichier, 900);

      if (lienError) {
        console.error("Erreur création du lien :", lienError);
        continue;
      }

      fichiers.push({
        ...media,
        url: lien.signedUrl,
      });
    }

    return NextResponse.json(
      {
        success: true,
        client: clientCode.client,
        evenement: clientCode.evenement,
        fichiers,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Erreur accès client :", error);

    return NextResponse.json(
      { success: false, message: "Une erreur est survenue." },
      { status: 500 }
    );
  }
}