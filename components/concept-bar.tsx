export function ConceptBar() {
  if (process.env.NEXT_PUBLIC_SHOW_CONCEPT_BAR !== "true") {
    return null;
  }

  return (
    <div className="bg-gold py-2.5 text-center text-meta font-semibold tracking-[0.06em] text-plum">
      ✦ CONCEPT V2 — Dr Ganesh Website · Karthick Review ✦
    </div>
  );
}
