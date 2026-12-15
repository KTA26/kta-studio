"use client";

import Link from "next/link";
import { useState } from "react";

type Media = {
  id: number;
  titre: string;
  categorie: string;
  evenement: string;
  nomFichier: string;
  url: string;
  typeFichier: string;
};

export default function MediasPage() {
  const [medias, setMedias] = useState<Media[]>([]);
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("");
  const [evenement, setEvenement] = useState("");
  const [fichier, setFichier] = useState<File | null>(null);

  function ajouterMedia(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!titre.trim() || !categorie || !evenement.trim() || !fichier) {
      alert("Veuillez remplir tous les champs et choisir un fichier.");
      return;
    }

    const nouveauMedia: Media = {
      id: Date.now(),
      titre,
      categorie,
      evenement,
      nomFichier: fichier.name,
      url: URL.createObjectURL(fichier),
      typeFichier: fichier.type,
    };

    setMedias((anciens) => [...anciens, nouveauMedia]);

    setTitre("");
    setCategorie("");
    setEvenement("");
    setFichier(null);

    alert("Média ajouté avec succès !");
  }

  function supprimerMedia(media: Media) {
    if (confirm("Voulez-vous supprimer ce média ?")) {
      URL.revokeObjectURL(media.url);
      setMedias((anciens) =>
        anciens.filter((item) => item.id !== media.id)
      );
    }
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
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <h2 className="text-xl font-bold">Ajouter un média</h2>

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
                  Fichier sélectionné : {fichier.name}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e]"
              >
                + Ajouter le média
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Médiathèque</h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {medias.length} média(s)
              </span>
            </div>

            {medias.length === 0 ? (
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
                    {media.typeFichier.startsWith("image/") ? (
                      <img
                        src={media.url}
                        alt={media.titre}
                        className="h-48 w-full object-cover"
                      />
                    ) : (
                      <video
                        src={media.url}
                        controls
                        className="h-48 w-full bg-black object-contain"
                      />
                    )}

                    <div className="p-4">
                      <h3 className="font-bold">{media.titre}</h3>

                      <p className="mt-2 text-sm text-gray-400">
                        Catégorie : {media.categorie}
                      </p>

                      <p className="mt-1 text-sm text-gray-400">
                        Événement : {media.evenement}
                      </p>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {media.nomFichier}
                      </p>

                      <button
                        onClick={() => supprimerMedia(media)}
                        className="mt-4 w-full rounded-lg border border-red-500/30 px-3 py-2 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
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