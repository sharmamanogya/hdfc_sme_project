import { Bell, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">H</span>
        </div>
        <span className="font-bold text-foreground">HDFC Bank</span>
      </div>

      <nav className="flex items-center gap-6">
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          Help
        </a>
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          Contact Us
        </a>
        <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 transition-colors">
          <Bell className="w-4 h-4" />
        </button>
        <button className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 transition-colors">
          <User className="w-4 h-4" />
        </button>
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
          <span className="text-orange-600 font-medium text-sm">AJ</span>
        </div>
      </nav>
    </header>
  );
}
