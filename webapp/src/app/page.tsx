"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Scene = {
  id: string;
  title: string;
  childLine: string;
  parentLine: string;
  reassurance: string;
  glow: string;
  lullaby: string;
};

const scenes: Scene[] = [
  {
    id: "zombie",
    title: "The Sleepy Zombie",
    childLine:
      "Mommy, mommy, come and help me, please. I see a zombie. They're so scary.",
    parentLine:
      "Baby, baby, I'm here. Turn on the lights. It's nothing there, you see.",
    reassurance:
      "There are no zombies here—only cozy blankets, cuddly pillows, and you, safe in your bed.",
    glow: "from-amber-200/60 via-emerald-200/10 to-slate-900/0",
    lullaby:
      "Softly counting fireflies, one-two-three, watch them blink just for me.",
  },
  {
    id: "ghost",
    title: "The Shy Ghost",
    childLine:
      "Daddy, daddy, come and help me, please. I see a ghost there. It's so scary.",
    parentLine:
      "Baby, baby, I'm here. Turn on the lights. There's nothing there, you see.",
    reassurance:
      "Ghosts are only wisps of clouds in stories. In this room, the only whisper is a bedtime lullaby.",
    glow: "from-indigo-200/50 via-violet-400/20 to-slate-900/0",
    lullaby: "Tiptoe through the starlit sky, every cloud is a pillow tonight.",
  },
  {
    id: "monster",
    title: "The Giggle Monster",
    childLine:
      "I see monsters in the dark. They're so scary. I can't sleep alone.",
    parentLine:
      "Baby, baby, I'm here. Turn on the lights. Monsters aren't real at all.",
    reassurance:
      "Monsters melt into giggles when you smile. They love silly faces and bedtime stories.",
    glow: "from-lime-200/50 via-sky-300/20 to-slate-900/0",
    lullaby: "Hug your teddy, squeeze it tight, dreams are dancing in the light.",
  },
  {
    id: "dream",
    title: "The Cozy Dream",
    childLine: "All the lights are on now. The room is warm and calm.",
    parentLine:
      "Baby, baby, I'm here. Close your eyes. It's just a dream. Come back to sleep.",
    reassurance:
      "Breathe in slowly, breathe out slow. Every heartbeat is a drum guiding you to gentle sleep.",
    glow: "from-rose-200/50 via-amber-200/25 to-slate-900/0",
    lullaby: "Sailing on a quilted sea, drifting off so peacefully.",
  },
];

const routineSteps = [
  {
    title: "Twinkle Check",
    detail: "Peek into every corner with the nightlight—see, nothing spooky!",
    icon: "✨",
  },
  {
    title: "Cuddle Armor",
    detail: "Gather favorite toys and tuck them beside you for sleepy support.",
    icon: "🧸",
  },
  {
    title: "Dream Breaths",
    detail: "Inhale for 4, hold for 2, exhale for 4. Repeat until shoulders soften.",
    icon: "🌬️",
  },
  {
    title: "Story Shield",
    detail:
      "Whisper a happy memory, like playing in the sun. Let it guard your dreams.",
    icon: "📖",
  },
];

const soothingFacts = [
  "Your brain loves bedtime routines—they tell it when to power down and feel safe.",
  "Nighttime shadows are just friendly shapes from toys and furniture.",
  "When you breathe slowly, your heart slows too. That's your built-in lullaby.",
];

