import { useEffect, useState } from "react";
import heroImage from "./assets/muralha-china.png";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "História", href: "#historia" },
  { label: "Cultura", href: "#cultura" },
  { label: "Destinos", href: "#destinos" },
  { label: "Curiosidades", href: "#curiosidades" },
];

const destinations = [
  {
    number: "01",
    place: "Pequim",
    chinese: "北京",
    description:
      "Onde palácios imperiais convivem com a energia criativa de uma metrópole contemporânea.",
    accent: "from-[#8b191b] to-[#d23a2f]",
  },
  {
    number: "02",
    place: "Guilin",
    chinese: "桂林",
    description:
      "Montanhas cársticas, rios serenos e paisagens que parecem ter saído de uma pintura.",
    accent: "from-[#163b36] to-[#377361]",
  },
  {
    number: "03",
    place: "Xangai",
    chinese: "上海",
    description:
      "Arquitetura futurista, bairros históricos e um horizonte que nunca deixa de surpreender.",
    accent: "from-[#25344b] to-[#657894]",
  },
];

const facts = [
  {
    value: "5.000+",
    label: "anos de história",
    text: "Uma das civilizações contínuas mais antigas do mundo.",
  },
  {
    value: "56",
    label: "grupos étnicos",
    text: "Uma diversidade que transforma línguas, costumes e sabores.",
  },
  {
    value: "24",
    label: "termos solares",
    text: "O calendário tradicional acompanha os ciclos da natureza.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFact, setActiveFact] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActiveFact((current) => (current + 1) % facts.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#f4efe5] text-[#201b17]">
      <section
        id="inicio"
        className="relative min-h-[760px] bg-[#171816] text-white lg:min-h-screen"
      >
        <img
          src={heroImage}
          alt="A Grande Muralha da China ao nascer do sol"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,12,11,.9)_0%,rgba(10,12,11,.55)_42%,rgba(10,12,11,.04)_76%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,12,11,.62)_0%,transparent_42%)]" />

        <header className="relative z-20 border-b border-white/20">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-6 lg:px-10">
            <a
              href="#inicio"
              className="flex items-center gap-3"
              onClick={closeMenu}
              aria-label="China, início"
            >
              <span className="grid size-10 place-items-center rounded-full border border-[#e3b64b] font-serif text-xl text-[#e3b64b]">
                中
              </span>
              <span className="font-serif text-xl tracking-[0.22em] uppercase">China</span>
            </a>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium tracking-[0.16em] text-white/80 uppercase transition hover:text-[#efc85f]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="relative z-30 flex size-11 flex-col items-center justify-center gap-1.5 border border-white/25 lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                className={`h-px w-5 bg-white transition ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-white transition ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>

          {menuOpen && (
            <nav className="absolute left-0 top-full flex w-full flex-col border-t border-white/10 bg-[#151714]/95 px-6 py-8 backdrop-blur-lg lg:hidden">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="border-b border-white/10 py-4 font-serif text-2xl"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1320px] items-center px-6 pb-16 pt-20 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#e4b747]" />
              <p className="text-xs font-semibold tracking-[0.32em] text-[#efc85f] uppercase">
                Um país, mil descobertas
              </p>
            </div>
            <h1 className="font-serif text-[clamp(4.4rem,10vw,9.5rem)] leading-[0.78] tracking-[-0.06em]">
              China
              <span className="mt-6 block text-[0.35em] font-normal italic tracking-[-0.02em] text-white/90">
                onde o tempo encontra o futuro
              </span>
            </h1>
            <p className="mt-10 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              Uma viagem por tradições milenares, paisagens monumentais e cidades que reinventam o
              amanhã.
            </p>
            <a
              href="#historia"
              className="group mt-9 inline-flex items-center gap-6 bg-[#b32125] px-7 py-4 text-xs font-bold tracking-[0.2em] uppercase transition hover:bg-[#d02d30]"
            >
              Comece a jornada
              <span className="w-5 transition-transform group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 text-xs tracking-[0.15em] text-white/60 uppercase md:flex lg:right-10">
          <span>Explore</span>
          <span className="h-px w-16 bg-white/40" />
          <span className="[writing-mode:vertical-rl]">向下</span>
        </div>
      </section>

      <section id="historia" className="relative scroll-mt-20 py-24 md:py-36">
        <div className="absolute right-[-1rem] top-4 select-none font-serif text-[12rem] leading-none text-[#b32125]/5 md:text-[22rem]">
          古
        </div>
        <div className="relative mx-auto grid max-w-[1200px] gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <p className="section-kicker">Uma história viva</p>
            <h2 className="section-title mt-5">Cinco milênios em constante movimento.</h2>
          </div>
          <div className="lg:pt-14">
            <p className="max-w-2xl font-serif text-2xl leading-relaxed text-[#51483f] md:text-3xl">
              Das primeiras dinastias às megacidades do século XXI, a China construiu uma identidade
              singular: profunda em suas raízes e incansável na busca pelo novo.
            </p>
            <div className="mt-12 grid gap-px bg-[#cfc5b5] sm:grid-cols-3">
              {[
                ["221 a.C.", "Unificação imperial"],
                ["618", "Dinastia Tang"],
                ["Hoje", "Tradição e inovação"],
              ].map(([year, label]) => (
                <div key={year} className="bg-[#f4efe5] py-6 sm:px-6">
                  <strong className="block font-serif text-3xl text-[#9f2225]">{year}</strong>
                  <span className="mt-2 block text-xs tracking-[0.12em] text-[#6f665c] uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="cultura" className="scroll-mt-20 bg-[#162e2a] py-24 text-[#f7f1e5] md:py-32">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-kicker text-[#ddad3a]">Alma chinesa</p>
              <h2 className="section-title mt-5 max-w-2xl text-[#f7f1e5]">
                A cultura está nos detalhes.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/60">
              Gestos, rituais e conhecimentos transmitidos entre gerações revelam diferentes formas
              de ver o mundo.
            </p>
          </div>

          <div className="mt-16 grid border-y border-white/15 md:grid-cols-3">
            {[
              {
                icon: "茶",
                title: "A arte do chá",
                text: "Mais do que uma bebida: um ritual de presença, hospitalidade e harmonia.",
              },
              {
                icon: "書",
                title: "Caligrafia",
                text: "Cada traço equilibra disciplina e expressão em uma arte praticada há milênios.",
              },
              {
                icon: "味",
                title: "Sabores regionais",
                text: "Oito grandes tradições culinárias contam histórias através de aromas e texturas.",
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`group py-10 md:px-10 md:py-14 ${index > 0 ? "border-t border-white/15 md:border-l md:border-t-0" : ""}`}
              >
                <div className="mb-12 flex items-start justify-between">
                  <span className="font-serif text-5xl text-[#ddad3a]">{item.icon}</span>
                  <span className="text-xs text-white/30">0{index + 1}</span>
                </div>
                <h3 className="font-serif text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">{item.text}</p>
                <div className="mt-8 h-px w-10 bg-[#ddad3a] transition-all duration-500 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="destinos" className="scroll-mt-20 py-24 md:py-36">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="text-center">
            <p className="section-kicker">Lugares inesquecíveis</p>
            <h2 className="section-title mx-auto mt-5 max-w-3xl">Três destinos, três universos.</h2>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.place}
                className="group relative min-h-[430px] overflow-hidden bg-[#ded5c6] p-8"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${destination.accent} opacity-95 transition duration-700 group-hover:scale-105`}
                />
                <div className="absolute -bottom-8 -right-2 font-serif text-[11rem] leading-none text-white/8 transition-transform duration-700 group-hover:-translate-y-4">
                  {destination.chinese.slice(0, 1)}
                </div>
                <div className="relative flex h-full flex-col text-white">
                  <div className="flex items-center justify-between text-xs tracking-[0.18em] text-white/60">
                    <span>{destination.number}</span>
                    <span>{destination.chinese}</span>
                  </div>
                  <div className="mt-auto">
                    <h3 className="font-serif text-5xl">{destination.place}</h3>
                    <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
                      {destination.description}
                    </p>
                    <a
                      href="#curiosidades"
                      className="mt-7 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.15em] uppercase"
                    >
                      Descobrir
                      <span className="w-5">
                        <ArrowIcon />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="curiosidades"
        className="relative scroll-mt-20 bg-[#b22226] py-24 text-white md:py-32"
      >
        <div className="absolute inset-0 pattern opacity-15" />
        <div className="relative mx-auto grid max-w-[1160px] items-center gap-16 px-6 md:grid-cols-2 lg:px-10">
          <div>
            <p className="text-xs font-bold tracking-[0.24em] text-[#f1cf73] uppercase">
              Você sabia?
            </p>
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-[-0.04em] md:text-7xl">
              Um país de grandes números.
            </h2>
            <div className="mt-10 flex gap-3">
              {facts.map((fact, index) => (
                <button
                  type="button"
                  key={fact.value}
                  onClick={() => setActiveFact(index)}
                  aria-label={`Ver curiosidade ${index + 1}`}
                  className={`h-1 transition-all ${activeFact === index ? "w-12 bg-[#f1cf73]" : "w-6 bg-white/30"}`}
                />
              ))}
            </div>
          </div>
          <div className="border-l border-white/25 pl-8 md:pl-14">
            <p className="font-serif text-[clamp(5rem,12vw,9rem)] leading-none text-[#f1cf73]">
              {facts[activeFact].value}
            </p>
            <p className="mt-3 text-lg font-semibold tracking-[0.16em] uppercase">
              {facts[activeFact].label}
            </p>
            <p className="mt-6 max-w-sm leading-7 text-white/70">{facts[activeFact].text}</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#111b19] px-6 py-12 text-white lg:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full border border-[#d5a631] font-serif text-[#d5a631]">
              中
            </span>
            <span className="font-serif text-lg tracking-[0.2em] uppercase">China</span>
          </a>
          <p className="text-xs leading-6 text-white/40">
            Uma experiência digital sobre história, cultura e descobertas.
          </p>
          <a
            href="#inicio"
            className="text-xs font-semibold tracking-[0.16em] text-[#d5a631] uppercase"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
