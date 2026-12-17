
import Reveal from "@/components/Reveal";

const contacts = [
  {
    icone: "📍",
    titre: "Notre localisation",
    description: "Daloa, Côte d'Ivoire",
  },
  {
    icone: "📱",
    titre: "Téléphone / WhatsApp",
    description: "05 56 91 66 92",
  },
];

const reseaux = [
  {
    icone: "📘",
    titre: "Facebook",
    description: "Retrouvez nos actualités et réalisations.",
    lien: "https://www.facebook.com/profile.php?id=61597185726280",
    bouton: "Visiter notre page",
  },
  {
    icone: "🎵",
    titre: "TikTok",
    description: "Découvrez nos contenus vidéo.",
    lien: "https://www.tiktok.com/@ktastudiogroupedaloa",
    bouton: "Découvrir notre TikTok",
  },
  {
    icone: "💬",
    titre: "Chaîne WhatsApp",
    description:
      "Rejoignez notre communauté pour suivre nos actualités, annonces et réalisations.",
    lien: "https://whatsapp.com/channel/0029Vb93eNC6hENrzvDrRD2C",
    bouton: "Rejoindre notre chaîne",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-white">

      {/* PRÉSENTATION */}

      <section className="relative overflow-hidden border-b border-[#d6ad60]/20 bg-gradient-to-r from-[#06142c]/65 via-[#0b1d39]/40 to-transparent px-6 py-28 md:py-36">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-[120px] kta-float" />

        <Reveal className="relative mx-auto max-w-7xl">

          <p className="mb-6 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60] kta-shine">
            Parlons de votre projet
          </p>

          <h1 className="text-5xl font-black md:text-7xl">
            Contactez-
            <span className="bg-gradient-to-r from-[#f4d797] to-[#d6ad60] bg-clip-text text-transparent">
              nous.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
            Une idée, un événement ou un projet à réaliser ? L'équipe KTA
            STUDIO GROUPE DALOA est disponible pour échanger avec vous.
          </p>

        </Reveal>
      </section>

      {/* COORDONNÉES */}

      <section className="border-b border-[#3d73b7]/20 bg-[#061329]/65 px-6 py-20 backdrop-blur-sm">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-12">

            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Nos coordonnées
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              Restons en <span className="text-[#d6ad60]">contact.</span>
            </h2>

          </Reveal>

          <div className="grid gap-8 md:grid-cols-2">

            {contacts.map((contact, index) => (
              <Reveal key={contact.titre} delay={index * 150}>

                <article className="kta-card h-full rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-br from-[#102344]/95 to-[#080d19]/95 p-9 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#d6ad60]/60 hover:shadow-xl hover:shadow-[#d6ad60]/10">

                  <span className="text-4xl">{contact.icone}</span>

                  <h3 className="mt-6 text-2xl font-bold transition duration-300 hover:text-[#f4d797]">
                    {contact.titre}
                  </h3>

                  <p className="mt-4 text-gray-300">
                    {contact.description}
                  </p>

                  {contact.titre === "Téléphone / WhatsApp" && (
                    <a
                      href="https://wa.me/2250556916692"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kta-button mt-7 inline-block rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-7 py-3 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20 transition hover:-translate-y-1"
                    >
                      Nous écrire sur WhatsApp →
                    </a>
                  )}

                  <div className="mt-8 h-1 w-16 rounded-full bg-[#d6ad60] transition-all duration-500 hover:w-full" />

                </article>

              </Reveal>
            ))}

          </div>
        </div>
      </section>

      {/* RÉSEAUX SOCIAUX */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-12">

            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Suivez-nous
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              Retrouvez-nous sur
              <span className="block text-[#d6ad60]">
                les réseaux sociaux.
              </span>
            </h2>

          </Reveal>

          <div className="grid gap-7 md:grid-cols-3">

            {reseaux.map((reseau, index) => (
              <Reveal key={reseau.titre} delay={index * 150}>

                <article className="group kta-card h-full rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-br from-[#102344]/90 to-[#080d19]/90 p-8 shadow-xl shadow-black/20 backdrop-blur-md transition duration-500 hover:-translate-y-3 hover:border-[#d6ad60]/60 hover:shadow-xl hover:shadow-[#d6ad60]/10">

                  <span className="text-5xl">{reseau.icone}</span>

                  <h3 className="mt-7 text-2xl font-bold transition duration-300 group-hover:text-[#d6ad60]">
                    {reseau.titre}
                  </h3>

                  <p className="mt-4 min-h-16 leading-7 text-gray-300">
                    {reseau.description}
                  </p>

                  <a
                    href={reseau.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-block font-bold text-[#d6ad60] transition duration-300 hover:translate-x-2 hover:text-white"
                  >
                    {reseau.bouton} →
                  </a>

                  <div className="mt-7 h-1 w-16 rounded-full bg-[#d6ad60] transition-all duration-500 group-hover:w-full" />

                </article>

              </Reveal>
            ))}

          </div>
        </div>
      </section>

      {/* APPEL À L'ACTION */}

      <section className="border-y border-[#3d73b7]/20 bg-[#061329]/65 px-6 py-24 backdrop-blur-sm">

        <Reveal className="mx-auto max-w-5xl">

          <div className="relative overflow-hidden rounded-3xl border border-[#d6ad60]/30 bg-gradient-to-br from-[#102c55]/95 via-[#101a30]/90 to-[#080b12]/95 p-10 text-center shadow-2xl shadow-black/30 transition duration-500 hover:border-[#d6ad60]/60 md:p-16">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad60]/10 blur-3xl" />

            <div className="relative">

              <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
                KTA STUDIO GROUPE DALOA
              </p>

              <h2 className="mt-5 text-3xl font-black md:text-5xl">
                Construisons quelque chose
                <span className="block text-[#d6ad60]">
                  d'exceptionnel.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
                Nous sommes prêts à écouter vos idées et à vous accompagner dans
                leur réalisation.
              </p>

              <a
                href="https://wa.me/2250556916692"
                target="_blank"
                rel="noopener noreferrer"
                className="kta-button mt-9 inline-block rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-9 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Discuter avec notre équipe →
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