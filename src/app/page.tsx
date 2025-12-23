export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 overflow-hidden">
      <section className="relative z-10 flex flex-col items-center text-center gap-8 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="space-y-4">
          <div className="inline-block rounded-full bg-secondary/50 px-3 py-1 text-sm font-medium text-secondary-foreground backdrop-blur-sm border border-secondary">
            Disponível para novos projetos
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent pb-2">
            Arquitetura Front-end <br className="hidden md:block" />
            <span className="text-foreground">&</span> Inteligência Artificial
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-[640px] mx-auto leading-relaxed">
            Construindo interfaces digitais resilientes e sistemas escaláveis com Next.js 14, React Server Components e Design Systems avançados.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          <button className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
            Explorar Projetos
          </button>
          <button className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-transparent px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
            Sobre Mim
          </button>
        </div>
      </section>

      {/* Background Gradient Effect */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-background [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] opacity-20" />
    </main>
  );
}
