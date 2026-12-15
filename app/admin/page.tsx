import Link from "next/link";

const statistiques = [
  { titre: "Clients", valeur: "00", icone: "👥" },
  { titre: "Événements", valeur: "00", icone: "🎬" },
  { titre: "Projets", valeur: "00", icone: "📁" },
  { titre: "Codes actifs", valeur: "00", icone: "🔐" },
];

const modules = [
  {
    titre: "Gestion des clients",
    description: "Ajouter, consulter et gérer les clients du studio.",
    icone: "👥",
    lien: "/admin/clients",
  },
  {
    titre: "Gestion des événements",
    description: "Créer et organiser les événements photographiques et vidéo.",
    icone: "📸",
    lien: "/admin/evenements",
  },
  {
    titre: "Médiathèque",
    description: "Organiser les photos et vidéos des différentes prestations.",
    icone: "🎞️",
    lien: "/admin/medias",
  },
  {
    titre: "Codes d'accès",
    description: "Créer et gérer les accès privés des clients.",
    icone: "🔐",
    lien: "/admin/codes",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#070b16] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d9b568]">
              KTA STUDIO GROUPE DALOA
            </p>

            <h1 className="mt-3 text-3xl font-black md:text-4xl">
              Tableau de bord
            </h1>

            <p className="mt-2 text-gray-400">
              Espace de gestion et d'administration du studio.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-full border border-[#d9b568]/50 px-6 py-3 text-sm font-bold text-[#d9b568] transition hover:bg-[#d9b568] hover:text-black"
          >
            Retour au site
          </Link>
        </div>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statistiques.map((stat) => (
            <article
              key={stat.titre}
              className="rounded-2xl border border-white/10 bg-[#111a2b] p-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.titre}</p>
                <span className="text-2xl">{stat.icone}</span>
              </div>

              <p className="mt-5 text-4xl font-black text-[#d9b568]">
                {stat.valeur}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9b568]">
              Administration
            </p>

            <h2 className="mt-2 text-2xl font-black">
              Gestion du studio
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {modules.map((module) => (
              <Link
                key={module.titre}
                href={module.lien}
                className="group block rounded-2xl border border-white/10 bg-[#111a2b] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#d9b568]/60 hover:shadow-xl hover:shadow-[#d9b568]/5"
              >
                <span className="text-4xl">{module.icone}</span>

                <h3 className="mt-5 text-xl font-bold transition group-hover:text-[#d9b568]">
                  {module.titre}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {module.description}
                </p>

                <div className="mt-5 inline-flex rounded-full border border-[#d9b568]/30 px-4 py-2 text-xs font-bold text-[#d9b568] transition group-hover:bg-[#d9b568] group-hover:text-black">
                  Ouvrir le module →
                </div>
              </Link>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © 2026 KTA STUDIO GROUPE DALOA — Administration
        </footer>

      </div>
    </main>
  );
}