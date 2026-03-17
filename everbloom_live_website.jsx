export default function EverBloomWebsite() {
  const programs = [
    {
      title: 'Seedlings',
      description: 'A nurturing foundation for early learners to build confidence, curiosity, and joyful routines for lifelong learning.',
    },
    {
      title: 'Growth Academy',
      description: 'Core academic support designed to strengthen literacy, mathematics, and critical thinking through engaging instruction.',
    },
    {
      title: 'Bloom Enrichment',
      description: 'Creative and hands-on enrichment experiences in STEM, the arts, and collaborative problem-solving.',
    },
    {
      title: 'EverBloom Scholars',
      description: 'Advanced learning opportunities that cultivate leadership, independence, and academic excellence.',
    },
  ];

  const highlights = [
    'Student-centered learning',
    'Whole-child development',
    'Inclusive and nurturing environment',
    'Academic excellence with care',
  ];

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#2F5D50]">
      <header className="sticky top-0 z-30 border-b border-[#dccfb2] bg-[#F4EFE6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/mnt/data/ChatGPT Image Mar 17, 2026, 02_12_43 PM.png"
              alt="EverBloom Educational Center logo"
              className="h-14 w-auto rounded-xl object-contain"
            />
            <div>
              <p className="text-lg font-semibold tracking-wide">EverBloom</p>
              <p className="text-sm text-[#7b6a43]">Educational Center</p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#about" className="transition hover:text-[#7DAA7B]">About</a>
            <a href="#programs" className="transition hover:text-[#7DAA7B]">Programs</a>
            <a href="#why" className="transition hover:text-[#7DAA7B]">Why EverBloom</a>
            <a href="#contact" className="transition hover:text-[#7DAA7B]">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex rounded-full border border-[#d8c28b] bg-white/70 px-4 py-2 text-sm font-medium text-[#7b6a43] shadow-sm">
              Where Learning Blossoms
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              A nurturing place for learners to grow, thrive, and flourish.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#4a5d55]">
              EverBloom Educational Center supports the whole child through meaningful academics,
              caring relationships, and an environment where curiosity, confidence, and excellence can bloom.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-[#2F5D50] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Schedule a Visit
              </a>
              <a
                href="#programs"
                className="rounded-2xl border border-[#2F5D50] bg-white px-6 py-3 text-sm font-semibold text-[#2F5D50] transition hover:-translate-y-0.5"
              >
                Explore Programs
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-[#e3d9c6]">
              <img
                src="/mnt/data/ChatGPT Image Mar 17, 2026, 02_12_43 PM.png"
                alt="EverBloom Educational Center"
                className="h-auto w-full max-w-xl object-contain"
              />
            </div>
          </div>
        </section>

        <section id="about" className="bg-white/70 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">About EverBloom</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">A student-centered environment rooted in growth.</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[#4a5d55]">
                At EverBloom Educational Center, we believe every child deserves a learning environment that is both
                academically strong and deeply nurturing. Our approach supports students as they build knowledge,
                character, confidence, and a love of learning.
              </p>
            </div>
            <div className="grid gap-4">
              {highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-[#e5dcc8] bg-[#F4EFE6] p-5 shadow-sm">
                  <p className="font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="programs" className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">Programs</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">Learning experiences designed to help every child bloom.</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {programs.map((program) => (
                <div key={program.title} className="rounded-[1.75rem] bg-white p-6 shadow-lg ring-1 ring-[#e8decf]">
                  <h3 className="text-xl font-bold">{program.title}</h3>
                  <p className="mt-4 leading-7 text-[#4a5d55]">{program.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="bg-[#2F5D50] py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
            <div className="rounded-[1.75rem] bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold">Nurturing Relationships</h3>
              <p className="mt-4 leading-7 text-white/85">
                We create a welcoming culture where students feel known, valued, and encouraged every day.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold">Meaningful Academics</h3>
              <p className="mt-4 leading-7 text-white/85">
                Instruction is purposeful, engaging, and designed to help learners build strong academic foundations.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold">Whole-Child Focus</h3>
              <p className="mt-4 leading-7 text-white/85">
                We support intellectual, social, and emotional growth so students can flourish with confidence.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-[2rem] bg-white p-10 text-center shadow-xl ring-1 ring-[#e7ddcf]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">Family Partnership</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">A place where families and educators grow together.</h2>
              <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-[#4a5d55]">
                EverBloom is built on trust, communication, and a shared commitment to helping students thrive.
                We partner closely with families to create a supportive and inspiring educational journey.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white/70 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A24A]">Contact</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">Ready to learn more about EverBloom?</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#4a5d55]">
                Connect with us to ask questions, schedule a visit, or learn more about enrollment.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[#F4EFE6] p-8 shadow-lg ring-1 ring-[#e5dcc8]">
              <div className="grid gap-5 text-[#2F5D50]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#7b6a43]">Email</p>
                  <p className="mt-1 text-lg">Add email" everbloomeducationalcenter@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#7b6a43]">Phone</p>
                  <p className="mt-1 text-lg">(385) 476-6430</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#7b6a43]">Hours</p>
                  <p className="mt-1 text-lg">Monday–Friday | 8:00 AM – 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#dccfb2] bg-[#F4EFE6] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center text-sm text-[#4a5d55] md:flex-row md:text-left">
          <p>© 2026 EverBloom Educational Center. All rights reserved.</p>
          <p>Growing minds. Nurturing futures.</p>
        </div>
      </footer>
    </div>
  );
}
