import { loadingScreenData } from "@/lib/data";

// Runs while the HTML is parsed, before first paint. Without it (no JS, repeat visit,
// reduced motion) the loader stays hidden and the hero does not wait.
const BOOT_SCRIPT = `try{if(!localStorage.getItem("anush_portfolio_visited")){localStorage.setItem("anush_portfolio_visited","true");if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var c=document.documentElement.classList;c.add("boot");setTimeout(function(){c.remove("boot")},4000)}}}catch(e){}`;

export default function LoadingScreen() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      <div aria-hidden="true" className="loader fixed inset-0 z-[9999] bg-[#080810] items-center justify-center font-mono">
        <div className="flex flex-col gap-1.5 px-8 text-[13px]">
          {loadingScreenData.lines.map((line) => (
            <div key={line.prefix} className="loader-line flex gap-4" style={{ animationDelay: `${line.delay}ms` }}>
              <span className="w-12 shrink-0 text-[#8f88ff]">{line.prefix}</span>
              <span className={line.cls}>{line.text}</span>
            </div>
          ))}
        </div>
        <div className="loader-bar absolute bottom-0 left-0 w-full h-0.5 bg-[#8f88ff]" />
      </div>
    </>
  );
}
