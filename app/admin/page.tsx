"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Client = {
  id: number;
  nom: string;
  telephone: string;
  evenement: string;
  statut: string;
  created_at: string;
};

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [evenement, setEvenement] = useState("");
  const [chargement, setChargement] = useState(true);
  const [enregistrement, setEnregistrement] = useState(false);
  const [message, setMessage] = useState("");

  // Charger les clients depuis notre API sécurisée
  useEffect(() => {
    async function chargerClients() {
      try {
        const response = await fetch("/api/clients", {
          method: "GET",
          cache: "no-store",
        });

        const resultat = await response.json();

        if (!response.ok) {
          setMessage(resultat.error || "Accès refusé.");
          return;
        }

        setClients(resultat.clients ?? []);
      } catch {
        setMessage("Impossible de contacter le serveur.");
      } finally {
        setChargement(false);
      }
    }

    chargerClients();
  }, []);

  // Ajouter un client
  async function ajouterClient(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!nom.trim() || !telephone.trim() || !evenement.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    setEnregistrement(true);

    try {
      const response = await fetch("/api/clients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nom: nom.trim(),
          telephone: telephone.trim(),
          evenement,
        }),
      });

      const resultat = await response.json();

      if (!response.ok) {
        setMessage(resultat.error || "Erreur d'enregistrement.");
        return;
      }

      setClients((anciens) => [resultat.client, ...anciens]);

      setNom("");
      setTelephone("");
      setEvenement("");

      setMessage("Client enregistré avec succès !");
    } catch {
      setMessage("Impossible de contacter le serveur.");
    } finally {
      setEnregistrement(false);
    }
  }

  // Supprimer un client
  async function supprimerClient(id: number) {
    const confirmation = confirm("Voulez-vous supprimer ce client ?");

    if (!confirmation) return;

    try {
      const response = await fetch("/api/clients", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const resultat = await response.json();

      if (!response.ok) {
        setMessage(resultat.error || "Erreur de suppression.");
        return;
      }

      setClients((anciens) =>
        anciens.filter((client) => client.id !== id)
      );

      setMessage("Client supprimé avec succès.");
    } catch {
      setMessage("Impossible de contacter le serveur.");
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
            Gestion des clients
          </h1>

          <p className="mt-3 text-gray-400">
            Enregistrer et suivre les clients du studio.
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
              Ajouter un client
            </h2>

            <form onSubmit={ajouterClient} className="mt-6 space-y-5">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Nom complet
                </label>

                <input
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Nom du client"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 text-white outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Téléphone
                </label>

                <input
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  placeholder="Numéro de téléphone"
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 text-white outline-none focus:border-[#d9b568]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Type de prestation
                </label>

                <select
                  value={evenement}
                  onChange={(e) => setEvenement(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#080e1c] px-4 py-3 text-white outline-none focus:border-[#d9b568]"
                >
                  <option value="">Choisir une prestation</option>
                  <option value="Mariage">Mariage</option>
                  <option value="Anniversaire">Anniversaire</option>
                  <option value="Baptême">Baptême</option>
                  <option value="Photographie">Photographie</option>
                  <option value="Vidéo">Production vidéo</option>
                  <option value="Communication">Communication</option>
                  <option value="Autre">Autre prestation</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={enregistrement}
                className="w-full rounded-xl bg-[#d9b568] px-5 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {enregistrement
                  ? "Enregistrement..."
                  : "+ Enregistrer le client"}
              </button>

            </form>
          </div>

          {/* LISTE DES CLIENTS */}
          <div className="rounded-3xl border border-white/10 bg-[#111a2b] p-7">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold">
                Liste des clients
              </h2>

              <span className="rounded-full bg-[#d9b568]/15 px-4 py-2 text-sm font-bold text-[#d9b568]">
                {clients.length} client(s)
              </span>

            </div>

            <div className="mt-6 space-y-4">

              {chargement ? (
                <p className="rounded-xl bg-[#080e1c] p-6 text-center text-gray-400">
                  Chargement des clients...
                </p>
              ) : clients.length === 0 ? (
                <p className="rounded-xl bg-[#080e1c] p-6 text-center text-gray-400">
                  Aucun client enregistré pour le moment.
                </p>
              ) : (
                clients.map((client) => (
                  <article
                    key={client.id}
                    className="rounded-2xl border border-white/10 bg-[#080e1c] p-5"
                  >

                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div>
                        <h3 className="font-bold">
                          {client.nom}
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                          {client.telephone}
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                          Prestation : {client.evenement}
                        </p>

                        <span className="mt-3 inline-block rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-400">
                          {client.statut}
                        </span>
                      </div>

                      <button
                        onClick={() => supprimerClient(client.id)}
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