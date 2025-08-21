import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Grimório dos Demônios Modernos",
    description:
      "Projeto artístico autoral — horror psicológico + simbolismo. Direção de arte, narrativa e conceito.",
    tech: ["Art", "Story", "Design"],
    demoUrl: "#",
    repoUrl: "https://github.com/aguinaldofs/grimorio-demonios-modernos",
  },
  {
    title: "Kubernetes Cluster Bootstrap",
    description:
      "Automação de provisionamento e deploy em cluster K8s (manifests, RBAC, GitOps, CI).",
    tech: ["K8s", "Docker", "GitOps"],
    demoUrl: "#",
    repoUrl: "https://github.com/aguinaldofs/k8s-cluster-bootstrap",
  },
  {
    title: "API Boilerplate (Java + Spring)",
    description: "Template para microserviços com testes e CI/CD.",
    tech: ["Java", "Spring Boot", "Docker", "K8s"],
    demoUrl: "#",
    repoUrl: "https://github.com/aguinaldofs/api-boilerplate",
  },
  {
    title: "Unity WebGL — Micro Platformer",
    description: "Jogo experimental em Unity. Build WebGL otimizado (Brotli/Gzip + fallback).",
    tech: ["Unity", "C#", "WebGL"],
    demoUrl: "/games/micro-platformer/index.html",
    repoUrl: "https://github.com/aguinaldofs/unity-micro-platformer",
  },
  {
    title: "Generative Art — Sketches",
    description: "Explorações de creative coding com pegada rabiscada (Junji Ito).",
    tech: ["Python"],
    demoUrl: "#",
    repoUrl: "https://github.com/aguinaldofs/gen-art",
  },
];

export default function PortfolioAguinaldo() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-white/10">
      <header className="sticky top-0 z-20 backdrop-blur-md bg-black/50 border-b border-white/5">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-bold tracking-tight text-xl">
            aguinaldo.dev <span className="text-zinc-500">// backend • games</span>
          </a>
          <nav className="flex gap-6 text-sm text-zinc-300">
            <a href="#projects" className="hover:text-white">Projetos</a>
            <a href="#about" className="hover:text-white">Sobre</a>
            <a href="#contact" className="hover:text-white">Contato</a>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-6xl px-4 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Backend • Game Dev <span className="text-zinc-400">/</span> Cloud‑Native
        </motion.h1>
        <p className="mt-4 max-w-2xl text-zinc-300">
          Systems Specialist @ INATEL. Java + Spring → migrando para Go. Docker, Kubernetes, CI/CD. Unity/C# (WebGL).
          Estética artsy com influência de mangá/horror (Junji Ito). Pai de 5 gatos 😼.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="px-4 py-2 rounded-2xl bg-white text-black font-semibold hover:opacity-90">Ver projetos</a>
          <a href="https://www.linkedin.com/in/aguinaldo-fs/" target="_blank" className="px-4 py-2 rounded-2xl border border-white/20 hover:border-white/40">LinkedIn</a>
          <a href="mailto:aguinaldo.junior@inatel.br" className="px-4 py-2 rounded-2xl border border-white/20 hover:border-white/40">Email</a>
          <span className="px-3 py-2 rounded-2xl border border-white/10 text-sm text-zinc-300">Santa Rita do Sapucaí • BR</span>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-zinc-300">
            <span className="font-semibold">Agora:</span> focado em fortalecer portfólio público, remodelando serviços Java/Spring e
            explorando <strong>Go</strong> para componentes de infra. Construindo demos Unity WebGL leves e publicáveis.
          </p>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Projetos em Destaque</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-zinc-300">{p.description}</p>
                </div>
                <div className="flex gap-2 text-xs text-zinc-400 flex-shrink-0">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-xl border border-white/10">{t}</span>
                  ))}
                </div>
              </div>
              <div className="mt-3 flex gap-3">
                {p.demoUrl !== "#" && (
                  <a href={p.demoUrl} className="text-sm underline underline-offset-4 hover:text-white">Live Demo</a>
                )}
                <a href={p.repoUrl} className="text-sm underline underline-offset-4 hover:text-white">Repositório</a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-2 pb-12">
        <details className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <summary className="cursor-pointer font-semibold">Unity WebGL (exemplo)</summary>
          <p className="mt-2 text-sm text-zinc-300">Exporte seu build para <code>/games/micro-platformer/</code> no host/CDN e ele carrega abaixo.</p>
          <div className="mt-4 aspect-video w-full border border-white/10 rounded-2xl overflow-hidden">
            <iframe src="/games/micro-platformer/index.html" className="w-full h-full" allowFullScreen title="Unity WebGL"></iframe>
          </div>
        </details>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Sobre</h2>
        <p className="text-zinc-300 max-w-3xl">
          Engenheiro de Computação (BSc 2021) + Pós em Cloud & Mobile (2024), ambos no INATEL. Backend com Java & Spring, CI/CD e
          deploy em containers/orquestração. Migrando parte do stack para Go. Crio jogos e experimentos em Unity/C# e creative coding em Python.
          Rig atual: RTX 4060 Ti. Moro em Santa Rita do Sapucaí com 5 gatos.
        </p>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Contato</h2>
        <ul className="space-y-2 text-zinc-300">
          <li><span className="text-zinc-400">Email:</span> <a className="underline underline-offset-4" href="mailto:aguinaldo.junior@inatel.br">aguinaldo.junior@inatel.br</a></li>
          <li><span className="text-zinc-400">LinkedIn:</span> <a className="underline underline-offset-4" href="https://www.linkedin.com/in/aguinaldo-fs/" target="_blank">/aguinaldo-fs</a></li>
          <li><span className="text-zinc-400">GitHub:</span> <a className="underline underline-offset-4" href="https://github.com/aguinaldofs" target="_blank">@aguinaldofs</a></li>
        </ul>
      </section>

      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-500">© {new Date().getFullYear()} Aguinaldo — feito com React</div>
      </footer>
    </div>
  );
}