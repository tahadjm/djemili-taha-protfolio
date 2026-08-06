import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";
import { TechIcon } from "@/components/shared/tech-icon";
import { techStack } from "@/data/tech-stack";
import { techStackMeta } from "@/data/tech-meta";

function StackOrbit() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 42 }}>
      <ambientLight intensity={1.1} />
      <pointLight position={[3, 2, 4]} intensity={15} color="#ffe93a" />
      <pointLight position={[-4, -1, 3]} intensity={10} color="#6f8cff" />
      <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.1}>
        <mesh rotation={[0.3, -0.4, 0]}>
          <icosahedronGeometry args={[1.15, 5]} />
          <MeshDistortMaterial
            color="#7f98ed"
            distort={0.32}
            speed={1.6}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
      </Float>
      <Float speed={2.2} rotationIntensity={1.8} floatIntensity={0.8}>
        <mesh position={[1.55, -0.7, 0.15]} scale={0.24}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#ffe93a" emissive="#ad8e00" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <Sparkles count={32} scale={5} size={2} speed={0.25} color="#ffffff" />
    </Canvas>
  );
}

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute right-[-12rem] top-[-7rem] h-[30rem] w-[30rem] opacity-70 sm:right-[-4rem]">
        <StackOrbit />
      </div>

      <MaxWidthWrapper className="relative">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/75">
            <span className="h-px w-8 bg-current opacity-60" />
            Tech stack / 04
          </div>
          <h2 className="mt-6 font-display text-5xl leading-[0.9] text-white sm:text-6xl md:text-7xl">
            Pragmatic tools built for
            <br />
            production stability.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            A focused toolkit for turning product ideas into fast, scalable, and maintainable
            software.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {techStack.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06}>
              <article className="group h-full rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-highlight/80 hover:bg-white/[0.08] sm:p-7">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-highlight">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-3xl leading-none text-white">
                      {group.category}
                    </h3>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/20 text-xs font-medium text-white/70">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                  {group.description}
                </p>
                <ul
                  className="mt-7 grid grid-cols-2 gap-2"
                  aria-label={`${group.category} technologies`}
                >
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex min-w-0 items-center gap-2.5 rounded-lg bg-black/20 px-3 py-2.5 text-sm text-white/90"
                    >
                      <TechIcon tech={tech} color="ffffff" className="h-5 w-5 shrink-0" />
                      <span className="truncate">{techStackMeta[tech].label}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
