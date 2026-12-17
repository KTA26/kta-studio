import Reveal from "@/components/Reveal";

const projets = [
  {
    numero: "01",
    titre: "Projets audiovisuels",
    description:
      "Création de vidéos, documentaires, reportages et productions audiovisuelles.",
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85",
    categorie: "AUDIOVISUEL",
  },
  {
    numero: "02",
    titre: "Projets photographiques",
    description:
      "Photographie professionnelle, portraits, événements et séances photo.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    categorie: "PHOTOGRAPHIE",
  },
  {
    numero: "03",
    titre: "Projets numériques",
    description:
      "Création de sites web, applications et solutions informatiques.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    categorie: "TECHNOLOGIE",
  },
  {
    numero: "04",
    titre: "Projets de communication",
    description:
      "Identité visuelle, stratégie digitale et accompagnement des organisations.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    categorie: "COMMUNICATION",
  },
];

export default function ProjetsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-white">

      {/* PRÉSENTATION */}

      <section className="relative overflow-hidden border-b border-[#d6ad60]/20 bg-gradient-to-r from-[#06142c]/65 via-[#0b1d39]/40 to-transparent px-6 py-28 md:py-36">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-[120px] kta-float" />

        <Reveal className="relative mx-auto max-w-7xl">

          <p className="mb-6 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60] kta-shine">
            Notre vision en action
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Des idées qui deviennent
            <span className="block bg-gradient-to-r from-[#f4d797] to-[#d6ad60] bg-clip-text text-transparent">
              des projets.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
            Chaque projet est une nouvelle occasion de créer, d'innover et de
            mettre notre savoir-faire au service de vos ambitions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#nos-projets"
              className="kta-button rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-8 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Découvrir nos domaines →
            </a>

            <a
              href="/contact"
              className="kta-button rounded-full border border-[#d6ad60]/40 bg-[#07162d]/50 px-8 py-4 font-bold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-[#d6ad60] hover:text-[#f4d797]"
            >
              Nous contacter
            </a>

          </div>
        </Reveal>
      </section>

      {/* LES PROJETS */}

      <section id="nos-projets" className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-14">

            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Nos domaines d'intervention
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              Nos domaines de{" "}
              <span className="text-[#d6ad60]">projets.</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-gray-300">
              Découvrez les différents domaines dans lesquels nous mettons
              notre créativité et notre expertise à votre service.
            </p>

          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">

            {projets.map((projet, index) => (
              <Reveal key={projet.numero} delay={index * 150}>

                <article className="group kta-card h-full overflow-hidden rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-b from-[#102344]/90 to-[#080d19]/90 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/70 hover:shadow-2xl hover:shadow-[#d6ad60]/10">

                  {/* IMAGE */}

                  <div className="relative h-64 overflow-hidden kta-zoom">

                    <img
                      src={projet.image}
                      alt={projet.titre}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/90 via-black/20 to-transparent" />

                    <span className="absolute left-6 top-6 rounded-full border border-[#d6ad60]/50 bg-[#080b12]/70 px-4 py-2 text-xs font-bold tracking-widest text-[#f4d797] backdrop-blur-md">
                      {projet.categorie}
                    </span>

                    <span className="absolute bottom-5 right-6 text-5xl font-black text-white/50">
                      {projet.numero}
                    </span>

                  </div>

                  {/* INFORMATIONS */}

                  <div className="p-8">

                    <h3 className="text-2xl font-bold transition duration-300 group-hover:text-[#f4d797]">
                      {projet.titre}
                    </h3>

                    <p className="mt-4 leading-8 text-gray-300">
                      {projet.description}
                    </p>

                    <div className="mt-7 h-1 w-16 rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] transition-all duration-500 group-hover:w-full" />

                  </div>

                </article>

              </Reveal>
            ))}

          </div>
        </div>
      </section>

      {/* NOTRE ENGAGEMENT */}

      <section className="border-y border-[#3d73b7]/30 bg-[#061329]/65 px-6 py-24 backdrop-blur-sm">

        <Reveal className="mx-auto max-w-5xl">

          <div className="relative overflow-hidden rounded-3xl border border-[#d6ad60]/30 bg-gradient-to-br from-[#102c55]/95 via-[#101a30]/90 to-[#080b12]/95 p-10 text-center shadow-2xl shadow-black/20 backdrop-blur-lg transition duration-500 hover:border-[#d6ad60]/60 md:p-16">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad60]/10 blur-3xl" />

            <div className="relative">

              <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
                Ensemble, allons plus loin
              </p>

              <h2 className="text-3xl font-black md:text-5xl">
                Vous avez une idée ?
                <span className="mt-2 block text-[#d6ad60]">
                  Donnons-lui vie.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
                Vous avez un projet audiovisuel, photographique, numérique ou de
                communication ? Notre équipe est prête à vous accompagner.
              </p>

              <a
                href="https://wa.me/2250556916692"
                target="_blank"
                rel="noopener noreferrer"
                className="kta-button mt-9 inline-block rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-9 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Présenter mon projet →
              </a>

            </div>
          </div>

        </Reveal>
      </section>

      {/* PIED DE PAGE */}

      <Reveal>
        <footer className="border-t border-white/10 bg-[#061329]/40 px-6 py-10 text-center backdrop-blur-sm">

          <p className="text-sm text-gray-300">
            © 2026 KTA STUDIO GROUPE DALOA. Tous droits réservés.
          </p>

          <p className="mt-3 text-xs tracking-[4px] text-[#d6ad60]">
            CAPTURER • COMMUNIQUER • CODER
          </p>

        </footer>
      </Reveal>

    </main>
  );
}