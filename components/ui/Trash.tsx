"use client";

import { fetchWithAuth } from "@/lib/api/client";
import toast from "react-hot-toast";

type TrashProps = {
  id: string;
  endpoint: string;
  refetch: () => void;
};

type DeleteResponse = {
  message?: string;
};

export default function Trash({ id, endpoint, refetch }: TrashProps) {
  const handleDelete = async () => {
    try {
      const res = await fetchWithAuth(`/${endpoint}/${id}`, {
        method: "DELETE",
      });

      const data = (await res.json()) as DeleteResponse;

      if (!res.ok) {
        toast.error(data.message ?? "削除に失敗しました");
        return;
      }

      toast.success("削除しました");
      refetch();
    } catch (error) {
      console.error("削除に失敗しました", error);
      toast.error("削除に失敗しました");
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleDelete()}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-100/80 bg-white/70 text-rose-400 backdrop-blur-sm transition hover:bg-rose-50 hover:text-rose-600"
      aria-label="削除"
    >
      <i className="fa-solid fa-trash text-sm" />
    </button>
  );
}
