const sz = { md: "h-14 w-20", card: "h-20 w-28", lg: "h-24 w-36" };
export default function Flag({ code, size = "md", delay = 0 }: { code: string; size?: "md" | "card" | "lg"; delay?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w${size === "md" ? 160 : 320}/${code}.png`}
      alt=""
      className={`animate-float rounded-lg object-cover shadow-lg ring-1 ring-black/10 ${sz[size]}`}
      style={{ animationDelay: `${delay}s` }}
    />
  );
}
