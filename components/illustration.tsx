import Image from "next/image";
import { generatedImage, type ImageGroup } from "@/lib/images";
import { cn } from "@/lib/utils";

/** איור. לא מציג כלום אם התמונה עוד לא נוצרה. */
export function Illustration({
  group,
  id,
  label,
  aspect = "4/3",
  priority = false,
  className,
  bare = false,
  sizes = "(min-width: 768px) 40vw, 100vw",
}: {
  group: ImageGroup;
  id: string;
  label: string;
  aspect?: "4/3" | "16/9";
  priority?: boolean;
  className?: string;
  /** בלי מסגרת זכוכית, לשימוש בתוך כרטיס */
  bare?: boolean;
  sizes?: string;
}) {
  const src = generatedImage(group, id);
  if (!src) return null;
  return (
    <figure className={cn(!bare && "glass overflow-hidden rounded-3xl p-2", className)}>
      <div className={cn("relative overflow-hidden rounded-2xl", aspect === "16/9" ? "aspect-[16/9]" : "aspect-[4/3]")}>
        <Image src={src} alt={label} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </figure>
  );
}
