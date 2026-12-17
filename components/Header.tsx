"use client";

import Link from "next/link";
import { useState } from "react";

const liens = [
  { nom: "Accueil", url: "/" },
  { nom: "À propos", url: "/apropos" },
  { nom: "Services", url: "/services" },
  { nom: "Réalisations", url: "/realisations" },
  { nom: "Projets", url: "/projets" },
  { nom: "Espace client", url: "/espace-client" },
  { nom: "Contact", url: "/contact" },
];

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d6ad60]/30 bg-[#080b12]/75 px-5 py-4 text-white shadow-[0_5px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        
        {/* IDENTITE KTA */}

        <Link
          href="/"
          onClick={() => setMenuOuvert(false)}
          className="group shrink-0"
        >
          <div className="text-xl font-black tracking-[3px] md:text-2xl">
            KTA <span className="text-[#d6ad60] transition group-hover:text-[#f4d797]">STUDIO</span>
          </div>

          <div className="mt-1 text-[9px] font-semibold tracking-[5px] text-gray-300">
            GROUPE DALOA
          </div>
        </Link>

        {/* BOUTON MOBILE */}

        <button
          onClick={() => setMenuOuvert(!menuOuvert)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#d6ad60]/50 bg-white/5 text-2xl text-[#f4d797] transition hover:bg-[#d6ad60]/15 md:hidden"
          aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOuvert}
        >
          {menuOuvert ? "✕" : "☰"}
        </button>

        {/* NAVIGATION */}

        <nav
          className={`${
            menuOuvert ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col gap-5 border-b border-[#d6ad60]/30 bg-[#080b12]/95 p-6 shadow-2xl backdrop-blur-xl md:static md:flex md:w-auto md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {liens.map((lien) => (
            <Link
              key={lien.url}
              href={lien.url}
              onClick={() => setMenuOuvert(false)}
              className="group relative w-fit py-1 text-sm font-medium text-gray-200 transition duration-300 hover:text-[#f4d797]"
            >
              {lien.nom}

              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#d6ad60] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* ADMINISTRATION */}

          <Link
            href="/connexion-admin"
            onClick={() => setMenuOuvert(false)}
            className="rounded-lg border border-[#d6ad60] bg-gradient-to-r from-[#d6ad60] to-[#f4d797] px-5 py-3 text-center text-xs font-black tracking-wider text-[#080b12] shadow-[0_0_20px_rgba(214,173,96,0.15)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(214,173,96,0.35)] md:py-2.5"
          >
            ADMINISTRATION
          </Link>
        </nav>
      </div>
    </header>
  );
}