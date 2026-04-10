const whyWfRemote = [
  'Explore new places while earning',
  'Find flexible, temporary jobs',
  'Connect with local businesses easily',
  'Quick and simple job matching',
];

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-blue-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-orange-600">
              About WFRemote
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
              Turn your travel into an experience that pays.
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-gray-600">
              WFRemote is a work-and-explore platform designed for people who want to travel,
              experience new places, and earn at the same time. We help people discover
              temporary, location-based work opportunities in the places they want to visit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_0.9fr] lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="mb-5 text-3xl font-bold">About Us</h2>
            <div className="space-y-5 text-base leading-8 text-gray-600">
              <p>
                WFRemote is a work-and-explore platform designed for people who want to
                travel, experience new places, and earn at the same time. We believe that
                exploring the world should not be limited by finances or long-term
                commitments. That is why WFRemote connects individuals with temporary,
                location-based work opportunities in the places they want to visit.
              </p>
              <p>
                Whether you are a traveler seeking short-term jobs, a student looking for
                real-world experience, or someone who simply wants a change of environment,
                WFRemote makes it possible to work wherever you go. From small local
                businesses to unique project-based roles, our platform helps you find
                flexible work that fits your journey.
              </p>
              <p>
                At the same time, WFRemote supports businesses and individuals by providing
                access to reliable, short-term talent exactly when and where they need it.
                This creates a win-win ecosystem where explorers gain experience and income,
                while businesses get work done efficiently.
              </p>
            </div>
          </div>

          <aside className="rounded-3xl bg-gray-900 p-8 text-white shadow-sm">
            <h2 className="mb-5 text-3xl font-bold">Why WFRemote?</h2>
            <ul className="space-y-4">
              {whyWfRemote.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-white/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Mission
            </p>
            <h2 className="mb-5 text-3xl font-bold">Work freely. Explore deeply.</h2>
            <div className="space-y-5 text-base leading-8 text-gray-600">
              <p>
                WFRemote is an innovative platform designed for digital nomads,
                freelancers, and remote workers who want to explore the diverse
                landscapes and vibrant culture of India while maintaining their
                professional productivity.
              </p>
              <p>
                We believe that work does not have to be confined to a single location.
                Our mission is to connect remote workers with inspiring workspaces across
                India&apos;s most beautiful and developing cities, enabling them to live
                their best lives while building meaningful careers.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-red-500 p-8 text-white shadow-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              Our Vision
            </p>
            <h2 className="mb-5 text-3xl font-bold">Every destination can become an opportunity.</h2>
            <p className="text-base leading-8 text-white/90">
              To create a future where work is not tied to one place, and exploration is
              not limited by money, where every destination becomes an opportunity.
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
              Join WFRemote
            </p>
            <p className="mt-2 text-lg font-medium text-white">
              Turn your travel into an experience that pays.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