export default function Home() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [nightLightOn, setNightLightOn] = useState(true);
  const [playLullaby, setPlayLullaby] = useState(false);
  const lullabyRef = useRef<HTMLAudioElement | null>(null);
  const activeScene = scenes[activeSceneIndex];

  const backgroundGlow = useMemo(
    () =>
      `bg-gradient-to-br ${activeScene.glow} transition-all duration-700 ease-out`,
    [activeScene.glow],
  );

  useEffect(() => {
    const player = lullabyRef.current;
    if (!player) return;

    player.volume = 0.35;
    player.loop = true;

    const togglePlayback = async () => {
      if (playLullaby) {
        try {
          await player.play();
        } catch {
          // Autoplay can fail silently if the browser blocks it.
        }
      } else {
        player.pause();
      }
    };

    void togglePlayback();

    return () => {
      player.pause();
    };
  }, [playLullaby]);

  return (
    <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 py-16 md:px-10 lg:px-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          key={activeScene.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 0.65, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className={`absolute inset-0 blur-3xl ${backgroundGlow}`}
          aria-hidden
        />
        {nightLightOn && (
          <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-24 rounded-full bg-amber-200/20 blur-[120px]"
            aria-hidden
          />
        )}
      </div>

      <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl shadow-blue-900/40 backdrop-blur-xl md:text-left">
        <div className="flex flex-wrap items-center justify-center gap-4 md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Nightlight Guardian
            </h1>
            <p className="mt-2 max-w-2xl text-balance text-base text-slate-200/90 sm:text-lg">
              A calming bedtime companion turning scary shadows into magical
              stories, soothing songs, and sleepy smiles.
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setNightLightOn((prev) => !prev)}
            className="group relative inline-flex items-center gap-3 rounded-full border border-amber-200/40 bg-white/10 px-5 py-3 text-sm font-semibold text-amber-100 shadow-inner shadow-amber-200/30 transition hover:bg-amber-200/15"
          >
            <span
              className={`flex size-8 items-center justify-center rounded-full text-lg transition ${nightLightOn ? "bg-amber-200/25 text-amber-100" : "bg-slate-700/80 text-slate-300"}`}
            >
              {nightLightOn ? "💡" : "🌙"}
            </span>
            {nightLightOn ? "Nightlight is on" : "Nightlight is resting"}
            <span className="absolute inset-0 -z-10 rounded-full soft-glow opacity-0 transition-opacity group-hover:opacity-80" />
          </motion.button>
        </div>
      </header>

      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="relative overflow-hidden rounded-3xl card-blur p-8 shadow-lg shadow-slate-950/50">
          <motion.div
            layout
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            aria-hidden
          />
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-3">
              <motion.h2
                key={activeScene.id}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="text-2xl font-semibold text-amber-100"
              >
                {activeScene.title}
              </motion.h2>
              <div className="flex items-center gap-2 text-sm text-slate-200/80">
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/10">
                  {activeSceneIndex + 1}
                </span>
                of {scenes.length}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeScene.id}-dialogue`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-6"
              >
                <DialogueBubble role="Child" tone="worried">
                  {activeScene.childLine}
                </DialogueBubble>
                <DialogueBubble role="Parent" tone="calm">
                  {activeScene.parentLine}
                </DialogueBubble>
                <motion.div
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  className="rounded-3xl border border-white/10 bg-emerald-400/10 p-5 text-sm text-emerald-100/90"
                >
                  {activeScene.reassurance}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap justify-between gap-3 text-sm text-slate-300/90">
              <button
                onClick={() =>
                  setActiveSceneIndex(
                    (activeSceneIndex - 1 + scenes.length) % scenes.length,
                  )
                }
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:border-white/30 hover:bg-white/10"
              >
                ← Previous whisper
              </button>
              <button
                onClick={() =>
                  setActiveSceneIndex((activeSceneIndex + 1) % scenes.length)
                }
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:border-white/30 hover:bg-white/10"
              >
                Next whisper →
              </button>
            </div>
          </div>
        </article>

        <aside className="space-y-6">
          <motion.div
            key={`${activeScene.id}-lullaby`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-lg shadow-slate-950/40"
          >
            <h3 className="text-lg font-semibold text-amber-100">
              Whispered Lullaby
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200/85">
              {activeScene.lullaby}
            </p>
            <button
              onClick={() => setPlayLullaby((prev) => !prev)}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:bg-white/20"
            >
              {playLullaby ? "⏸ Pause hum" : "▶️ Play soft hum"}
            </button>
            <AnimatePresence>
              {playLullaby && (
                <motion.div
                  key="lullaby-indicator"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-3 rounded-2xl bg-amber-300/10 px-3 py-2 text-xs text-amber-100/90"
                >
                  Soft humming is playing. Lower your volume if little ears are
                  sleepy.
                </motion.div>
              )}
            </AnimatePresence>
            <audio
              ref={lullabyRef}
              preload="auto"
              className="hidden"
              aria-hidden
            >
              <source
                src="https://cdn.pixabay.com/audio/2022/03/10/audio_0bf602f98b.mp3"
                type="audio/mpeg"
              />
            </audio>
          </motion.div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-lg shadow-slate-950/40">
            <h3 className="text-lg font-semibold text-slate-100">
              Bedtime Shield
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-200/80">
              {routineSteps.map((step) => (
                <li
                  key={step.title}
                  className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3"
                >
                  <span className="mt-0.5 text-lg">{step.icon}</span>
                  <div>
                    <p className="font-semibold text-slate-100">{step.title}</p>
                    <p className="mt-1 text-slate-200/80">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-slate-950/50">
        <h3 className="text-lg font-semibold text-slate-100">
          Cozy Proof for Curious Minds
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {soothingFacts.map((fact) => (
            <div
              key={fact}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 text-sm text-slate-200/85"
            >
              {fact}
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-col gap-3 text-center text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>Nightlight Guardian · Keeping bedtime brave and bright.</p>
        <p>Remember: every dream is yours to rewrite.</p>
      </footer>
    </main>
  );
}

type DialogueBubbleProps = {
  children: React.ReactNode;
  role: "Child" | "Parent";
  tone: "worried" | "calm";
};

function DialogueBubble({ children, role, tone }: DialogueBubbleProps) {
  const toneStyles =
    tone === "worried"
      ? "border-rose-300/30 bg-rose-300/15 text-rose-100/90"
      : "border-emerald-300/40 bg-emerald-300/15 text-emerald-100";

  return (
    <motion.div
      layout
      className={`rounded-3xl border px-5 py-4 text-sm leading-relaxed shadow-inner shadow-slate-950/50 ${toneStyles}`}
    >
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/70">
        {role} whisper
      </div>
      {children}
    </motion.div>
  );
}
