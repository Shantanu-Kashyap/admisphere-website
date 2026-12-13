import { PageHero } from "./PageHero";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({ title, intro, sections, updated }: { title: string; intro: string; sections: LegalSection[]; updated: string }) {
  return (
    <>
      <PageHero crumb={title} title={title} text={intro} />
      <section className="py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <p className="text-sm text-muted">Last updated: {updated}</p>
          <div className="mt-8 space-y-9">
            {sections.map((s, i) => (
              <div key={s.heading}>
                <h2 className="text-xl font-extrabold text-navy-950 sm:text-2xl">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-navy-800">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
