"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Media = {
  id: number;
  titre: string;
  categorie: string;
  evenement: string;
  nom_fichier: string;
  chemin_fichier: string;
  type_fichier: string;
  taille: number | null;
  url?: string;
  downloadUrl?: string;
};

const LIMITE_FICHIER = 50 * 1024 * 1024;

export default function MediasPage() {
  const [medias, setMedias] = useState<Media[]>([]);
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("");
  const [evenement, setEvenement] = useState("");
  const [fichier, setFichier] = useState<File | null>(null);

  const [chargement, setChargement] = useState(true);
  const [envoi, setEnvoi] = useState(false);
  const [message, setMessage] = useState("");

  // Charger les médias depuis l'API sécurisée
  useEffect(() => {
    async function chargerMedias() {
      try {
        const reponse = await fetch("/api/medias", {
          method: "GET",
          cache: "no-store",
        });

        const resultat = await reponse.json();

        if (!reponse.ok) {
          throw new Error(resultat.error || "Erreur de chargement.");
        }

        setMedias(resultat.medias ?? []);
      } catch (erreur) {
        setMessage(
          erreur instanceof Error
            ? erreur.message
            : "Impossible de charger les médias."
        );
      } finally {
        setChargement(false);
      }
    }

    chargerMedias();
  }, []);

  // Ajouter un média
  async function ajouterMedia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!titre.trim() || !categorie || !evenement.trim() || !fichier) {
      setMessage("Veuillez remplir tous les champs et choisir un fichier.");
      return;
    }

    if (fichier.size > LIMITE_FICHIER) {
      setMessage("Le fichier dépasse la limite autorisée de 50 Mo.");
      return;
    }

    if (
      !fichier.type.startsWith("image/") &&
      !fichier.type.startsWith("video/")
    ) {
      setMessage("Seules les photos et les vidéos sont autorisées.");
      return;
    }

    setEnvoi(true);

    try {
      const formulaire = new FormData();

      formulaire.append("titre", titre.trim());
      formulaire.append("categorie", categorie);
      formulaire.append("evenement", evenement.trim());
      formulaire.append("fichier", fichier);

      const reponse = await fetch("/api/medias", {
        method: "POST",
        body: formulaire,
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Erreur lors de l'ajout.");
      }

      // Recharger la liste pour récupérer les liens privés
      const actualisation = await fetch("/api/medias", {
        method: "GET",
        cache: "no-store",
      });

      const donnees = await actualisation.json();

      if (!actualisation.ok) {
        throw new Error(
          donnees.error || "Le média est ajouté, mais la liste n'a pas pu être actualisée."
        );
      }

      setMedias(donnees.medias ?? []);

      setTitre("");
      setCategorie("");
      setEvenement("");
      setFichier(null);

      const input = document.getElementById(
        "fichier-media"
      ) as HTMLInputElement | null;

      if (input) input.value = "";

      setMessage("Média ajouté avec succès !");
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Une erreur est survenue lors de l'ajout."
      );
    } finally {
      setEnvoi(false);
    }
  }

  // Supprimer un média
  async function supprimerMedia(media: Media) {
    if (!confirm("Voulez-vous vraiment supprimer ce média ?")) {
      return;
    }

    setMessage("");

    try {
      const reponse = await fetch("/api/medias", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: media.id,
        }),
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Erreur de suppression.");
      }

      setMedias((anciens) =>
        anciens.filter((item) => item.id !== media.id)
      );

      setMessage("Média supprimé avec succès.");
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Impossible de supprimer ce média."
      );
    }
  }

  function formaterTaille(taille: number | null) {
    if (!taille) return "Taille inconnue";

    return (taille / (1024 * 1024)).toFixed(2) + " Mo";
  }

  return (
    <main className="min-h-screen bg-[#070b16] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/admin"
          className="text-sm font-semibold text-[#d9b568] hover:underline"
        >
          ← Retour au tableau de bord
        </Link>

        <div className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9b568]">
            Administration KTA STUDIO
          </p>

          <h1 className="mt-3 text-3xl font-black md:text-4xl">
            Gestion des médias
          </h1>

          <p className="mt-3 text-gray-400">
            Ajoutez et organisez les photos et vidéos de vos événements.
          </p>

          <p className="mt-2 text-sm text-[#d9b568]">
            Stockage privé • Limite : 50 Mo par fichier
          </p>
        </div>

        {message && (
          <div className="mt-6 rounded-xl border border-[#d9b568]/30 bg-[#d9b568]/10 p-4 text-sm text-[#d9b568]">
            {message}
          </div>
        )}

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">

          {/* FORMULAIRE */}
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">

            <h2 className="text-xl font-bold">
              Ajouter un média
            </h2>

            <form onSubmit={ajouterMedia} className="mt-6 space-y-5">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Titre du média
                </label>

                <input
                  value={titre}
                  onChange={(e) => setTitre(e.target.value)}
                  placeholder="Exemple : Photo de mariage"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Catégorie
                </label>

                <select
                  value={categorie}
                  onChange={(e) => setCategorie(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                >
                  <option value="">Choisir une catégorie</option>
                  <option value="Photographie">Photographie</option>
                  <option value="Vidéo">Vidéo</option>
                  <option value="Montage vidéo">Montage vidéo</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Événement concerné
                </label>

                <input
                  value={evenement}
                  onChange={(e) => setEvenement(e.target.value)}
                  placeholder="Nom de l'événement"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Choisir une photo ou une vidéo
                </label>

                <input
                  id="fichier-media"
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    setFichier(e.target.files?.[0] || null)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] p-3 text-sm text-gray-300 file:mr-3 file:rounded-lg file:border-0 file:bg-[#d9b568] file:px-3 file:py-2 file:font-bold file:text-black"
                />
              </div>

              {fichier && (
                <p className="text-xs text-green-400">
                  Fichier : {fichier.name} — {formaterTaille(fichier.size)}
                </p>
              )}

              <button
                type="submit"
                disabled={envoi}
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e] disabled:opacity-50"
              >
                {envoi ? "Envoi en cours..." : "+ Ajouter le média"}
              </button>

            </form>
          </div>

          {/* MÉDIATHÈQUE */}
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold">
                Médiathèque
              </h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {medias.length} média(s)
              </span>

            </div>

            {chargement ? (
              <p className="mt-6 rounded-xl bg-[#080e1c] p-8 text-center text-gray-400">
                Chargement de la médiathèque...
              </p>
            ) : medias.length === 0 ? (
              <p className="mt-6 rounded-xl bg-[#080e1c] p-8 text-center text-gray-400">
                Aucun média ajouté pour le moment.
              </p>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                {medias.map((media) => (
                  <article
                    key={media.id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#080e1c]"
                  >

                    {media.url && media.type_fichier.startsWith("image/") ? (
                      <img
                        src={media.url}
                        alt={media.titre}
                        className="h-48 w-full object-cover"
                      />
                    ) : media.url && media.type_fichier.startsWith("video/") ? (
                      <video
                        src={media.url}
                        controls
                        className="h-48 w-full bg-black object-contain"
                      />
                    ) : (
                      <div className="flex h-48 items-center justify-center bg-black text-gray-400">
                        Aperçu indisponible
                      </div>
                    )}

                    <div className="p-4">

                      <h3 className="font-bold">
                        {media.titre}
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">
                        Catégorie : {media.categorie}
                      </p>

                      <p className="mt-1 text-sm text-gray-400">
                        Événement : {media.evenement}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {media.nom_fichier}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {formaterTaille(media.taille)}
                      </p>

                      {media.downloadUrl && (
                        <a
                          href={media.downloadUrl}
                          className="mt-4 block w-full rounded-lg bg-[#d9b568] px-3 py-2 text-center text-sm font-bold text-black transition hover:bg-[#f0d18e]"
                        >
                          ↓ Télécharger l'original
                        </a>
                      )}

                      <button
                        onClick={() => supprimerMedia(media)}
                        className="mt-3 w-full rounded-lg border border-red-500/30 px-3 py-2 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
                      >
                        Supprimer
                      </button>

                    </div>
                  </article>
                ))}

              </div>
            )}

          </div>
        </section>
      </div>
    </main>
  );
}