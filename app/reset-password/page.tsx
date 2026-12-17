"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const supabase = createClient();

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    if (password !== confirmation) {
      setMessage("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage("Erreur : " + error.message);
      return;
    }

    setMessage("Mot de passe modifié avec succès !");

    setTimeout(() => {
      router.push("/connexion-admin");
    }, 2000);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-16 text-white">
      <div className="w-full max-w-md rounded-3xl border border-[#d6ad60]/30 bg-[#08152b]/85 p-8 shadow-2xl backdrop-blur-xl">
        <p className="text-center text-sm font-bold tracking-[4px] text-[#d6ad60]">
          KTA STUDIO GROUPE DALOA
        </p>

        <h1 className="mt-6 text-center text-3xl font-black">
          Nouveau mot de passe
        </h1>

        <p className="mt-3 text-center leading-7 text-gray-300">
          Crée ton nouveau mot de passe administrateur.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Nouveau mot de passe
            </label>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-4 outline-none focus:border-[#d6ad60]"
              placeholder="8 caractères minimum"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Confirmer le mot de passe
            </label>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-4 outline-none focus:border-[#d6ad60]"
              placeholder="Répète ton mot de passe"
            />
          </div>

          {message && (
            <p className="rounded-xl border border-[#d6ad60]/30 bg-black/30 p-4 text-sm text-[#f4d797]">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#d6ad60] px-5 py-4 font-black text-black transition hover:bg-[#f4d797] disabled:opacity-50"
          >
            {loading ? "Enregistrement..." : "Enregistrer le mot de passe"}
          </button>
        </form>
      </div>
    </main>
  );
}