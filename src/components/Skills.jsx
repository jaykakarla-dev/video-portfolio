export default function Skills() {
  return (
    <section id="skills" className="bg-neutral-100 text-black px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-4xl font-bold">Skills</h2>
        <dl className="grid gap-6 md:grid-cols-2">
          <div><dt className="font-bold">Web development</dt><dd>React, WordPress, Business websites</dd></div>
          <div><dt className="font-bold">Software and automation</dt><dd>AI workflows, ERP systems, Billing applications</dd></div>
          <div><dt className="font-bold">Digital marketing</dt><dd>Google Ads, Meta Ads, Campaign reporting</dd></div>
          <div><dt className="font-bold">Sales operations</dt><dd>CRM, Inventory, POS</dd></div>
        </dl>
      </div>
    </section>
  );
}
