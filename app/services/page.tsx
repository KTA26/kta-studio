const prestations = [
  {
    numero: "01",
    titre: "Photographie professionnelle",
    description:
      "Photographie de cérémonies, mariages, anniversaires, portraits, événements et séances professionnelles.",
    icone: "📸",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
  },
  {
    numero: "02",
    titre: "Production audiovisuelle",
    description:
      "Réalisation de clips, reportages, interviews, spots publicitaires et films institutionnels.",
    icone: "🎬",
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85",
  },
  {
    numero: "03",
    titre: "Communication digitale",
    description:
      "Création de contenus, gestion de réseaux sociaux, affiches publicitaires et stratégies de communication.",
    icone: "📢",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
  },
  {
    numero: "04",
    titre: "Développement web",
    description:
      "Création de sites internet, plateformes numériques et solutions adaptées aux entreprises.",
    icone: "💻",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  {
    numero: "05",
    titre: "Design graphique",
    description:
      "Conception de logos, affiches, flyers, cartes de visite et identités visuelles.",
    icone: "🎨",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=85",
  },
  {
    numero: "06",
    titre: "Couverture événementielle",
    description:
      "Couverture photo et vidéo de vos cérémonies, rencontres, conférences et événements.",
    icone: "🎥",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=85",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      {/* PRESENTATION */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-28 text-center">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d6ad60]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
            Notre expertise
          </p>

          <h1 className="text-4xl font-black md:text-7xl">
            Nos <span className="text-[#d6ad60]">services</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            Des solutions créatives et numériques pour accompagner vos idées,
            valoriser vos projets et donner vie à vos ambitions.
          </p>

          <div className="mx-auto mt-9 h-1 w-24 rounded-full bg-[#d6ad60]" />
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Ce que nous faisons
          </p>

          <h2 className="text-3xl font-black md:text-4xl">
            Nos domaines d'intervention
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Découvrez nos différentes compétences et les solutions que nous
            proposons pour concrétiser vos projets.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {prestations.map((service) => (
            <article
              key={service.numero}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111724] transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/60 hover:shadow-2xl hover:shadow-[#d6ad60]/5"
            >
              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-black/10 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm font-bold backdrop-blur-md">
                  {service.numero}
                </div>

                <div className="absolute bottom-5 right-5 text-4xl">
                  {service.icone}
                </div>
              </div>

              {/* TEXTE */}
              <div className="p-7">
                <h2 className="text-xl font-bold transition duration-300 group-hover:text-[#d6ad60]">
                  {service.titre}
                </h2>

                <p className="mt-4 min-h-20 leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#d6ad60] transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}
      <section className="border-y border-white/10 bg-[#0d111b] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Notre engagement
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              Pourquoi choisir KTA STUDIO ?
            </h2>
          </div>

          <div className="grid gap-8 text-center md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#111724] p-8 transition duration-300 hover:border-[#d6ad60]/50">
              <p className="text-4xl">✨</p>
              <h3 className="mt-5 text-xl font-bold">Créativité</h3>
              <p className="mt-3 leading-7 text-gray-400">
                Des idées originales pour valoriser votre image et vos projets.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111724] p-8 transition duration-300 hover:border-[#d6ad60]/50">
              <p className="text-4xl">🎯</p>
              <h3 className="mt-5 text-xl font-bold">Professionnalisme</h3>
              <p className="mt-3 leading-7 text-gray-400">
                Une équipe engagée pour vous accompagner avec sérieux.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111724] p-8 transition duration-300 hover:border-[#d6ad60]/50">
              <p className="text-4xl">🚀</p>
              <h3 className="mt-5 text-xl font-bold">Innovation</h3>
              <p className="mt-3 leading-7 text-gray-400">
                Des solutions modernes adaptées à vos besoins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="relative overflow-hidden bg-[#d6ad60] px-6 py-24 text-center text-black">
        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[4px]">
            Donnons vie à vos idées
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Vous avez un projet ?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-black/70">
            Confiez-nous vos idées. Notre équipe est prête à vous accompagner
            dans la réalisation de vos ambitions.
          </p>

          <a
            href="https://wa.me/2250556916692"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-[#080b12] px-9 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#182235] hover:shadow-xl"
          >
            Contactez-nous sur WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}