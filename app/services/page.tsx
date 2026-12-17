import Reveal from "@/components/Reveal";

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
    <main className="min-h-screen overflow-hidden bg-transparent text-white">

      {/* PRESENTATION */}

      <section className="relative overflow-hidden border-b border-[#d6ad60]/20 bg-gradient-to-r from-[#06142c]/65 via-[#0b1d39]/40 to-transparent px-6 py-28 text-center">

        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#d6ad60]/10 blur-[120px] kta-float" />

        <Reveal className="relative mx-auto max-w-4xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60] kta-shine">
            Notre expertise
          </p>

          <h1 className="text-4xl font-black md:text-7xl">
            Nos{" "}
            <span className="bg-gradient-to-r from-[#f4d797] to-[#d6ad60] bg-clip-text text-transparent">
              services
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-200">
            Des solutions créatives et numériques pour accompagner vos idées,
            valoriser vos projets et donner vie à vos ambitions.
          </p>

          <div className="mx-auto mt-9 h-1 w-24 rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] kta-shine" />
        </Reveal>
      </section>

      {/* PRESTATIONS */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <Reveal className="mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Ce que nous faisons
          </p>

          <h2 className="text-3xl font-black md:text-4xl">
            Nos domaines d'intervention
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-300">
            Découvrez nos différentes compétences et les solutions que nous
            proposons pour concrétiser vos projets.
          </p>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {prestations.map((service, index) => (
            <Reveal key={service.numero} delay={(index % 3) * 140}>
              <article className="group kta-card h-full overflow-hidden rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-b from-[#102344]/90 to-[#080d19]/90 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/70 hover:shadow-2xl hover:shadow-[#d6ad60]/10">

                {/* IMAGE */}

                <div className="relative h-56 overflow-hidden kta-zoom">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${service.image}')`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/90 via-black/10 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full border border-[#d6ad60]/40 bg-[#080b12]/60 px-4 py-2 text-sm font-bold text-[#f4d797] backdrop-blur-md">
                    {service.numero}
                  </div>

                  <div className="absolute bottom-5 right-5 text-4xl transition duration-500 group-hover:scale-125 group-hover:-rotate-12">
                    {service.icone}
                  </div>
                </div>

                {/* TEXTE */}

                <div className="p-7">
                  <h2 className="text-xl font-bold transition duration-300 group-hover:text-[#f4d797]">
                    {service.titre}
                  </h2>

                  <p className="mt-4 min-h-20 leading-7 text-gray-300">
                    {service.description}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] transition-all duration-500 group-hover:w-full" />
                </div>

              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}

      <section className="border-y border-[#3d73b7]/30 bg-[#061329]/65 px-6 py-20 backdrop-blur-sm">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-12 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Notre engagement
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              Pourquoi choisir KTA STUDIO ?
            </h2>
          </Reveal>

          <div className="grid gap-8 text-center md:grid-cols-3">
            {[
              {
                icone: "✨",
                titre: "Créativité",
                description:
                  "Des idées originales pour valoriser votre image et vos projets.",
              },
              {
                icone: "🎯",
                titre: "Professionnalisme",
                description:
                  "Une équipe engagée pour vous accompagner avec sérieux.",
              },
              {
                icone: "🚀",
                titre: "Innovation",
                description:
                  "Des solutions modernes adaptées à vos besoins.",
              },
            ].map((engagement, index) => (
              <Reveal key={engagement.titre} delay={index * 150}>
                <div className="group kta-card h-full rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-br from-[#102344]/90 to-[#080d19]/90 p-8 shadow-lg shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-[#d6ad60]/60 hover:shadow-xl hover:shadow-[#d6ad60]/10">

                  <p className="text-4xl transition duration-500 group-hover:scale-125">
                    {engagement.icone}
                  </p>

                  <h3 className="mt-5 text-xl font-bold transition duration-300 group-hover:text-[#f4d797]">
                    {engagement.titre}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-300">
                    {engagement.description}
                  </p>

                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT */}

      <section className="relative overflow-hidden border-t border-[#d6ad60]/30 bg-gradient-to-br from-[#102c55]/95 via-[#0b1b35]/95 to-[#080b12]/95 px-6 py-24 text-center">

        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-[#d6ad60]/20 kta-rotate" />

        <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border border-[#3d73b7]/30 kta-rotate" />

        <Reveal className="relative mx-auto max-w-4xl">

          <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Donnons vie à vos idées
          </p>

          <h2 className="mt-5 text-4xl font-black text-white md:text-5xl">
            Vous avez un projet ?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
            Confiez-nous vos idées. Notre équipe est prête à vous accompagner
            dans la réalisation de vos ambitions.
          </p>

          <a
            href="https://wa.me/2250556916692"
            target="_blank"
            rel="noopener noreferrer"
            className="kta-button mt-9 inline-block rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-9 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Contactez-nous sur WhatsApp →
          </a>

        </Reveal>
      </section>

    </main>
  );
}