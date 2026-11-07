"use client";

import { type SubmitEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const { register, error } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    void register(username, email, password);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-md items-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-white/40 bg-white/55 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.10)] backdrop-blur-md"
      >
        <h2 className="mb-5 text-center text-2xl font-bold tracking-wide text-slate-800">
          アカウント登録
        </h2>
        {error && (
          <p className="mb-4 rounded-xl border border-rose-200/70 bg-rose-50/80 px-3 py-2 text-sm text-rose-600">
            {error}
          </p>
        )}
        <div className="mb-3 flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            ユーザー名
          </label>
          <input
            type="text"
            required
            placeholder="ユーザー名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
          />
        </div>
        <div className="mb-3 flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            メールアドレス
          </label>
          <input
            type="email"
            required
            placeholder="メールアドレス"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
          />
        </div>
        <div className="mb-5 flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">
            パスワード
          </label>
          <input
            type="password"
            required
            placeholder="パスワード"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-white/60 bg-white/75 px-3 py-2 text-slate-800 outline-none backdrop-blur-sm transition focus:border-sky-300 focus:ring-2 focus:ring-sky-200/60"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full border border-emerald-300/70 bg-emerald-500/90 py-2 font-bold text-white transition hover:bg-emerald-600"
        >
          登録
        </button>
        <p className="mt-4 text-center text-sm text-slate-700">
          アカウントをお持ちの方は
          <Link
            href="/login"
            className="ml-1 font-semibold text-sky-600 hover:text-sky-700"
          >
            ログイン
          </Link>
        </p>
      </form>
    </div>
  );
}
