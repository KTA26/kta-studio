"use client";

import Link from "next/link";
import { useState } from "react";

type CodeClient = {
  id: number;
  client: string;
  evenement: string;
  code: string;
  dateCreation: string;
  dateExpiration: string;
};

export default function CodesPage() {
  const [codes, setCodes] = useState<CodeClient[]>([]);
  const [client, setClient] = useState("");
  const [evenement, setEvenement] = useState("");

  function genererCode() {
    return "KTA-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  function ajouterCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!client.trim() || !evenement.trim()) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const maintenant = new Date();
    const expiration = new Date();
    expiration.setDate(expiration.getDate() + 30);

    const nouveauCode: CodeClient = {
      id: Date.now(),
      client,
      evenement,
      code: genererCode(),
      dateCreation: maintenant.toLocaleDateString("fr-FR"),
      dateExpiration: expiration.toLocaleDateString("fr-FR"),
    };

    setCodes((anciens) => [...anciens, nouveauCode]);
    setClient("");
    setEvenement("");

    alert("Code d'accès créé avec succès !");
  }

  function supprimerCode(id: number) {
    if (confirm("Voulez-vous supprimer ce code ?")) {
      setCodes((anciens) => anciens.filter((item) => item.id !== id));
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
            Gestion des codes clients
          </h1>

          <p className="mt-3 text-gray-400">
            Créez des codes d'accès individuels pour vos clients.
          </p>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <h2 className="text-xl font-bold">Créer un code d'accès</h2>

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
                <span className="font-bold text-[#d9b568]">30 jours</span>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e]"
              >
                + Générer le code
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Codes générés</h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {codes.length} code(s)
              </span>
            </div>

            {codes.length === 0 ? (
              <p className="mt-6 rounded-xl bg-[#080e1c] p-8 text-center text-gray-400">
                Aucun code créé pour le moment.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {codes.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-[#080e1c] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                          Client
                        </p>

                        <h3 className="mt-1 font-bold">{item.client}</h3>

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
                          Créé le : {item.dateCreation}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Expire le : {item.dateExpiration}
                        </p>
                      </div>

                      <button
                        onClick={() => supprimerCode(item.id)}
                        className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-bold text-red-400 transition hover:bg-red-500/10"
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