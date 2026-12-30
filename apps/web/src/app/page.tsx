import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-10 px-6 py-20">
        <header className="flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">NexTurn</span>
          <ThemeToggle />
        </header>
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm sm:p-12">
          <p className="mb-3 text-sm font-semibold text-brand-primary">
            Reservas y turnos
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Una base simple para organizar tu agenda.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            NexTurn está en preparación. Esta pantalla es el punto de partida
            del producto.
          </p>
        </div>
      </section>
    </main>
  );
}
