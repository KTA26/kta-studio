const projets = [
  {
    numero: "01",
    categorie: "Photographie",
    titre: "Portraits et événements",
    description:
      "Des images qui valorisent les personnes et les moments importants.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85",
  },
  {
    numero: "02",
    categorie: "Audiovisuel",
    titre: "Production vidéo",
    description:
      "Des contenus vidéo pour raconter des histoires et partager des expériences.",
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=85",
  },
  {
    numero: "03",
    categorie: "Communication",
    titre: "Créations graphiques",
    description:
      "Des supports visuels pour développer l'identité des marques.",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    numero: "04",
    categorie: "Développement web",
    titre: "Projets numériques",
    description:
      "Des sites internet et des solutions numériques modernes.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
  },
  {
    numero: "05",
    categorie: "Événementiel",
    titre: "Couverture événementielle",
    description:
      "Des souvenirs photographiques et audiovisuels de vos événements.",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=85",
  },
  {
    numero: "06",
    categorie: "Créativité",
    titre: "Projets spéciaux",
    description:
      "Des idées originales transformées en réalisations concrètes.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function RealisationsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      {/* PRESENTATION */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-28 text-center">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d6ad60]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
            Notre portfolio
          </p>

          <h1 className="text-4xl font-black md:text-7xl">
            Nos <span className="text-[#d6ad60]">réalisations</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            Découvrez notre univers créatif et les différents domaines dans
            lesquels nous mettons notre savoir-faire au service de vos projets.
          </p>

          <div className="mx-auto mt-9 h-1 w-24 rounded-full bg-[#d6ad60]" />
        </div>
      </section>

      {/* PROJETS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14">
          <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Notre savoir-faire
          </p>

          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            Des idées, des images, des projets.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            Chaque projet représente une nouvelle occasion de créer, d'innover
            et de valoriser les ambitions de nos clients.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projets.map((projet) => (
            <article
              key={projet.numero}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111724] transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/60 hover:shadow-2xl hover:shadow-[#d6ad60]/5"
            >
              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${projet.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-transparent to-black/10" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm font-bold backdrop-blur-md">
                  {projet.numero}
                </span>

                <span className="absolute bottom-5 left-5 text-sm font-bold uppercase tracking-widest text-[#d6ad60]">
                  {projet.categorie}
                </span>
              </div>

              {/* INFORMATIONS */}
              <div className="p-7">
                <h3 className="text-xl font-bold transition duration-300 group-hover:text-[#d6ad60]">
                  {projet.titre}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {projet.description}
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-[#d6ad60] transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GALERIE */}
      <section className="border-y border-white/10 bg-[#0d111b] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Notre univers créatif
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              L'image au cœur de nos créations.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Nous préparons une galerie qui présentera progressivement les
              véritables photographies et vidéos réalisées par KTA STUDIO.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {projets.slice(0, 3).map((projet) => (
              <div
                key={projet.numero}
                className="group relative h-72 overflow-hidden rounded-2xl border border-white/10"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${projet.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <p className="text-sm text-[#d6ad60]">
                    {projet.categorie}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {projet.titre}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#d6ad60] px-6 py-24 text-center text-black">
        <p className="text-sm font-bold uppercase tracking-[4px]">
          Votre projet mérite le meilleur
        </p>

        <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black md:text-5xl">
          Votre projet pourrait être notre prochaine réalisation.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-black/70">
          Parlons de vos idées et construisons ensemble quelque chose
          d'exceptionnel.
        </p>

        <a
          href="https://wa.me/2250556916692"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-block rounded-full bg-[#080b12] px-9 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#182235] hover:shadow-xl"
        >
          Parlons de votre projet
        </a>
      </section>
    </main>
  );
}