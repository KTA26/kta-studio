import Link from "next/link";
import Reveal from "@/components/Reveal";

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
    numero: "01",
  },
  {
    titre: "Gestion des événements",
    description: "Créer et organiser les événements photographiques et vidéo.",
    icone: "📸",
    lien: "/admin/evenements",
    numero: "02",
  },
  {
    titre: "Médiathèque",
    description: "Organiser les photos et vidéos des différentes prestations.",
    icone: "🎞️",
    lien: "/admin/medias",
    numero: "03",
  },
  {
    titre: "Codes d'accès",
    description: "Créer et gérer les accès privés des clients.",
    icone: "🔐",
    lien: "/admin/codes",
    numero: "04",
  },
];

export default function AdminPage() {
  return (
    <main className="kta-background min-h-screen !bg-transparent overflow-hidden px-5 py-12 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <Reveal>
          <div className="relative mb-12 overflow-hidden rounded-3xl border border-[#d6ad60]/30 bg-[#08152b]/65 p-8 shadow-2xl backdrop-blur-md md:p-12">

            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6ad60]/10 blur-[100px]" />
            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

            <div className="relative flex flex-wrap items-center justify-between gap-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
                  KTA STUDIO GROUPE DALOA
                </p>

                <h1 className="mt-5 text-4xl font-black md:text-6xl">
                  Tableau de bord
                  <span className="kta-shine mt-2 block">
                    Administration.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl leading-8 text-gray-300">
                  Bienvenue dans votre espace de gestion. Pilotez les activités,
                  les clients et les ressources de votre studio depuis un seul
                  espace.
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  <span className="text-xs font-bold uppercase tracking-[3px] text-gray-300">
                    Espace administration
                  </span>
                </div>
              </div>

              <Link
                href="/"
                className="kta-button rounded-full border border-[#d6ad60]/50 bg-black/20 px-7 py-4 text-sm font-bold text-[#d6ad60] transition hover:bg-[#d6ad60] hover:text-black"
              >
                ← Retour au site
              </Link>
            </div>
          </div>
        </Reveal>

        <section>
          <Reveal>
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[4px] text-[#d6ad60]">
                Vue d'ensemble
              </p>

              <h2 className="mt-3 text-2xl font-black md:text-3xl">
                Activité du studio
              </h2>

              <p className="mt-2 text-gray-300">
                Retrouvez ici les principaux indicateurs de votre activité.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {statistiques.map((stat, index) => (
              <Reveal key={stat.titre} delay={index * 100}>
                <article className="kta-card group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-[#08152b]/65 p-6 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#d6ad60]/60 hover:shadow-xl hover:shadow-[#d6ad60]/10">

                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#d6ad60]/5 blur-2xl transition group-hover:bg-[#d6ad60]/15" />

                  <div className="relative flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-300">
                      {stat.titre}
                    </p>
                    <span className="text-3xl transition duration-500 group-hover:scale-125">
                      {stat.icone}
                    </span>
                  </div>

                  <p className="relative mt-7 text-5xl font-black text-[#d6ad60] gold-glow">
                    {stat.valeur}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-[#d6ad60] transition-all duration-700 group-hover:w-full" />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Reveal>
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[4px] text-[#d6ad60]">
                Centre de contrôle
              </p>

              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Gestion du studio
              </h2>

              <p className="mt-3 max-w-2xl leading-8 text-gray-300">
                Accédez rapidement aux différents outils pour administrer
                KTA STUDIO GROUPE DALOA.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {modules.map((module, index) => (
              <Reveal key={module.titre} delay={index * 120}>
                <Link
                  href={module.lien}
                  className="kta-card group relative block h-full overflow-hidden rounded-3xl border border-white/15 bg-[#08152b]/70 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#d6ad60]/60 hover:shadow-2xl hover:shadow-[#d6ad60]/10 md:p-10"
                >
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/5 blur-[80px] transition duration-700 group-hover:bg-[#d6ad60]/10" />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6ad60]/30 bg-[#d6ad60]/10 text-3xl transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                      {module.icone}
                    </div>

                    <span className="text-4xl font-black text-white/20 transition duration-500 group-hover:text-[#d6ad60]/50">
                      {module.numero}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="mt-8 text-2xl font-black transition duration-300 group-hover:text-[#d6ad60]">
                      {module.titre}
                    </h3>

                    <p className="mt-4 max-w-md leading-8 text-gray-300">
                      {module.description}
                    </p>

                    <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#d6ad60]/40 px-6 py-3 text-sm font-bold text-[#d6ad60] transition duration-300 group-hover:bg-[#d6ad60] group-hover:text-black">
                      Ouvrir le module
                      <span className="transition-transform duration-300 group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <footer className="mt-16 border-t border-[#d6ad60]/30 py-8 text-center">
            <p className="text-sm text-gray-300">
              © 2026 KTA STUDIO GROUPE DALOA — Administration
            </p>

            <p className="mt-4 text-xs font-bold tracking-[4px] text-[#d6ad60] gold-glow">
              CAPTURER • COMMUNIQUER • CODER
            </p>
          </footer>
        </Reveal>

      </div>
    </main>
  );
}