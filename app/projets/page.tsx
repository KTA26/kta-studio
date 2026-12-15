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
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* Présentation */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
            Notre vision en action
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Des idées qui deviennent
            <span className="block text-[#d6ad60]">des projets.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Chaque projet est une nouvelle occasion de créer, d'innover et de
            mettre notre savoir-faire au service de vos ambitions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#nos-projets"
              className="rounded-full bg-[#d6ad60] px-8 py-4 font-bold text-black transition hover:bg-[#efca83]"
            >
              Découvrir nos domaines
            </a>

            <a
              href="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-[#d6ad60] hover:text-[#d6ad60]"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* Les projets */}
      <section id="nos-projets" className="bg-[#0d111b] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Nos domaines d'intervention
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              Nos domaines de <span className="text-[#d6ad60]">projets.</span>
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-gray-400">
              Découvrez les différents domaines dans lesquels nous mettons
              notre créativité et notre expertise à votre service.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {projets.map((projet) => (
              <article
                key={projet.numero}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111724] transition duration-500 hover:-translate-y-2 hover:border-[#d6ad60]/60"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={projet.image}
                    alt={projet.titre}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-black/20 to-transparent" />

                  <span className="absolute left-6 top-6 rounded-full border border-[#d6ad60]/50 bg-black/50 px-4 py-2 text-xs font-bold tracking-widest text-[#d6ad60]">
                    {projet.categorie}
                  </span>

                  <span className="absolute bottom-5 right-6 text-5xl font-black text-white/40">
                    {projet.numero}
                  </span>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold transition group-hover:text-[#d6ad60]">
                    {projet.titre}
                  </h3>

                  <p className="mt-4 leading-8 text-gray-400">
                    {projet.description}
                  </p>

                  <div className="mt-7 h-1 w-16 bg-[#d6ad60] transition-all duration-500 group-hover:w-28" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Notre engagement */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#d6ad60]/20 bg-gradient-to-br from-[#151c2a] to-[#0d111b] p-10 text-center md:p-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Ensemble, allons plus loin
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            Vous avez une idée ?
            <span className="mt-2 block text-[#d6ad60]">
              Donnons-lui vie.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Vous avez un projet audiovisuel, photographique, numérique ou de
            communication ? Notre équipe est prête à vous accompagner.
          </p>

          <a
            href="https://wa.me/2250556916692"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-[#d6ad60] px-9 py-4 font-bold text-black transition hover:bg-[#efca83]"
          >
            Présenter mon projet →
          </a>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="border-t border-white/10 px-6 py-10 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} KTA STUDIO GROUPE DALOA. Tous droits réservés.
        </p>

        <p className="mt-3 text-xs tracking-[4px] text-[#d6ad60]">
          CAPTURER • COMMUNIQUER • CODER
        </p>
      </footer>
    </main>
  );
}