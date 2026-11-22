"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchApi } from "@/lib/api/client";

type AuthResponse = {
  token?: string;
  message?: string;
};

export function useAuth() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const register = async (
    username: string,
    email: string,
    password: string,
  ) => {
    setError(null);

    try {
      const res = await fetchApi("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = (await res.json()) as AuthResponse;

      if (!res.ok) {
        setError(data.message ?? "登録に失敗しました");
        return;
      }

      if (!data.token) {
        setError("登録に失敗しました もう一度お試しください");
        return;
      }

      localStorage.setItem("token", data.token);
      router.push("/foods");
    } catch (error) {
      console.error("登録に失敗しました", error);
      setError("サーバーとの通信に失敗しました");
    }
  };

  const login = async (email: string, password: string) => {
    setError(null);

    try {
      const res = await fetchApi("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = (await res.json()) as AuthResponse;

      if (!res.ok) {
        setError(data.message ?? "ログインに失敗しました");
        return;
      }

      if (!data.token) {
        setError("ログインに失敗しました もう一度お試しください");
        return;
      }

      localStorage.setItem("token", data.token);
      router.push("/foods");
    } catch (error) {
      console.error("ログイン通信に失敗しました", error);
      setError("サーバーとの通信に失敗しました");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return { login, register, logout, error };
}
