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
    <main className="min-h-screen bg-[#080b12] text-white">
      {/* Présentation */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6ad60]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
            Parlons de votre projet
          </p>

          <h1 className="text-5xl font-black md:text-7xl">
            Contactez-
            <span className="text-[#d6ad60]">nous.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            Une idée, un événement ou un projet à réaliser ? L'équipe KTA
            STUDIO GROUPE DALOA est disponible pour échanger avec vous.
          </p>
        </div>
      </section>

      {/* Coordonnées */}
      <section className="bg-[#0d111b] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Nos coordonnées
            </p>

            <h2 className="text-3xl font-black md:text-4xl">
              Restons en <span className="text-[#d6ad60]">contact.</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {contacts.map((contact) => (
              <article
                key={contact.titre}
                className="rounded-2xl border border-white/10 bg-[#111724] p-9 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad60]/50"
              >
                <span className="text-4xl">{contact.icone}</span>

                <h3 className="mt-6 text-2xl font-bold">
                  {contact.titre}
                </h3>

                <p className="mt-4 text-gray-400">
                  {contact.description}
                </p>

                {contact.titre === "Téléphone / WhatsApp" && (
                  <a
                    href="https://wa.me/2250556916692"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-block rounded-full bg-[#d6ad60] px-7 py-3 font-bold text-black transition hover:bg-[#efca83]"
                  >
                    Nous écrire sur WhatsApp →
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Réseaux sociaux */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
              Suivez-nous
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              Retrouvez-nous sur
              <span className="block text-[#d6ad60]">les réseaux sociaux.</span>
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {reseaux.map((reseau) => (
              <article
                key={reseau.titre}
                className="rounded-2xl border border-white/10 bg-[#111724] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#d6ad60]/60"
              >
                <span className="text-5xl">{reseau.icone}</span>

                <h3 className="mt-7 text-2xl font-bold">
                  {reseau.titre}
                </h3>

                <p className="mt-4 min-h-16 leading-7 text-gray-400">
                  {reseau.description}
                </p>

                <a
                  href={reseau.lien}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-block font-bold text-[#d6ad60] transition hover:text-white"
                >
                  {reseau.bouton} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#d6ad60]/20 bg-gradient-to-br from-[#151c2a] to-[#0d111b] p-10 text-center md:p-16">
          <p className="text-sm font-bold uppercase tracking-[4px] text-[#d6ad60]">
            KTA STUDIO GROUPE DALOA
          </p>

          <h2 className="mt-5 text-3xl font-black md:text-5xl">
            Construisons quelque chose
            <span className="block text-[#d6ad60]">d'exceptionnel.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Nous sommes prêts à écouter vos idées et à vous accompagner dans
            leur réalisation.
          </p>

          <a
            href="https://wa.me/2250556916692"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-full bg-[#d6ad60] px-9 py-4 font-bold text-black transition hover:bg-[#efca83]"
          >
            Discuter avec notre équipe →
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