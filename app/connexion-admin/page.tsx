"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ConnexionAdminPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState("");
  const [chargement, setChargement] = useState(false);

  async function handleConnexion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setChargement(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: motDePasse,
    });

    if (error) {
      setMessage("Adresse e-mail ou mot de passe incorrect.");
      setChargement(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  async function handleMotDePasseOublie() {
    setMessage("");

    if (!email.trim()) {
      setMessage("Saisis ton adresse e-mail avant de demander la réinitialisation.");
      return;
    }

    setChargement(true);

    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setChargement(false);

    if (error) {
      setMessage("Erreur : " + error.message);
      return;
    }

    setMessage(
      "Un lien de réinitialisation a été envoyé. Consulte ta boîte e-mail."
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 text-white">
      <div className="w-full max-w-md rounded-2xl border border-[#d6ad60]/30 bg-[#0b1426]/90 p-8 shadow-2xl backdrop-blur-xl">

        <div className="mb-8 text-center">
          <p className="mb-3 text-sm font-bold tracking-[0.3em] text-[#d6ad60]">
            KTA STUDIO GROUPE DALOA
          </p>

          <h1 className="text-3xl font-bold">
            Administration
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Connecte-toi pour accéder à ton espace.
          </p>
        </div>

        <form onSubmit={handleConnexion} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Adresse e-mail
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ton adresse e-mail"
              className="w-full rounded-lg border border-gray-700 bg-[#050b18] px-4 py-3 text-white outline-none focus:border-[#d6ad60]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Mot de passe
            </label>

            <input
              type="password"
              required
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              placeholder="Ton mot de passe"
              className="w-full rounded-lg border border-gray-700 bg-[#050b18] px-4 py-3 text-white outline-none focus:border-[#d6ad60]"
            />
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={handleMotDePasseOublie}
              disabled={chargement}
              className="text-sm font-semibold text-[#d6ad60] transition hover:text-[#f4d797] disabled:opacity-50"
            >
              Mot de passe oublié ?
            </button>
          </div>

          {message && (
            <p className="rounded-lg border border-[#d6ad60]/20 bg-black/30 p-3 text-sm text-[#f4d797]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={chargement}
            className="w-full rounded-lg bg-[#d6ad60] py-3 font-bold text-black transition hover:bg-[#f4d797] disabled:opacity-50"
          >
            {chargement ? "Patiente..." : "Se connecter"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-500">
          KTA STUDIO • Espace réservé à l'administration
        </p>

      </div>
    </main>
  );
}