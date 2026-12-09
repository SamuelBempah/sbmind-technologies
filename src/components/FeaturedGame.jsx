import { TiLocationArrow } from "react-icons/ti";

const GAME_URL = "https://troskisimulator.sbmindtechnologies.com/";

const FeaturedGame = () => {
  return (
    <section id="troski-simulator" className="w-screen bg-black px-4 py-16 sm:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center font-general text-xs uppercase tracking-widest text-blue-50 md:text-[10px]">
          Featured game
        </p>

        <div className="relative grid overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d12] md:grid-cols-2">
          {/* Picture */}
          <a
            href={GAME_URL}
            className="group relative block min-h-[260px] overflow-hidden md:min-h-[420px]"
            aria-label="Visit the Troski Simulator website"
          >
            <img
              src="/img/troski-simulator-hero.webp"
              alt="Black Star Square in Gold Coast City, from Troski Simulator"
              width="1400"
              height="788"
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0d0d12]" />
          </a>

          {/* Text */}
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 md:p-12">
            <h2 className="special-font font-zentry text-4xl font-black uppercase leading-[.9] text-blue-50 sm:text-5xl md:text-6xl">
              Troski <b>Sim</b>ulator
            </h2>
            <p className="font-circular-web text-base leading-relaxed text-blue-50/80 sm:text-lg">
              Our open-world tro tro driving game for Android, set in Gold Coast City, Ghana.
              Pick up passengers, haul cargo, beat the checkpoints and own the road. Made by SBMind Interactive.
            </p>
            <ul className="flex flex-wrap gap-2 text-xs text-blue-50/90">
              <li className="rounded-full border border-white/15 px-3 py-1">Open world</li>
              <li className="rounded-full border border-white/15 px-3 py-1">Day and night</li>
              <li className="rounded-full border border-white/15 px-3 py-1">Free 4K wallpapers</li>
            </ul>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <a
                href={GAME_URL}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-300 px-7 py-3 font-general text-xs font-semibold uppercase text-black transition hover:bg-yellow-300/85"
              >
                <TiLocationArrow className="text-lg" />
                Visit Troski Simulator
              </a>
              <a
                href={GAME_URL + "#wallpapers"}
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3 font-general text-xs uppercase text-blue-50 transition hover:bg-white/10"
              >
                Get 4K wallpapers
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedGame;
