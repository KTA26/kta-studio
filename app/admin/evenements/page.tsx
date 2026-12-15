"use client";

import Link from "next/link";
import { useState } from "react";

type Evenement = {
  id: number;
  nom: string;
  client: string;
  type: string;
  date: string;
  lieu: string;
  statut: string;
};

export default function EvenementsPage() {
  const [evenements, setEvenements] = useState<Evenement[]>([]);

  const [nom, setNom] = useState("");
  const [client, setClient] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [lieu, setLieu] = useState("");

  function ajouterEvenement(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!nom.trim() || !client.trim() || !type || !date || !lieu.trim()) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const nouvelEvenement: Evenement = {
      id: Date.now(),
      nom,
      client,
      type,
      date,
      lieu,
      statut: "Planifié",
    };

    setEvenements([...evenements, nouvelEvenement]);

    setNom("");
    setClient("");
    setType("");
    setDate("");
    setLieu("");
  }

  function supprimerEvenement(id: number) {
    if (confirm("Voulez-vous supprimer cet événement ?")) {
      setEvenements(evenements.filter((event) => event.id !== id));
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
            Gestion des événements
          </h1>
          <p className="mt-3 text-gray-400">
            Organisez et suivez les prestations du studio.
          </p>
        </div>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <h2 className="text-xl font-bold">Nouvel événement</h2>

            <form onSubmit={ajouterEvenement} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Nom de l'événement
                </label>
                <input
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Exemple : Mariage de M. et Mme..."
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Nom du client
                </label>
                <input
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="Nom du client"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Type de prestation
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                >
                  <option value="">Choisir une prestation</option>
                  <option value="Mariage">Mariage</option>
                  <option value="Anniversaire">Anniversaire</option>
                  <option value="Baptême">Baptême</option>
                  <option value="Photographie">Photographie</option>
                  <option value="Production vidéo">Production vidéo</option>
                  <option value="Communication">Communication</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Date de l'événement
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Lieu
                </label>
                <input
                  value={lieu}
                  onChange={(e) => setLieu(e.target.value)}
                  placeholder="Lieu de l'événement"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 outline-none focus:border-[#d9b568]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e]"
              >
                + Enregistrer l'événement
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Événements enregistrés</h2>
              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {evenements.length} événement(s)
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {evenements.length === 0 ? (
                <p className="rounded-xl bg-[#080e1c] p-6 text-center text-gray-400">
                  Aucun événement enregistré pour le moment.
                </p>
              ) : (
                evenements.map((event) => (
                  <article
                    key={event.id}
                    className="rounded-2xl border border-white/10 bg-[#080e1c] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold">{event.nom}</h3>
                        <p className="mt-2 text-sm text-gray-400">
                          Client : {event.client}
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          Prestation : {event.type}
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          Date : {event.date}
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          Lieu : {event.lieu}
                        </p>
                        <span className="mt-3 inline-block rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-400">
                          {event.statut}
                        </span>
                      </div>

                      <button
                        onClick={() => supprimerEvenement(event.id)}
                        className="rounded-lg border border-red-500/30 px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-500/10"
                      >
                        Supprimer
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}