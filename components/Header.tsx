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
    <header className="relative z-50 border-b border-white/10 bg-[#080b12] px-6 py-5 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-widest">
          KTA <span className="text-[#d6ad60]">STUDIO</span>
          <span className="block text-[9px] tracking-[5px] text-gray-400">
            GROUPE DALOA
          </span>
        </Link>

        <button
          onClick={() => setMenuOuvert(!menuOuvert)}
          className="text-2xl text-[#d6ad60] md:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOuvert}
        >
          ☰
        </button>

        <nav
          className={`${
            menuOuvert ? "flex" : "hidden"
          } absolute left-0 top-full w-full flex-col gap-6 border-b border-white/10 bg-[#080b12] p-6 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {liens.map((lien) => (
            <Link
              key={lien.url}
              href={lien.url}
              onClick={() => setMenuOuvert(false)}
              className="text-sm font-medium transition hover:text-[#d6ad60]"
            >
              {lien.nom}
            </Link>
          ))}

          <Link
            href="/connexion-admin"
            onClick={() => setMenuOuvert(false)}
            className="rounded-lg border border-[#d6ad60] bg-[#d6ad60] px-5 py-2.5 text-center text-sm font-bold text-[#080b12] transition hover:bg-transparent hover:text-[#d6ad60]"
          >
            ADMINISTRATION
          </Link>
        </nav>
      </div>
    </header>
  );
}