import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:py-14">
      <Image
        src="/images/FridgeManagerIcon.png"
        alt="FridgeManager"
        width={600}
        height={515}
        preload
        className="h-auto w-44 max-w-full object-contain sm:w-56 md:w-64"
      />
      <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
        <p className="mb-2 text-center text-base text-slate-700 sm:text-lg">
          食材を管理するアプリです。
          <br />
          フードロスをなくしましょう。
        </p>
        <Link
          href="/login"
          className="w-full rounded-full border border-sky-300/70 bg-sky-500/90 px-8 py-2.5 text-center font-bold text-white transition hover:bg-sky-600"
        >
          ログイン
        </Link>
        <Link
          href="/register"
          className="w-full rounded-full border border-emerald-300/70 bg-white/70 px-8 py-2.5 text-center font-bold text-emerald-700 transition hover:bg-emerald-50"
        >
          新規登録
        </Link>
        <Link
          href="/foods"
          className="mt-2 text-center text-sm text-slate-600 underline transition hover:text-sky-700"
        >
          ログイン済みの方はこちら
        </Link>
      </div>
    </main>
  );
}
