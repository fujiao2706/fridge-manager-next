import Link from "next/link";

type PlusButtonProps = {
  path: string;
};

export default function PlusButton({ path }: PlusButtonProps) {
  return (
    <Link
      href={path}
      className="fixed bottom-10 right-10 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-white/60 text-sky-500 shadow-[0_8px_24px_rgb(0,0,0,0.16)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/75 hover:text-sky-600"
      aria-label="追加"
    >
      <i className="fa-solid fa-plus text-2xl" />
    </Link>
  );
}
