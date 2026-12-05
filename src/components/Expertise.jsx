export default function Expertise() {
  return (
    <section id="expertise" className="bg-neutral-100 text-black px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-4xl font-bold">Experience</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          <li key="Jubilant International"><h3 className="font-bold">IT Support Specialist</h3><p>Jubilant International · Jan 2024 – present</p></li>
          <li key="Falconova Marketing Solutions"><h3 className="font-bold">Founder</h3><p>Falconova Marketing Solutions · Oct 2022 – present</p></li>
          <li key="Thyrocare Technologies"><h3 className="font-bold">Business Development Team Lead</h3><p>Thyrocare Technologies · May – Sep 2022</p></li>
          <li key="Lenskart"><h3 className="font-bold">Sales Associate to Store Manager</h3><p>Lenskart · 2016 – 2022</p></li>
        </ul>
      </div>
    </section>
  );
}
