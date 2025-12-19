import Generator from '@/components/Generator';

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-12 text-center pt-12">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            Architect.AI
          </span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Generate full-stack software architectures, database schemas, and tech stacks instantly from a simple description.
        </p>
      </header>

      <Generator />
    </main>
  );
}
