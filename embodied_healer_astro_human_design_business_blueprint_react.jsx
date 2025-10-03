import React from "react";

// EmbodiedBlueprint.jsx
// Single-file React component for a landing/education page
// Built with Tailwind CSS utility classes. Replace placeholder text, images, and links.

export default function EmbodiedBlueprint() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 antialiased">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-300 to-indigo-400 flex items-center justify-center text-white font-semibold">BH</div>
          <div>
            <h1 className="text-lg font-semibold">The Embodied Healer</h1>
            <p className="text-sm text-slate-500">Astrology + Human Design for Healers & Coaches</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#how" className="hover:underline">How it helps</a>
          <a href="#blueprint" className="hover:underline">Your Business Blueprint</a>
          <a href="#offers" className="hover:underline">Services</a>
          <a href="#signup" className="bg-indigo-600 text-white py-2 px-4 rounded-md shadow">Get a Reading</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Your energetic blueprint as a roadmap to leadership.</h2>
            <p className="mt-4 text-lg text-slate-600">Combine astrology and Human Design to understand your unique strengths, ideal business model, communication style, and how to create offers that flow — especially crafted for healers, coaches and intuitive entrepreneurs.</p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <strong>Know your niche</strong>
                <div className="text-sm text-slate-500">Use your chart to see where you belong and who you serve best.</div>
              </li>
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <strong>Design aligned offers</strong>
                <div className="text-sm text-slate-500">Structure programs that match your authority energy and magnetize ideal clients.</div>
              </li>
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <strong>Communicate with clarity</strong>
                <div className="text-sm text-slate-500">Speak in a way that resonates with your clients and converts with integrity.</div>
              </li>
              <li className="bg-white p-4 rounded-lg shadow-sm">
                <strong>Lead sustainably</strong>
                <div className="text-sm text-slate-500">Plan your day, launches and collaborations around your energy cycles.</div>
              </li>
            </ul>

            <div className="mt-8 flex gap-4">
              <a href="#signup" className="inline-block bg-indigo-600 text-white py-3 px-6 rounded-lg shadow">Get your blueprint</a>
              <a href="#blueprint" className="inline-block border border-indigo-200 py-3 px-6 rounded-lg">See sample insights</a>
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 p-8 shadow-inner">
            <div className="aspect-[4/3] bg-white rounded-xl flex items-center justify-center border-dashed border-2 border-slate-100"> 
              {/* Replace this placeholder with an actual Human Design chart image or natal chart embed */}
              <div className="text-slate-400 text-center p-6">
                <div className="text-sm">Placeholder</div>
                <div className="text-lg font-medium mt-2">Human Design / Natal Chart</div>
                <div className="text-xs mt-2">Upload your chart or integrate a chart widget here.</div>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-600">
              <strong className="block">How it works</strong>
              <ol className="list-decimal list-inside mt-2">
                <li>Book a reading and submit birth data.</li>
                <li>Receive a visual chart + 10–15 page personalized blueprint.</li>
                <li>Get a 45–60 minute strategy session that turns that blueprint into action.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* HOW IT HELPS */}
        <section id="how" className="mt-16 bg-white p-8 rounded-xl shadow">
          <h3 className="text-2xl font-semibold">Why Astrology + Human Design matters for healers & coaches</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold">Clarity of Calling</h4>
              <p className="text-sm text-slate-600 mt-2">Your chart highlights your soul themes and gifts so you can craft offers that feel inevitable and joyful to deliver.</p>
            </div>
            <div>
              <h4 className="font-semibold">Aligned Marketing</h4>
              <p className="text-sm text-slate-600 mt-2">Know how to show up differently — the right platforms, messaging tone, and cadence for your energy.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Sustainable Leadership</h4>
              <p className="text-sm text-slate-600 mt-2">Plan launches, collaborations and content around your energetic rhythms to prevent burnout and stay magnetized.</p>
            </div>
          </div>
        </section>

        {/* SAMPLE BLUEPRINT */}
        <section id="blueprint" className="mt-12">
          <h3 className="text-2xl font-semibold">Sample insights from a Business Blueprint</h3>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <article className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold">Astrology: Where to Lead</h4>
              <p className="text-sm text-slate-600 mt-2">We look at your Sun/Moon/Ascendant + 2nd, 6th & 10th houses to identify your natural authority, daily service rhythm, and the kind of products that sell for you.
              </p>
              <ul className="mt-4 text-sm text-slate-600 list-disc list-inside">
                <li>Sun in practical signs → packaged programs & systems</li>
                <li>Prominent 10th house → public leadership & signature offers</li>
                <li>Moon placements → launch timing tied to emotional cycles</li>
              </ul>
            </article>

            <article className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold">Human Design: How you sell</h4>
              <p className="text-sm text-slate-600 mt-2">Your Type (Manifestor/Generator/Projector/Reflector) and Strategy show the path to effortless conversion and the environments where you thrive.</p>
              <ul className="mt-4 text-sm text-slate-600 list-disc list-inside">
                <li>Projectors → invitations, refined offers, high-ticket 1:1</li>
                <li>Generators → community, subscription models, step-by-step transformation</li>
                <li>Manifestors → launch-focused, short signature activations</li>
              </ul>
            </article>
          </div>

          <div className="mt-8 bg-indigo-50 p-6 rounded-lg">
            <p className="text-sm text-slate-700">Example takeaway: <strong>"As a Generator with a Taurus Sun and strong 2nd-house activity, your highest-income path is creating a subscription that teaches steady, sensual embodiment practices — price it for retention, not churn."</strong></p>
          </div>
        </section>

        {/* OFFERS */}
        <section id="offers" className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Starter Blueprint</h4>
            <p className="text-sm text-slate-600 mt-2">Short chart review + 20-page business blueprint (email follow-up)</p>
            <div className="mt-4 font-semibold">Great for: New coaches</div>
            <div className="mt-4 flex gap-2">
              <a className="text-sm px-4 py-2 border rounded">Book</a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Signature Reading + Strategy</h4>
            <p className="text-sm text-slate-600 mt-2">Full natal + Human Design session with a 60-min application call to design offers and a 30-day content plan.</p>
            <div className="mt-4 font-semibold">Great for: Mid-stage healers</div>
            <div className="mt-4 flex gap-2">
              <a className="text-sm px-4 py-2 border rounded">Book</a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="font-semibold">Certification Cohort</h4>
            <p className="text-sm text-slate-600 mt-2">Learn to read charts with a business lens and deliver Blueprints to your clients — includes templates and a launch checklist.</p>
            <div className="mt-4 font-semibold">Great for: Healers who want to teach</div>
            <div className="mt-4 flex gap-2">
              <a className="text-sm px-4 py-2 border rounded">Apply</a>
            </div>
          </div>
        </section>

        {/* SIGNUP / LEAD MAGNET */}
        <section id="signup" className="mt-12 bg-white p-8 rounded-xl shadow">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold">Free downloadable: "Your 7-Day Energetic Launch Plan"</h3>
              <p className="text-sm text-slate-600 mt-2">Enter your name and email to receive a 7-day plan that aligns your launch with your moon cycle and Human Design type.</p>
            </div>

            <form className="mt-6 md:mt-0 flex gap-2">
              <input aria-label="name" placeholder="Your name" className="px-4 py-3 rounded-md border" />
              <input aria-label="email" placeholder="Email" className="px-4 py-3 rounded-md border" />
              <button className="bg-indigo-600 text-white px-5 py-3 rounded-md">Send</button>
            </form>
          </div>

          <p className="text-xs text-slate-500 mt-4">Tip: Connect this form to your email provider (Mailchimp/ConvertKit/Klaviyo) to automate delivery.</p>
        </section>

        {/* FAQ */}
        <section className="mt-12">
          <h3 className="text-2xl font-semibold">FAQ</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <strong>Do I need an astrology background?</strong>
              <p className="text-sm text-slate-600 mt-2">No. We translate technical chart details into practical business actions specific to healers & coaches.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <strong>How is Human Design used?</strong>
              <p className="text-sm text-slate-600 mt-2">We use Type, Strategy, Authority and defined centers to design how you show up, sell, and structure offers.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <strong>Is this spiritual or tactical?</strong>
              <p className="text-sm text-slate-600 mt-2">Both — we blend embodied tools (breath, somatics) with business strategy so you can scale without draining your nervous system.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <strong>Can I use this for team hiring?</strong>
              <p className="text-sm text-slate-600 mt-2">Yes. Chart insights can help you delegate, hire, and collaborate with aligned energy.</p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-16 border-t pt-8 pb-12 text-sm text-slate-500">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="font-semibold">The Embodied Healer</div>
              <div className="mt-1">Movement • Breath • Sound • Energetic Business</div>
            </div>

            <div className="flex gap-6">
              <a className="hover:underline">Instagram</a>
              <a className="hover:underline">Podcast</a>
              <a className="hover:underline">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

/*
  Quick editing notes:
  - Replace placeholders (chart image, links, book buttons) with real assets.
  - Hook the lead form to your email CRM; if using ConvertKit/Stripe, place the embed code in the form area.
  - To integrate a Human Design chart widget or an astrology chart, place the embed <iframe> or script in the placeholder box.
  - For server-side rendering (Next.js), rename file to page component and add proper Head metadata.
*/
