import Link from "next/link";

type Video = {
  id: string;
  title: string;
  link: string;
  published: string;
  thumbnail: string | null;
};

async function getVideos() {
  const base = process.env.NEXT_PUBLIC_BACKEND_BASE_URL || "http://localhost:5001";
  const res = await fetch(`${base}/api/youtube/videos?handle=aswcbseboard9th10th`, {
    // Keep fresh in dev
    cache: "no-store",
  });
  if (!res.ok) return { videos: [] as Video[] };
  return (await res.json()) as { videos: Video[] };
}

export default async function VideosPage() {
  const { videos } = await getVideos();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-white/60">YOUTUBE</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Latest videos
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
            Auto-fetched from your channel feed so students can access everything in
            one place.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/85 backdrop-blur hover:bg-white/10"
        >
          Back to home
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {videos.map((v) => (
          <a
            key={v.id}
            href={v.link}
            target="_blank"
            rel="noreferrer"
            className="brutal group rounded-2xl bg-white p-4 text-black"
          >
            <div className="overflow-hidden rounded-xl bg-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={v.thumbnail || "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"}
                alt={v.title}
                className="h-44 w-full object-cover transition group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-3 line-clamp-2 text-sm font-black">{v.title}</h3>
            <p className="mt-2 text-xs font-semibold text-black/60">
              {new Date(v.published).toLocaleString("en-IN")}
            </p>
          </a>
        ))}
      </div>

      {videos.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/12 bg-white/5 p-5 text-sm text-white/70">
          Videos load nahi ho pa rahe. Backend `http://localhost:5001` run hai kya?
        </div>
      ) : null}
    </div>
  );
}

