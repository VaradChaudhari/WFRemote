const contactWays = [
  {
    title: 'Email Us',
    value: 'hello@wfremote.in',
    description: 'Reach out for partnerships, support, or general questions.',
  },
  {
    title: 'Call Support',
    value: '+91 98765 43210',
    description: 'Talk to our team for urgent booking or workspace help.',
  },
  {
    title: 'Visit Us',
    value: 'Bengaluru, India',
    description: 'Built for remote workers, travelers, and growing local businesses.',
  },
];

export default function Contact() {
  return (
    <main className="bg-[linear-gradient(180deg,#fff8f1_0%,#ffffff_38%,#f7fbff_100%)]">
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
            Contact Us
          </p>
          <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Let&apos;s help you work, travel, and explore with confidence.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Whether you want help finding opportunities, connecting with local
            businesses, or understanding how WFRemote works, our team is here to help.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-gray-900 p-8 text-white shadow-xl shadow-gray-900/10">
              <h2 className="text-2xl font-bold">Get in touch</h2>
              <p className="mt-3 text-sm leading-7 text-white/75">
                We usually reply within one business day. Share a few details and we&apos;ll
                point you in the right direction quickly.
              </p>

              <div className="mt-8 space-y-4">
                {contactWays.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
                      {item.title}
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-orange-100 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Why contact WFRemote?</h3>
              <div className="mt-4 space-y-3 text-sm leading-7 text-gray-600">
                <p>Get help with temporary jobs, travel-friendly work, and platform support.</p>
                <p>Connect faster with opportunities that match your location and journey.</p>
                <p>Receive guidance for partnerships, hiring needs, and remote-work plans.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-xl shadow-blue-100/40 sm:p-10">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                Send a message
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">We&apos;d love to hear from you</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Fill out the form below and our team will get back to you soon.
              </p>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-800">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-800">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-gray-800">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What would you like help with?"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-800">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Tell us a little more about your question or requirement"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-gray-500">
                  By sending this form, you agree to be contacted by the WFRemote team.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
