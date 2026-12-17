"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Evenement = {
  id: number;
  nom: string;
  client: string;
  type: string;
  date: string;
  lieu: string;
  statut: string;
  created_at: string;
};

export default function EvenementsPage() {
  const [evenements, setEvenements] = useState<Evenement[]>([]);

  const [nom, setNom] = useState("");
  const [client, setClient] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [lieu, setLieu] = useState("");

  const [chargement, setChargement] = useState(true);
  const [enregistrement, setEnregistrement] = useState(false);
  const [message, setMessage] = useState("");

  // Charger les événements
  useEffect(() => {
    async function chargerEvenements() {
      try {
        const reponse = await fetch("/api/evenements", {
          method: "GET",
          cache: "no-store",
        });

        const resultat = await reponse.json();

        if (!reponse.ok) {
          throw new Error(resultat.error || "Erreur de chargement.");
        }

        setEvenements(resultat.evenements ?? []);
      } catch (erreur) {
        setMessage(
          erreur instanceof Error
            ? erreur.message
            : "Impossible de charger les événements."
        );
      } finally {
        setChargement(false);
      }
    }

    chargerEvenements();
  }, []);

  // Ajouter un événement
  async function ajouterEvenement(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!nom.trim() || !client.trim() || !type || !date || !lieu.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    setEnregistrement(true);

    try {
      const reponse = await fetch("/api/evenements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nom,
          client,
          type,
          date,
          lieu,
        }),
      });

      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.error || "Erreur d'enregistrement.");
      }

      setEvenements((anciens) => [
        resultat.evenement,
        ...anciens,
      ]);

      setNom("");
      setClient("");
      setType("");
      setDate("");
      setLieu("");

      setMessage("Événement enregistré avec succès !");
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

  // Supprimer un événement
  async function supprimerEvenement(id: number) {
    if (!confirm("Voulez-vous supprimer cet événement ?")) {
      return;
    }

    setMessage("");

    try {
      const reponse = await fetch("/api/evenements", {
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

      setEvenements((anciens) =>
        anciens.filter((event) => event.id !== id)
      );

      setMessage("Événement supprimé avec succès.");
    } catch (erreur) {
      setMessage(
        erreur instanceof Error
          ? erreur.message
          : "Impossible de supprimer cet événement."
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
            Gestion des événements
          </h1>

          <p className="mt-3 text-gray-400">
            Organisez et suivez les prestations du studio.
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
              Nouvel événement
            </h2>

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
                disabled={enregistrement}
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e] disabled:opacity-50"
              >
                {enregistrement
                  ? "Enregistrement..."
                  : "+ Enregistrer l'événement"}
              </button>

            </form>
          </div>

          {/* LISTE DES ÉVÉNEMENTS */}
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold">
                Événements enregistrés
              </h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {evenements.length} événement(s)
              </span>

            </div>

            <div className="mt-6 space-y-4">

              {chargement ? (
                <p className="rounded-xl bg-[#080e1c] p-6 text-center text-gray-400">
                  Chargement des événements...
                </p>
              ) : evenements.length === 0 ? (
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
                        <h3 className="font-bold">
                          {event.nom}
                        </h3>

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