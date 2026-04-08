"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/lib/api";
import type { ApiValidationErrorBody } from "@/types/animal";

function formatValidationMessage(data: ApiValidationErrorBody): string {
  const parts: string[] = [];
  if (data.error) parts.push(data.error);
  if (data.formErrors?.length) parts.push(...data.formErrors);
  if (data.details) {
    for (const msgs of Object.values(data.details)) {
      if (msgs?.length) parts.push(...msgs);
    }
  }
  return parts.filter(Boolean).join(" ");
}

export function AddAnimalForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const category = String(fd.get("category") ?? "").trim();
    const description = String(fd.get("description") ?? "").trim();
    const imageUrlRaw = String(fd.get("imageUrl") ?? "").trim();

    const body: Record<string, string> = { name, category, description };
    if (imageUrlRaw) body.imageUrl = imageUrlRaw;

    try {
      const res = await fetch(`${API_BASE}/api/animals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const json = (await res.json().catch(() => ({}))) as
        | ApiValidationErrorBody
        | Record<string, unknown>;

      if (res.status === 400 || !res.ok) {
        const msg =
          formatValidationMessage(json as ApiValidationErrorBody) ||
          (typeof (json as { error?: string }).error === "string"
            ? (json as { error: string }).error
            : null) ||
          `登録に失敗しました (${res.status})`;
        setError(msg);
        return;
      }

      form.reset();
      router.refresh();
    } catch {
      setError("通信に失敗しました。API が起動しているか確認してください。");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/80">
      <h2 className="text-base font-semibold text-stone-900">
        新しい動物を登録
      </h2>
      <p className="mt-1 text-sm text-stone-500">
        必須項目を入力し、送信すると図鑑に追加されます。
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error ? (
          <p
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-100"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-stone-700">
            名前 <span className="text-red-600">*</span>
            <input
              name="name"
              type="text"
              required
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-stone-900 outline-none ring-stone-300 transition focus:border-emerald-300 focus:bg-white focus:ring-2"
              placeholder="例：シマウマ"
            />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            カテゴリー <span className="text-red-600">*</span>
            <input
              name="category"
              type="text"
              required
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-stone-900 outline-none ring-stone-300 transition focus:border-emerald-300 focus:bg-white focus:ring-2"
              placeholder="例：哺乳類"
            />
          </label>
        </div>

        <label className="block text-sm font-medium text-stone-700">
          説明 <span className="text-red-600">*</span>
          <textarea
            name="description"
            required
            rows={3}
            className="mt-1.5 w-full resize-y rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-stone-900 outline-none ring-stone-300 transition focus:border-emerald-300 focus:bg-white focus:ring-2"
            placeholder="生息地や特徴など"
          />
        </label>

        <label className="block text-sm font-medium text-stone-700">
          画像 URL（任意）
          <input
            name="imageUrl"
            type="url"
            autoComplete="off"
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3 py-2 text-stone-900 outline-none ring-stone-300 transition focus:border-emerald-300 focus:bg-white focus:ring-2"
            placeholder="空欄の場合はダミー画像が使われます"
          />
        </label>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "送信中…" : "図鑑に追加"}
          </button>
        </div>
      </form>
    </section>
  );
}
