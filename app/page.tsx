const services = [
  {
    number: "01",
    title: "Photographie professionnelle",
    description: "Portraits, cérémonies, événements et séances photographiques.",
    icon: "📸",
  },
  {
    number: "02",
    title: "Production audiovisuelle",
    description: "Création de vidéos, reportages et productions audiovisuelles.",
    icon: "🎬",
  },
  {
    number: "03",
    title: "Réalisation et montage vidéo",
    description: "Des montages créatifs pour valoriser vos images et vos histoires.",
    icon: "🎥",
  },
  {
    number: "04",
    title: "Développement web et applications",
    description: "Création de sites web et de solutions numériques modernes.",
    icon: "💻",
  },
  {
    number: "05",
    title: "Communication digitale et publicité",
    description: "Identité visuelle, visibilité et communication de vos activités.",
    icon: "📢",
  },
  {
    number: "06",
    title: "Couverture événementielle",
    description: "Immortalisation de vos cérémonies et événements importants.",
    icon: "🎉",
  },
];

const realisations = [
  {
    title: "Photographie",
    category: "Capturer les meilleurs instants",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Production audiovisuelle",
    category: "Raconter vos histoires en images",
    image:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Création numérique",
    category: "Donner vie à vos idées",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
];

const reseaux = [
  {
    nom: "Facebook",
    lien: "https://www.facebook.com/profile.php?id=61597185726280",
  },
  {
    nom: "TikTok",
    lien: "https://www.tiktok.com/@ktastudiogroupedaloa",
  },
  {
    nom: "Chaîne WhatsApp",
    lien: "https://whatsapp.com/channel/0029Vb93eNC6hENrzvDrRD2C",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">

      {/* ACCUEIL */}
      <section
        id="accueil"
        className="relative flex min-h-[720px] items-center overflow-hidden"
      >
        <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">

          {/* Texte principal */}
          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-[5px] text-[#d6ad60]">
              Bienvenue chez KTA STUDIO
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Capturer.
              <br />
              Communiquer.
              <br />
              <span className="text-[#d6ad60]">Coder.</span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-gray-400">
              KTA STUDIO GROUPE DALOA vous accompagne dans vos projets de
              photographie, de production audiovisuelle, de communication
              digitale et de développement numérique.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/services"
                className="rounded-full bg-[#d6ad60] px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-[#efca83]"
              >
                Découvrir nos services →
              </a>

              <a
                href="/realisations"
                className="rounded-full border border-white/30 px-7 py-4 font-semibold transition hover:border-[#d6ad60] hover:text-[#d6ad60]"
              >
                Voir nos réalisations
              </a>
            </div>

            <a
              href="/espace-client"
              className="mt-5 inline-block text-sm font-semibold text-[#d6ad60] transition hover:text-white"
            >
              🔐 Accéder à mon espace client →
            </a>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-black text-[#d6ad60]">06</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-500">
                  Domaines de services
                </p>
              </div>

              <div>
                <p className="text-3xl font-black text-[#d6ad60]">KTA</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-500">
                  Studio créatif
                </p>
              </div>

              <div>
                <p className="text-3xl font-black text-[#d6ad60]">DALOA</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-500">
                  Côte d'Ivoire
                </p>
              </div>
            </div>
          </div>

          {/* Image principale */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[35px] bg-[#d6ad60]/20 blur-2xl" />

            <div
              className="relative min-h-[430px] overflow-hidden rounded-[30px] border border-[#d6ad60]/30 bg-cover bg-center shadow-2xl shadow-black/50 transition duration-700 hover:scale-[1.02]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=90')",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/20 to-transparent" />

              <div className="absolute bottom-0 left-0 w-full p-8">
                <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
                  KTA STUDIO GROUPE
                </p>

                <h2 className="mt-3 text-3xl font-black md:text-4xl">
                  L'excellence en création.
                </h2>

                <p className="mt-3 text-sm text-gray-300">
                  Capturer • Communiquer • Coder
                </p>
              </div>

              <div className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/40 px-5 py-3 text-xs font-bold tracking-widest backdrop-blur-md">
                DALOA • CI
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 rounded-2xl border border-[#d6ad60]/30 bg-[#111724] p-5 shadow-xl md:-left-10">
              <p className="text-xs uppercase tracking-widest text-gray-400">
                Notre signature
              </p>
              <p className="mt-2 font-bold text-[#d6ad60]">
                Créativité & Innovation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="border-y border-white/10 bg-[#0d111b] px-6 py-8">
        <p className="text-center text-sm font-bold tracking-[4px] text-[#d6ad60] md:text-base">
          CAPTURER <span className="mx-3 text-white">•</span> COMMUNIQUER
          <span className="mx-3 text-white">•</span> CODER
        </p>
      </section>

      {/* A PROPOS */}
      <section id="apropos" className="mx-auto max-w-7xl px-6 py-24">
        <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
          Qui sommes-nous ?
        </p>

        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            La créativité au service de vos ambitions.
          </h2>

          <div>
            <p className="text-lg leading-8 text-gray-400">
              KTA STUDIO GROUPE est une structure créative basée à Daloa,
              en Côte d'Ivoire. Nous accompagnons les particuliers,
              les entreprises et les organisations dans leurs projets
              audiovisuels, leur communication et leur transformation numérique.
            </p>

            <a
              href="/apropos"
              className="mt-7 inline-block font-bold text-[#d6ad60] transition hover:text-white"
            >
              En savoir plus sur KTA →
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#0d111b] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            Notre expertise
          </p>

          <h2 className="text-4xl font-black md:text-5xl">
            Nos <span className="text-[#d6ad60]">services.</span>
          </h2>

          <p className="mb-14 mt-6 max-w-2xl leading-8 text-gray-400">
            Des solutions créatives et numériques adaptées à vos besoins,
            vos activités et vos ambitions.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#111724] p-7 transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/60 hover:shadow-xl hover:shadow-[#d6ad60]/5"
              >
                <p className="text-4xl transition duration-300 group-hover:scale-110">
                  {service.icon}
                </p>

                <p className="mt-8 text-sm text-[#d6ad60]">
                  {service.number}
                </p>

                <h3 className="mt-3 text-xl font-bold transition group-hover:text-[#d6ad60]">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-[#d6ad60] transition-all duration-500 group-hover:w-20" />
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="/services"
              className="inline-block rounded-full border border-[#d6ad60] px-8 py-4 font-bold text-[#d6ad60] transition hover:bg-[#d6ad60] hover:text-black"
            >
              Découvrir tous nos services →
            </a>
          </div>
        </div>
      </section>

      {/* REALISATIONS */}
      <section id="realisations" className="mx-auto max-w-7xl px-6 py-24">
        <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
          Notre univers
        </p>

        <h2 className="text-4xl font-black md:text-5xl">
          Nos <span className="text-[#d6ad60]">réalisations.</span>
        </h2>

        <p className="mt-6 max-w-2xl leading-8 text-gray-400">
          Découvrez les domaines de création de KTA STUDIO à travers
          la photographie, la production audiovisuelle et les créations numériques.
        </p>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {realisations.map((item, index) => (
            <article
              key={item.title}
              className="group relative min-h-[350px] overflow-hidden rounded-2xl border border-white/10 bg-[#111724] transition duration-500 hover:-translate-y-2 hover:border-[#d6ad60]/50"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${item.image}')` }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-7">
                <p className="text-sm font-bold text-[#d6ad60]">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-2xl font-black">{item.title}</h3>

                <p className="mt-2 text-sm text-gray-300">{item.category}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="/realisations"
            className="inline-block rounded-full border border-[#d6ad60] px-8 py-4 font-bold text-[#d6ad60] transition duration-300 hover:bg-[#d6ad60] hover:text-black"
          >
            Voir toutes les réalisations →
          </a>
        </div>
      </section>

      {/* ESPACE CLIENT */}
      <section className="bg-[#0d111b] px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl border border-[#d6ad60]/20 bg-[#111724] p-9 md:flex-row md:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Un espace qui vous est réservé
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Retrouvez vos souvenirs.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-400">
              Vos photos et vidéos réalisées par KTA STUDIO seront accessibles
              dans votre espace privé grâce à votre code personnel.
            </p>
          </div>

          <a
            href="/espace-client"
            className="shrink-0 rounded-full bg-[#d6ad60] px-8 py-4 font-bold text-black transition hover:bg-[#efca83]"
          >
            🔐 Espace Client →
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#d6ad60] px-6 py-24 text-center text-black"
      >
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-black/5" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[4px]">
            Parlons de votre projet
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black md:text-5xl">
            Votre prochaine idée mérite de devenir réalité.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-black/70">
            Une idée, un événement ou un projet numérique ? Notre équipe
            est prête à vous accompagner.
          </p>

          <a
            href="https://wa.me/2250556916692"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-[#080b12] px-9 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#182235]"
          >
            Écrire sur WhatsApp →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#080b12] px-6 py-12 text-center">
        <p className="text-2xl font-black tracking-widest">
          KTA <span className="text-[#d6ad60]">STUDIO</span>
        </p>

        <p className="mt-3 text-xs tracking-[4px] text-gray-500">
          CAPTURER • COMMUNIQUER • CODER
        </p>

        <p className="mt-5 text-sm text-gray-400">
          Daloa, Côte d'Ivoire • 05 56 91 66 92
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <a href="/apropos" className="transition hover:text-[#d6ad60]">
            À propos
          </a>

          <a href="/services" className="transition hover:text-[#d6ad60]">
            Services
          </a>

          <a href="/realisations" className="transition hover:text-[#d6ad60]">
            Réalisations
          </a>

          <a href="/projets" className="transition hover:text-[#d6ad60]">
            Projets
          </a>

          <a href="/espace-client" className="transition hover:text-[#d6ad60]">
            Espace Client
          </a>

          <a href="/contact" className="transition hover:text-[#d6ad60]">
            Contact
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          {reseaux.map((reseau) => (
            <a
              key={reseau.nom}
              href={reseau.lien}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d6ad60] transition hover:text-white"
            >
              {reseau.nom}
            </a>
          ))}
        </div>

        <p className="mt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} KTA STUDIO GROUPE DALOA. Tous droits réservés.
        </p>
      </footer>
    </main>
  );
}