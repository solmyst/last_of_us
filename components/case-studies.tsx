import { caseStudies } from "@/lib/data";

const steps = [["Problem", "problem"], ["What I did", "whatIDid"], ["Result", "result"]] as const;

export default function CaseStudies() {
  return (
    <section id="case-studies" className="pb-16 md:pb-24 max-w-7xl mx-auto px-6">
      <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-8">Three things I shipped at Park+</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {caseStudies.map((study) => (
          <article key={study.id} className="flex flex-col bg-bg-surface border border-border-default rounded-3xl p-6 md:p-8">
            <p className="font-mono text-xs text-text-secondary">{study.period}</p>
            <h3 className="mt-2 text-xl font-bold text-text-primary leading-snug">{study.title}</h3>
            <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {study.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse">
                  <dt className="text-xs text-text-secondary">{metric.label}</dt>
                  <dd className="text-2xl font-bold text-accent">{metric.value}</dd>
                </div>
              ))}
            </dl>
            {steps.map(([label, key]) => (
              <div key={key} className="mt-5">
                <h4 className="text-sm font-bold text-text-primary">{label}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-text-secondary">{study[key]}</p>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
