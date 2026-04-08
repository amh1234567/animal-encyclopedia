import type { Animal } from "@/types/animal";

type Props = {
  animal: Animal;
};

export function AnimalCard({ animal }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/80 transition-shadow duration-300 hover:shadow-md hover:ring-stone-300/90">
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element -- API 由来の任意 URL に対応 */}
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-stone-900">
            {animal.name}
          </h2>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100">
            {animal.category}
          </span>
        </div>
        <p className="line-clamp-4 text-sm leading-relaxed text-stone-600">
          {animal.description}
        </p>
      </div>
    </article>
  );
}
