import Image from "next/image";
import Link from "next/link";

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
  { titre: "Créativité", texte: "Imaginer des idées originales et donner vie à vos projets.", icone: "✦" },
  { titre: "Innovation", texte: "Utiliser les outils et les idées d'aujourd'hui pour créer les solutions de demain.", icone: "⌘" },
  { titre: "Professionnalisme", texte: "Travailler avec sérieux, méthode et attention à chaque détail.", icone: "◈" },
  { titre: "Engagement", texte: "Accompagner chaque client avec écoute et détermination.", icone: "✓" },
];

export default function AproposPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070b16] text-white">
      <section className="relative border-b border-white/10 px-6 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,166,74,0.18),_transparent_42%)]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#d9b568]">Qui sommes-nous ?</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">L'équipe derrière <span className="text-[#d9b568]">vos idées.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">KTA STUDIO GROUPE DALOA est une équipe créative qui associe image, communication et solutions numériques pour accompagner vos projets.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/services" className="rounded-full bg-[#d9b568] px-7 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e]">Découvrir nos services</Link>
            <Link href="/contact" className="rounded-full border border-white/25 px-7 py-3 font-semibold transition hover:border-[#d9b568] hover:text-[#d9b568]">Nous contacter</Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d9b568]">Notre mission</p>
            <h2 className="text-2xl font-bold">Donner de la valeur à vos projets</h2>
            <p className="mt-4 leading-8 text-gray-300">Nous créons des images, des vidéos, des supports de communication et des outils numériques pour valoriser les personnes, les marques et les entreprises.</p>
          </article>
          <article className="rounded-3xl border border-[#d9b568]/30 bg-gradient-to-br from-[#17213a] to-[#0b1020] p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d9b568]">Notre vision</p>
            <h2 className="text-2xl font-bold">Être un partenaire créatif de référence</h2>
            <p className="mt-4 leading-8 text-gray-300">Développer un studio reconnu pour la qualité de ses réalisations, son sens de l'innovation et son accompagnement des clients à Daloa et au-delà.</p>
          </article>
        </div>
      </section>

      <section className="px-6 pb-16 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d9b568]">Nos talents</p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">Notre équipe</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">Des profils complémentaires réunis autour d'une même ambition : créer, communiquer et donner vie à vos projets.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipe.map((membre) => (
              <article key={membre.nom} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#101727] transition duration-300 hover:-translate-y-1 hover:border-[#d9b568]/60">
                <div className="relative flex h-80 items-center justify-center overflow-hidden bg-gradient-to-br from-[#1c2c4c] via-[#101a30] to-[#080d19]">
                  {membre.image ? (
                    <Image src={membre.image} alt={`Portrait de ${membre.nom}`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover object-center" />
                  ) : (
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#d9b568]/50 bg-[#d9b568]/10 text-5xl font-black text-[#e5c47e]">{membre.initiales}</div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-extrabold">{membre.nom}</h3>
                  <p className="mt-2 text-sm font-bold leading-6 text-[#d9b568]">{membre.poste}</p>
                  <p className="mt-4 text-sm leading-7 text-gray-300">{membre.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0b1120] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d9b568]">Ce qui nous guide</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Nos valeurs</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((valeur) => (
              <article key={valeur.titre} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#d9b568]/15 text-2xl text-[#d9b568]">{valeur.icone}</div>
                <h3 className="mt-4 text-lg font-bold">{valeur.titre}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{valeur.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#d9b568]/30 bg-gradient-to-br from-[#17213a] to-[#0b1020] px-7 py-12">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d9b568]">KTA STUDIO GROUPE DALOA</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">Capturer • Communiquer • Coder</h2>
          <p className="mt-4 text-gray-300">Une équipe de talents au service de vos idées.</p>
          <Link href="/contact" className="mt-8 inline-flex rounded-full bg-[#d9b568] px-8 py-3 font-bold text-[#10131c] transition hover:bg-[#f0d18e]">Parlons de votre projet</Link>
        </div>
      </section>
    </main>
  );
}
