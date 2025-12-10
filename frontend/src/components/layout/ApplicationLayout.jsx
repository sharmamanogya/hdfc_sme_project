import { Navbar } from "./Navbar";

export function ApplicationLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="p-8">
        {children}
      </main>
    </div>
  );
}
