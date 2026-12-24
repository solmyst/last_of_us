import { GitBranch } from "lucide-react";
import { footerData } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border-default">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[12px] text-text-tertiary">
        <a href="https://github.com/solmyst/last_of_us" target="_blank" className="flex items-center gap-2 hover:text-accent transition-colors group">
          <GitBranch className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
          solmyst/last_of_us
        </a>
        <span>{footerData.location}</span>
        <span>{footerData.status}</span>
      </div>
    </footer>
  );
}
