import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const BUCKET = "kta-medias";
const DUREE_LIEN = 600; // 10 minutes

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = String(body.code ?? "").trim().toUpperCase();

    if (!code || code.length > 30) {
      return NextResponse.json(
        { error: "Code d'accès invalide." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();

    // 1. Vérifier le code du client
    const { data: acces, error: accesError } = await supabase
      .from("codes_clients")
      .select("id, client, evenement, date_expiration, actif")
      .eq("code", code)
      .maybeSingle();

    if (accesError) {
      console.error("ERREUR VÉRIFICATION CODE :", accesError);
      return NextResponse.json(
        { error: "Impossible de vérifier votre accès." },
        { status: 500 }
      );
    }

    if (!acces || !acces.actif) {
      return NextResponse.json(
        { error: "Code invalide ou accès expiré." },
        { status: 401 }
      );
    }

    // 2. Vérifier la date d'expiration
    const expiration = new Date(acces.date_expiration).getTime();

    if (!Number.isFinite(expiration) || expiration <= Date.now()) {
      return NextResponse.json(
        { error: "Code invalide ou accès expiré." },
        { status: 401 }
      );
    }

    // 3. Récupérer uniquement les médias de cet événement
    const { data: medias, error: mediasError } = await supabase
      .from("medias")
      .select(
        "id, titre, categorie, evenement, nom_fichier, chemin_fichier, type_fichier, taille, created_at"
      )
      .eq("evenement", acces.evenement)
      .order("created_at", { ascending: false });

    if (mediasError) {
      console.error("ERREUR RÉCUPÉRATION MÉDIAS :", mediasError);
      return NextResponse.json(
        { error: "Impossible de charger vos médias." },
        { status: 500 }
      );
    }

    // 4. Créer des liens privés temporaires
    const mediasAvecLiens = await Promise.all(
      (medias ?? []).map(async (media) => {
        const { data: preview, error: previewError } =
          await supabase.storage
            .from(BUCKET)
            .createSignedUrl(media.chemin_fichier, DUREE_LIEN);

        const { data: download, error: downloadError } =
          await supabase.storage
            .from(BUCKET)
            .createSignedUrl(media.chemin_fichier, DUREE_LIEN, {
              download: media.nom_fichier,
            });

        if (previewError || downloadError) {
          console.error("ERREUR LIEN PRIVÉ :", media.id);
        }

        return {
          id: media.id,
          titre: media.titre,
          categorie: media.categorie,
          nom_fichier: media.nom_fichier,
          type_fichier: media.type_fichier,
          taille: media.taille,
          url: preview?.signedUrl ?? null,
          downloadUrl: download?.signedUrl ?? null,
        };
      })
    );

    return NextResponse.json(
      {
        client: acces.client,
        evenement: acces.evenement,
        dateExpiration: acces.date_expiration,
        medias: mediasAvecLiens,
      },
      {
        headers: {
          "Cache-Control": "no-store, private",
        },
      }
    );
  } catch (error) {
    console.error("ERREUR ESPACE CLIENT :", error);

    return NextResponse.json(
      { error: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    );
  }
}