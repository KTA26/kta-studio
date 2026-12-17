"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CodeClient = {
  id: number;
  client: string;
  evenement: string;
  code: string;
  date_creation: string;
  date_expiration: string;
  actif: boolean;
};

export default function CodesPage() {
  const [codes, setCodes] = useState<CodeClient[]>([]);
  const [client, setClient] = useState("");
  const [evenement, setEvenement] = useState("");
  const [chargement, setChargement] = useState(true);
  const [enregistrement, setEnregistrement] = useState(false);
  const [message, setMessage] = useState("");

  async function chargerCodes() {
    try {
      const reponse = await fetch("/api/codes", {
        cache: "no-store",
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Erreur de chargement.");
      }

      setCodes(resultat.codes ?? []);
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Impossible de charger les codes."
      );
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    chargerCodes();
  }, []);

  async function ajouterCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!client.trim() || !evenement.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    setEnregistrement(true);

    try {
      const reponse = await fetch("/api/codes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client,
          evenement,
        }),
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Impossible de créer le code.");
      }

      setClient("");
      setEvenement("");

      await chargerCodes();

      setMessage(`Code créé avec succès : ${resultat.code.code}`);
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Une erreur est survenue."
      );
    } finally {
      setEnregistrement(false);
    }
  }

  async function supprimerCode(id: number) {
    if (!confirm("Voulez-vous supprimer ce code ?")) return;

    setMessage("");

    try {
      const reponse = await fetch("/api/codes", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Erreur de suppression.");
      }

      setCodes((anciens) =>
        anciens.filter((item) => item.id !== id)
      );

      setMessage("Code supprimé avec succès.");
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Impossible de supprimer ce code."
      );
    }
  }

  function estExpire(date: string) {
    return new Date(date).getTime() <= Date.now();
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
            Gestion des codes clients
          </h1>

          <p className="mt-3 text-gray-400">
            Créez des codes d'accès individuels pour vos clients.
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
              Créer un code d'accès
            </h2>

            <form onSubmit={ajouterCode} className="mt-6 space-y-5">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Nom du client
                </label>

                <input
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="Nom complet du client"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Événement concerné
                </label>

                <input
                  value={evenement}
                  onChange={(e) => setEvenement(e.target.value)}
                  placeholder="Exemple : Mariage de M. et Mme..."
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div className="rounded-xl bg-[#080e1c] p-4 text-sm text-gray-400">
                Durée de validité :{" "}
                <span className="font-bold text-[#d9b568]">
                  30 jours
                </span>
              </div>

              <button
                type="submit"
                disabled={enregistrement}
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e] disabled:opacity-50"
              >
                {enregistrement
                  ? "Création en cours..."
                  : "+ Générer le code"}
              </button>

            </form>
          </div>

          {/* LISTE DES CODES */}
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold">
                Codes générés
              </h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {codes.length} code(s)
              </span>

            </div>

            {chargement ? (
              <p className="mt-6 rounded-xl bg-[#080e1c] p-8 text-center text-gray-400">
                Chargement des codes...
              </p>
            ) : codes.length === 0 ? (
              <p className="mt-6 rounded-xl bg-[#080e1c] p-8 text-center text-gray-400">
                Aucun code créé pour le moment.
              </p>
            ) : (
              <div className="mt-6 space-y-4">

                {codes.map((item) => {
                  const expire = estExpire(item.date_expiration);
                  const actif = item.actif && !expire;

                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#080e1c] p-5"
                    >

                      <div className="flex flex-wrap items-start justify-between gap-4">

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Client
                          </p>

                          <h3 className="mt-1 font-bold">
                            {item.client}
                          </h3>

                          <p className="mt-3 text-sm text-gray-400">
                            Événement : {item.evenement}
                          </p>

                          <div className="mt-4 rounded-xl border border-[#d9b568]/30 bg-[#d9b568]/10 p-4">
                            <p className="text-xs text-gray-400">
                              Code d'accès
                            </p>

                            <p className="mt-1 text-xl font-black tracking-widest text-[#d9b568]">
                              {item.code}
                            </p>
                          </div>

                          <p className="mt-3 text-xs text-gray-400">
                            Créé le :{" "}
                            {new Date(item.date_creation).toLocaleDateString("fr-FR")}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Expire le :{" "}
                            {new Date(item.date_expiration).toLocaleDateString("fr-FR")}
                          </p>

                          <span
                            className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${
                              actif
                                ? "bg-green-500/15 text-green-400"
                                : "bg-red-500/15 text-red-400"
                            }`}
                          >
                            {actif ? "Actif" : expire ? "Expiré" : "Désactivé"}
                          </span>
                        </div>

                        <button
                          onClick={() => supprimerCode(item.id)}
                          className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-bold text-red-400 transition hover:bg-red-500/10"
                        >
                          Supprimer
                        </button>

                      </div>
                    </article>
                  );
                })}

              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}