"use client";

import { useState, type FormEvent } from "react";

export default function EspaceClientPage() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!code.trim()) {
      setMessage("Veuillez saisir votre code d'accès.");
      return;
    }

    setMessage(
      "Votre code a été saisi. La vérification sécurisée sera disponible après la configuration de notre plateforme."
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] px-6 py-20 text-white">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Présentation */}
        <section className="relative">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#d6ad60]/10 blur-[100px]" />

          <div className="relative">
            <p className="mb-6 text-sm font-bold uppercase tracking-[5px] text-[#d6ad60]">
              Bienvenue chez KTA STUDIO
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Votre espace
              <span className="block text-[#d6ad60]">personnel.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              Retrouvez vos souvenirs, vos photographies et vos vidéos
              réalisées par KTA STUDIO GROUPE DALOA dans un espace privé.
            </p>

            <div className="mt-12 space-y-7">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad60]/30 bg-[#d6ad60]/10 text-2xl">
                  🔐
                </div>

                <div>
                  <h3 className="font-bold">Accès personnel</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Un code personnel pour accéder à votre espace privé.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad60]/30 bg-[#d6ad60]/10 text-2xl">
                  📸
                </div>

                <div>
                  <h3 className="font-bold">Vos souvenirs</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Consultez vos photographies et vos vidéos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d6ad60]/30 bg-[#d6ad60]/10 text-2xl">
                  ⬇️
                </div>

                <div>
                  <h3 className="font-bold">Téléchargement</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Téléchargez vos fichiers lorsque votre accès sera activé.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Formulaire de connexion */}
        <section className="relative">
          <div className="absolute inset-0 rounded-3xl bg-[#d6ad60]/5 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#111724] p-8 shadow-2xl md:p-12">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d6ad60]/40 bg-[#d6ad60]/10 text-4xl">
                🔐
              </div>

              <p className="mt-8 text-xs font-bold uppercase tracking-[5px] text-[#d6ad60]">
                Accès sécurisé
              </p>

              <h2 className="mt-4 text-3xl font-black">
                Espace Client
              </h2>

              <p className="mt-5 leading-7 text-gray-400">
                Saisissez le code personnel qui vous a été communiqué par
                notre équipe.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10">
              <label
                htmlFor="code"
                className="mb-3 block text-sm font-semibold"
              >
                Votre code d'accès
              </label>

              <input
                id="code"
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  setMessage("");
                }}
                placeholder="KTA-XXXX-XXXX"
                autoComplete="off"
                className="w-full rounded-xl border border-white/10 bg-[#080b12] px-5 py-5 text-center text-lg font-bold tracking-widest text-white outline-none transition placeholder:text-gray-600 focus:border-[#d6ad60]"
              />

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-[#d6ad60] px-6 py-5 font-bold text-black transition duration-300 hover:bg-[#efca83] hover:shadow-lg hover:shadow-[#d6ad60]/10"
              >
                Accéder à mes fichiers →
              </button>

              {message && (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-[#d6ad60]/30 bg-[#d6ad60]/10 p-4 text-center text-sm leading-6 text-[#efca83]"
                >
                  {message}
                </p>
              )}
            </form>

            <div className="mt-10 border-t border-white/10 pt-7 text-center">
              <p className="text-sm text-gray-400">
                Vous n'avez pas encore reçu votre code ?
              </p>

              <a
                href="https://wa.me/2250556916692"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-bold text-[#d6ad60] transition hover:text-white"
              >
                Contacter notre équipe →
              </a>
            </div>

            <div className="mt-8 text-center">
              <span className="text-xs tracking-[3px] text-gray-600">
                KTA STUDIO • ESPACE PRIVÉ
              </span>
            </div>
          </div>
        </section>
      </div>

      <footer className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-8 text-center">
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