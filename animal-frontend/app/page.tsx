import { AddAnimalForm } from "./components/AddAnimalForm";
import { AnimalCard } from "./components/AnimalCard";
import { fetchAnimals } from "@/lib/api";

export default async function Home() {
  let animals: Awaited<ReturnType<typeof fetchAnimals>> = [];
  let fetchError: string | null = null;

  try {
    animals = await fetchAnimals();
  } catch (e) {
    fetchError = e instanceof Error ? e.message : "データの取得に失敗しました";
  }

  return (
    <div className="min-h-screen bg-[#f6f4ef]">
      <header className="border-b border-stone-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-800/80">
            Field guide
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            動物図鑑
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
            バックエンド API から取得したデータを表示しています。新しい仲間も登録できます。
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <AddAnimalForm />

        <section>
          <h2 className="text-lg font-semibold text-stone-900">収録一覧</h2>
          <p className="mt-1 text-sm text-stone-500">
            {fetchError
              ? "一覧を読み込めませんでした。"
              : `${animals.length} 件のデータ`}
          </p>

          {fetchError ? (
            <p
              className="mt-6 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-100"
              role="status"
            >
              {fetchError}
              <span className="mt-2 block text-amber-800/90">
                API サーバー（<code className="rounded bg-amber-100/80 px-1 py-0.5 text-xs">npm run dev</code> in{" "}
                <code className="rounded bg-amber-100/80 px-1 py-0.5 text-xs">animal-api</code>
                ）が起動しているか確認してください。
              </span>
            </p>
          ) : (
            <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {animals.map((animal) => (
                <li key={animal.id}>
                  <AnimalCard animal={animal} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-stone-200/80 bg-white/60 py-8 text-center text-xs text-stone-500">
        Animal guide · Next.js App Router
      </footer>
    </div>
  );
}
