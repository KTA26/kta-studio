import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const equipe = [
  {
    nom: "KOUAME TANOH AUGUSTIN",
    poste: "PDG • Développeur web et applications • Stratège",
    description:
      "Il dirige KTA STUDIO GROUPE DALOA et pilote la vision, la stratégie ainsi que les projets numériques du studio.",
    image: "/equipe/kouame-tanoh-augustin.webp",
    initiales: "KA",
  },
  {
    nom: "Boussou Ariane",
    poste: "Responsable de la gestion de l'entreprise",
    description:
      "Elle participe à l'organisation et au suivi de la gestion quotidienne de l'entreprise.",
    image: null,
    initiales: "BA",
  },
  {
    nom: "Kobri Salomon",
    poste: "Image et montage vidéo",
    description:
      "Réalise les prises de vue photo et vidéo lors des événements et des tournages, puis participe au montage des vidéos.",
    image: null,
    initiales: "KS",
  },
  {
    nom: "Bailly Enock",
    poste: "Image et montage vidéo",
    description:
      "Réalise des prises de vue, monte les vidéos, prépare les contenus pour les réseaux sociaux et travaille en binôme avec Kobri Salomon sur les projets d'image.",
    image: null,
    initiales: "BE",
  },
  {
    nom: "Bissie Priscillia",
    poste: "Responsable communication",
    description:
      "Assure la prise de parole et l'animation des événements, gère les réseaux sociaux, accueille les clients et rédige les contenus et slogans de KTA STUDIO GROUPE.",
    image: null,
    initiales: "BP",
  },
  {
    nom: "Sylla Daouda",
    poste: "Membre de l'équipe",
    description:
      "Membre de KTA STUDIO GROUPE DALOA. Sa fonction détaillée sera ajoutée à cette présentation.",
    image: null,
    initiales: "SD",
  },
];

const valeurs = [
  {
    titre: "Créativité",
    texte: "Imaginer des idées originales et donner vie à vos projets.",
    icone: "✦",
  },
  {
    titre: "Innovation",
    texte:
      "Utiliser les outils et les idées d'aujourd'hui pour créer les solutions de demain.",
    icone: "⌘",
  },
  {
    titre: "Professionnalisme",
    texte:
      "Travailler avec sérieux, méthode et attention à chaque détail.",
    icone: "◈",
  },
  {
    titre: "Engagement",
    texte: "Accompagner chaque client avec écoute et détermination.",
    icone: "✓",
  },
];

