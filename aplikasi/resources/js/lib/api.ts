import { router } from "@inertiajs/react";

export interface AuthUser {
  id: number;
  name: string;
  username: string;
  nip: string | null;
  email: string;
  role: "admin" | "guru" | "kepsek";
  jabatan: string;
  no_telp: string | null;
}

let cachedAuthUser: AuthUser | null = null;

export function setAuthUser(user: AuthUser | null) {
  cachedAuthUser = user;
}

export function getAuthUser(): AuthUser | null {
  return cachedAuthUser;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[2]) : null;
}

function getCsrfMeta(): string | null {
  if (typeof document === "undefined") return null;
  return document.querySelector('meta[name="csrf-token"]')?.getAttribute("content") || null;
}

export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const xsrfToken = getCookie("XSRF-TOKEN");
  const csrfMeta = getCsrfMeta();

  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(xsrfToken ? { "X-XSRF-TOKEN": xsrfToken } : csrfMeta ? { "X-CSRF-TOKEN": csrfMeta } : {}),
    ...(options.headers as Record<string, string>),
  };

  const url = endpoint.startsWith("/api") ? endpoint : `/api${endpoint}`;

  const res = await fetch(url, {
    ...options,
    credentials: "same-origin",
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    cachedAuthUser = null;
    if (typeof window !== "undefined" && !window.location.pathname.startsWith("/login")) {
      router.visit("/login", { replace: true });
    }
  }

  if (!res.ok) {
    throw new Error(data.message || "Terjadi kesalahan pada server.");
  }

  return data as T;
}

export function logoutUser() {
  cachedAuthUser = null;
  router.post("/logout");
}
