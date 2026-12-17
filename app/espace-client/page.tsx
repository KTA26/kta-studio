"use client";

import { useState } from "react";

type Media = {
  id: number;
  titre: string;
  categorie: string;
  nom_fichier: string;
  type_fichier: string;
  taille: number;
  url: string | null;
  downloadUrl: string | null;
};

export default function EspaceClientPage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [chargement, setChargement] = useState(false);

  const [client, setClient] = useState("");
  const [evenement, setEvenement] = useState("");
  const [dateExpiration, setDateExpiration] = useState("");
  const [medias, setMedias] = useState<Media[]>([]);
  const [connecte, setConnecte] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!code.trim()) {
      setMessage("Veuillez saisir votre code d'accès.");
      return;
    }

    setChargement(true);
    setMessage("");
    setMedias([]);
    setConnecte(false);

    try {
      const response = await fetch("/api/espace-client", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Accès refusé.");
        return;
      }

      setClient(data.client);
      setEvenement(data.evenement);
      setDateExpiration(data.dateExpiration);
      setMedias(data.medias || []);
      setConnecte(true);
      setMessage("");
    } catch {
      setMessage("Impossible de contacter le serveur. Réessayez.");
    } finally {
      setChargement(false);
    }
  }

  function fermerSession() {
    setConnecte(false);
    setCode("");
    setClient("");
    setEvenement("");
    setMedias([]);
    setDateExpiration("");
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-[#080b12] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        {!connecte ? (
          <section className="mx-auto mt-12 max-w-lg rounded-2xl border border-[#d6ad60]/30 bg-[#101522] p-8 shadow-2xl">

            <div className="mb-8 text-center">
              <p className="mb-3 text-sm font-semibold tracking-[5px] text-[#d6ad60]">
                KTA STUDIO
              </p>

              <h1 className="text-3xl font-bold">
                ESPACE CLIENT
              </h1>

              <p className="mt-3 text-gray-400">
                Retrouvez vos photos et vidéos en toute confidentialité.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Votre code d'accès
                </label>

                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="Exemple : KTA-123456"
                  className="w-full rounded-lg border border-gray-700 bg-[#080b12] px-4 py-4 text-white outline-none focus:border-[#d6ad60]"
                />
              </div>

              {message && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={chargement}
                className="w-full rounded-lg bg-[#d6ad60] px-5 py-4 font-bold text-black transition hover:bg-[#e8c783] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {chargement ? "Vérification..." : "ACCÉDER À MES MÉDIAS"}
              </button>

            </form>

            <p className="mt-6 text-center text-xs text-gray-500">
              Accès réservé aux clients de KTA STUDIO GROUPE DALOA.
            </p>

          </section>
        ) : (

          <section>

            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-6">

              <div>
                <p className="text-sm tracking-widest text-[#d6ad60]">
                  KTA STUDIO GROUPE DALOA
                </p>

                <h1 className="mt-2 text-3xl font-bold">
                  Bonjour {client}
                </h1>

                <p className="mt-2 text-gray-400">
                  Événement : {evenement}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Expiration :{" "}
                  {new Date(dateExpiration).toLocaleDateString("fr-FR")}
                </p>
              </div>

              <button
                onClick={fermerSession}
                className="rounded-lg border border-[#d6ad60] px-5 py-3 text-sm text-[#d6ad60] transition hover:bg-[#d6ad60] hover:text-black"
              >
                Fermer ma session
              </button>

            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold">
                Mes photos et vidéos
              </h2>

              <p className="mt-2 text-gray-400">
                Retrouvez ici les fichiers de votre événement.
              </p>
            </div>

            {medias.length === 0 ? (

              <div className="rounded-xl border border-gray-800 bg-[#101522] p-10 text-center">
                <p className="text-lg text-gray-300">
                  Aucun média disponible pour le moment.
                </p>
              </div>

            ) : (

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {medias.map((media) => (

                  <article
                    key={media.id}
                    className="overflow-hidden rounded-xl border border-gray-800 bg-[#101522]"
                  >

                    <div className="aspect-video bg-black">

                      {media.url && media.type_fichier.startsWith("image/") ? (

                        <img
                          src={media.url}
                          alt={media.titre}
                          className="h-full w-full object-cover"
                        />

                      ) : media.url && media.type_fichier.startsWith("video/") ? (

                        <video
                          src={media.url}
                          controls
                          preload="metadata"
                          className="h-full w-full object-contain"
                        />

                      ) : (

                        <div className="flex h-full items-center justify-center text-gray-500">
                          Aperçu indisponible
                        </div>

                      )}

                    </div>

                    <div className="p-5">

                      <h3 className="font-bold">
                        {media.titre}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {media.categorie}
                      </p>

                      <p className="mt-2 truncate text-xs text-gray-500">
                        {media.nom_fichier}
                      </p>

                      {media.downloadUrl && (
                        <a
                          href={media.downloadUrl}
                          className="mt-5 block rounded-lg bg-[#d6ad60] px-4 py-3 text-center text-sm font-bold text-black transition hover:bg-[#e8c783]"
                        >
                          Télécharger l'original
                        </a>
                      )}

                    </div>

                  </article>

                ))}

              </div>

            )}

          </section>

        )}

      </div>
    </main>
  );
}