export default function AproposPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-white">

      {/* HERO */}

      <section className="relative border-b border-[#d6ad60]/20 px-6 py-24 md:py-36">
        <div className="absolute inset-0 bg-gradient-to-r from-[#06142c]/65 via-[#080b12]/20 to-transparent" />

        <Reveal className="relative mx-auto max-w-7xl">
          <div className="mb-6 inline-flex rounded-full border border-[#d6ad60]/40 bg-[#0b1b35]/70 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#f4d797]">
            Qui sommes-nous ?
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-7xl">
            L'équipe derrière
            <span className="block bg-gradient-to-r from-[#f4d797] via-[#d6ad60] to-[#ffffff] bg-clip-text text-transparent">
              vos idées.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
            KTA STUDIO GROUPE DALOA est une équipe créative qui associe image,
            communication et solutions numériques pour accompagner vos projets.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="kta-button rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-8 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20"
            >
              Découvrir nos services →
            </Link>

            <Link
              href="/contact"
              className="kta-button rounded-full border border-white/40 bg-[#07162d]/50 px-8 py-4 font-semibold text-white backdrop-blur-md hover:border-[#d6ad60] hover:text-[#f4d797]"
            >
              Nous contacter
            </Link>
          </div>
        </Reveal>
      </section>

      {/* MISSION ET VISION */}

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          <Reveal>
            <article className="kta-card h-full rounded-3xl border border-[#3d73b7]/40 bg-gradient-to-br from-[#102c55]/90 to-[#080e1c]/90 p-8 shadow-xl shadow-black/20 backdrop-blur-md md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad60]/40 bg-[#d6ad60]/10 text-3xl text-[#f4d797]">
                ◈
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6ad60]">
                Notre mission
              </p>

              <h2 className="text-2xl font-black md:text-3xl">
                Donner de la valeur à vos projets
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Nous créons des images, des vidéos, des supports de communication
                et des outils numériques pour valoriser les personnes, les
                marques et les entreprises.
              </p>
            </article>
          </Reveal>

          <Reveal delay={150}>
            <article className="kta-card h-full rounded-3xl border border-[#d6ad60]/40 bg-gradient-to-br from-[#172d50]/95 to-[#10101b]/90 p-8 shadow-xl shadow-black/20 backdrop-blur-md md:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ad60]/40 bg-[#d6ad60]/10 text-3xl text-[#f4d797]">
                ✦
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6ad60]">
                Notre vision
              </p>

              <h2 className="text-2xl font-black md:text-3xl">
                Être un partenaire créatif de référence
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Développer un studio reconnu pour la qualité de ses réalisations,
                son sens de l'innovation et son accompagnement des clients à
                Daloa et au-delà.
              </p>
            </article>
          </Reveal>

        </div>
      </section>

      {/* EQUIPE */}

      <section className="border-y border-white/10 bg-[#061329]/55 px-6 py-20 backdrop-blur-sm md:py-28">
        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-14 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d6ad60]">
              Nos talents
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Notre équipe
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              Des profils complémentaires réunis autour d'une même ambition :
              créer, communiquer et donner vie à vos projets.
            </p>

            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797]" />
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {equipe.map((membre, index) => (
              <Reveal key={membre.nom} delay={(index % 3) * 130}>
                <article className="group kta-card h-full overflow-hidden rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-b from-[#102344]/95 to-[#080d19]/95 shadow-xl shadow-black/20 backdrop-blur-md">

                  <div className="relative flex h-80 items-center justify-center overflow-hidden bg-gradient-to-br from-[#174477] via-[#10213e] to-[#080b12]">
                    {membre.image ? (
                      <Image
                        src={membre.image}
                        alt={`Portrait de ${membre.nom}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#d6ad60]/60 bg-[#d6ad60]/10 text-5xl font-black text-[#f4d797] shadow-xl shadow-[#d6ad60]/10 transition duration-500 group-hover:scale-110">
                        {membre.initiales}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/80 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-5 rounded-full border border-[#d6ad60]/40 bg-[#080b12]/70 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#f4d797] backdrop-blur-md">
                      KTA STUDIO
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-xl font-extrabold transition duration-300 group-hover:text-[#f4d797]">
                      {membre.nom}
                    </h3>

                    <p className="mt-3 text-sm font-bold leading-6 text-[#d6ad60]">
                      {membre.poste}
                    </p>

                    <div className="my-5 h-px bg-gradient-to-r from-[#d6ad60]/50 to-transparent" />

                    <p className="text-sm leading-7 text-gray-300">
                      {membre.description}
                    </p>
                  </div>

                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* VALEURS */}

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d6ad60]">
              Ce qui nous guide
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Nos valeurs
            </h2>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((valeur, index) => (
              <Reveal key={valeur.titre} delay={index * 120}>
                <article className="group kta-card h-full rounded-3xl border border-[#3d73b7]/30 bg-gradient-to-br from-[#102344]/90 to-[#080d19]/90 p-7 text-center shadow-lg shadow-black/20 backdrop-blur-md">

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6ad60]/40 bg-[#d6ad60]/10 text-3xl text-[#f4d797] transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                    {valeur.icone}
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {valeur.titre}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-300">
                    {valeur.texte}
                  </p>

                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* SIGNATURE */}

      <section className="px-6 pb-24 pt-8">
        <Reveal className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#d6ad60]/40 bg-gradient-to-br from-[#102c55]/95 via-[#101a30]/95 to-[#080b12]/95 px-7 py-16 text-center shadow-2xl shadow-black/30 backdrop-blur-lg md:px-14">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#d6ad60]/10 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d6ad60]">
                KTA STUDIO GROUPE DALOA
              </p>

              <h2 className="mt-5 text-3xl font-black md:text-5xl">
                Capturer <span className="text-[#d6ad60]">•</span> Communiquer
                <span className="text-[#d6ad60]"> • </span>Coder
              </h2>

              <p className="mt-5 text-gray-300">
                Une équipe de talents au service de vos idées.
              </p>

              <Link
                href="/contact"
                className="kta-button mt-9 inline-flex rounded-full bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-9 py-4 font-bold text-[#080b12] shadow-lg shadow-[#d6ad60]/20"
              >
                Parlons de votre projet →
              </Link>
            </div>

          </div>
        </Reveal>
      </section>

    </main>
  );
}