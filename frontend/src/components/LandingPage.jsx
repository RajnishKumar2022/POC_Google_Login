function CheckIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
    </svg>
  )
}

function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#17251f]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-12">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Daymark home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244c3b] text-white">
            <CheckIcon className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">daymark</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#66736c] md:flex">
          <a className="transition hover:text-[#244c3b]" href="#features">Features</a>
          <a className="transition hover:text-[#244c3b]" href="#how-it-helps">Why a to-do list?</a>
          <a className="transition hover:text-[#244c3b]" href="#use-cases">Who it&apos;s for</a>
        </nav>
        <a
          href="#get-started"
          className="rounded-full bg-[#244c3b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#173a2b]"
        >
          Get started
        </a>
      </header>

      <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-32 lg:pt-20">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8dd] bg-[#f0f6ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#416b50]">
            <span className="h-2 w-2 rounded-full bg-[#77a77d]" />
            A little more calm, every day
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
            Make room for
            <span className="block font-serif italic font-normal text-[#598064]">what matters.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#66736c]">
            Big plans, tiny errands, and all the little things in between—get them out of your head
            and into a to-do list that helps you move through the day with more focus and less fuss.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              id="get-started"
              href="#features"
              className="rounded-full bg-[#244c3b] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#244c3b]/15 transition hover:-translate-y-0.5 hover:bg-[#173a2b]"
            >
              Find your flow
              <span aria-hidden="true" className="ml-2">→</span>
            </a>
            <a href="#how-it-helps" className="px-3 py-3 text-sm font-semibold text-[#416b50] transition hover:text-[#173a2b]">
              See how it helps
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#66736c]">
            <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064]" /> Clear your mind</span>
            <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064]" /> Find your next step</span>
            <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064]" /> Celebrate progress</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#e7efdf] blur-3xl" />
          <div className="absolute -bottom-12 -left-8 h-52 w-52 rounded-full bg-[#f4e7d2] blur-3xl" />
          <div className="relative rotate-1 rounded-[2rem] border border-[#e9e8df] bg-white p-5 shadow-[0_28px_80px_-35px_rgba(31,57,43,0.3)] sm:p-7">
            <div className="flex items-center justify-between border-b border-[#f0f0eb] pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#91a095]">Tuesday, May 14</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">A good day to begin.</h2>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f0f6ef] text-lg">☀</span>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-semibold text-[#526158]">Today&apos;s focus</p>
              <p className="text-xs font-medium text-[#91a095]">2 of 5 done</p>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#edf0eb]">
              <div className="h-full w-2/5 rounded-full bg-[#6f9a72]" />
            </div>
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-3 rounded-2xl bg-[#f8faf6] p-3.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#6f9a72] text-white"><CheckIcon className="h-3.5 w-3.5" /></span>
                <span className="flex-1 text-sm text-[#9aa59c] line-through">Water the balcony plants</span>
                <span className="rounded-full bg-[#e7f0e5] px-2.5 py-1 text-[10px] font-semibold text-[#547a59]">HOME</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-[#f8faf6] p-3.5">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#6f9a72] text-white"><CheckIcon className="h-3.5 w-3.5" /></span>
                <span className="flex-1 text-sm text-[#9aa59c] line-through">Send the project notes</span>
                <span className="rounded-full bg-[#edf0fa] px-2.5 py-1 text-[10px] font-semibold text-[#6572a0]">WORK</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#e8eee5] p-3.5">
                <span className="h-5 w-5 rounded-full border-2 border-[#c6d2c7]" />
                <span className="flex-1 text-sm font-medium">Pick up something for dinner</span>
                <span className="rounded-full bg-[#fbf0df] px-2.5 py-1 text-[10px] font-semibold text-[#9a7545]">LIFE</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#e8eee5] p-3.5">
                <span className="h-5 w-5 rounded-full border-2 border-[#c6d2c7]" />
                <span className="flex-1 text-sm font-medium">Take a proper lunch break</span>
                <span className="rounded-full bg-[#fbf0df] px-2.5 py-1 text-[10px] font-semibold text-[#9a7545]">YOU</span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#e8eee5] p-3.5">
                <span className="h-5 w-5 rounded-full border-2 border-[#c6d2c7]" />
                <span className="flex-1 text-sm font-medium">Read a few pages before bed</span>
                <span className="rounded-full bg-[#fbf0df] px-2.5 py-1 text-[10px] font-semibold text-[#9a7545]">YOU</span>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f2f6ef] p-4">
              <span className="text-xl">✦</span>
              <p className="text-xs leading-5 text-[#5d7561]">Small steps still move you forward. You&apos;re doing just fine.</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-7 hidden items-center gap-3 rounded-2xl border border-[#ebe9e0] bg-white px-4 py-3 shadow-lg sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f8efdf] text-lg">🌱</span>
            <div><p className="text-xs font-semibold">Look at you go</p><p className="mt-0.5 text-[11px] text-[#91a095]">One step at a time.</p></div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-[#eeede5] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274]">Less juggling, more doing</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">A simple place for everything on your mind.</h2>
            <p className="mt-4 text-base leading-7 text-[#758078]">A good list doesn&apos;t add more to your day. It makes everything already in it feel a little easier to handle.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: '01', title: 'Catch every thought', copy: 'Write things down before they slip away. Errands, ideas, reminders—give them a home outside your head.' },
              { number: '02', title: 'See what matters', copy: 'Separate the important from the merely noisy and choose a clear, doable next step.' },
              { number: '03', title: 'Make progress visible', copy: 'Every checked-off task is a small win. Notice how far you have come, not only what is left.' },
              { number: '04', title: 'Start fresh anytime', copy: 'Plans change. Adjust your list, let go of what can wait, and begin again without the guilt.' },
            ].map((feature) => (
              <article key={feature.number} className="rounded-3xl border border-[#eeede5] bg-[#fbfaf7] p-6">
                <span className="text-xs font-bold tracking-[0.15em] text-[#86a189]">{feature.number}</span>
                <h3 className="mt-7 text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#758078]">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-helps" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274]">The power of writing it down</p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Your brain is for ideas, not remembering every little thing.</h2>
          <p className="mt-5 max-w-xl leading-7 text-[#758078]">
            When unfinished tasks keep circling in your mind, it can be hard to focus on the moment in front of you. A to-do list gives those thoughts somewhere to land. You can spend less energy trying to remember and more energy doing—or resting.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-[#758078]">
            It isn&apos;t about packing every minute or being productive all the time. It&apos;s about making a plan that feels realistic, keeping your priorities visible, and giving yourself permission to take things one step at a time.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-3xl bg-[#edf3e9] p-7 sm:translate-y-8">
            <span className="text-3xl">🧠</span>
            <h3 className="mt-5 font-semibold">A quieter mind</h3>
            <p className="mt-2 text-sm leading-6 text-[#64756a]">Get reminders out of your head, so you can give your attention to what you are doing now.</p>
          </article>
          <article className="rounded-3xl bg-[#f7eee1] p-7">
            <span className="text-3xl">🧭</span>
            <h3 className="mt-5 font-semibold">A clearer direction</h3>
            <p className="mt-2 text-sm leading-6 text-[#756b5d]">Turn a long, overwhelming list into a few small next steps you can actually start.</p>
          </article>
          <article className="rounded-3xl bg-[#f3eee9] p-7">
            <span className="text-3xl">🌿</span>
            <h3 className="mt-5 font-semibold">A kinder routine</h3>
            <p className="mt-2 text-sm leading-6 text-[#756b5d]">Plan for breaks, everyday care, and the things that make life feel like yours.</p>
          </article>
          <article className="rounded-3xl bg-[#eaf0f1] p-7 sm:translate-y-[-2rem]">
            <span className="text-3xl">✨</span>
            <h3 className="mt-5 font-semibold">A sense of momentum</h3>
            <p className="mt-2 text-sm leading-6 text-[#647075]">Small completed tasks add up, helping you feel your progress as you go.</p>
          </article>
        </div>
      </section>

      <section id="use-cases" className="bg-[#244c3b] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b6d0b6]">For all the hats you wear</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">One list for work. Life. And everything in between.</h2>
            <p className="mt-5 leading-7 text-[#d2ded4]">There&apos;s no one right way to make a list. Use yours to support the day you actually have—not an imaginary perfect one.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { emoji: '💼', title: 'At work', copy: 'Track follow-ups, meeting prep, project milestones, and that email you mean to send.' },
              { emoji: '🏡', title: 'At home', copy: 'Keep grocery runs, laundry, little repairs, and family plans from slipping through the cracks.' },
              { emoji: '📚', title: 'While learning', copy: 'Break a big goal into study sessions, reading lists, and manageable practice time.' },
              { emoji: '🧳', title: 'When life gets busy', copy: 'Gather travel prep, appointments, celebrations, and all those details in one place.' },
              { emoji: '🌻', title: 'For your own goals', copy: 'Make space for hobbies, exercise, creative projects, or the book on your nightstand.' },
              { emoji: '☕', title: 'On an ordinary day', copy: 'Remember the small things, plan a real break, and leave room for the unexpected.' },
            ].map((useCase) => (
              <article key={useCase.title} className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 transition hover:bg-white/[0.1]">
                <span className="text-xl">{useCase.emoji}</span>
                <h3 className="mt-3 text-sm font-semibold">{useCase.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#c1d0c5]">{useCase.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
        <div className="grid gap-12 rounded-[2rem] bg-[#f2f3eb] p-8 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274]">A gentler way to get things done</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em]">Make your list work for you—not the other way around.</h2>
          </div>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {[
              'Choose just a few priorities instead of doing everything at once.',
              'Break intimidating projects into small, concrete actions.',
              'Keep everyday responsibilities from competing with your bigger goals.',
              'Make room for rest by planning what can wait until tomorrow.',
            ].map((benefit) => (
              <div key={benefit} className="flex gap-3 text-sm leading-6 text-[#637067]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dce9d9] text-[#416b50]"><CheckIcon className="h-3.5 w-3.5" /></span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-12">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#eaf0e6] px-7 py-14 text-center sm:px-12 sm:py-16">
          <span className="text-3xl">🌤️</span>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">You don&apos;t have to do it all. Just start with one thing.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#68766b]">Take a breath, write down what&apos;s on your mind, and decide what would make today feel a little more manageable.</p>
          <a href="#home" className="mt-8 inline-flex rounded-full bg-[#244c3b] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#173a2b]">
            Make a little space
            <span aria-hidden="true" className="ml-2">↑</span>
          </a>
        </div>
      </section>

      <footer className="border-t border-[#eeede5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-sm text-[#839087] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
          <a href="#home" className="flex items-center gap-2 font-semibold text-[#244c3b]">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#244c3b] text-white"><CheckIcon className="h-4 w-4" /></span>
            daymark
          </a>
          <p>A little more focus. A little less mental clutter.</p>
          <p>Made for real life, one task at a time.</p>
        </div>
      </footer>
    </main>
  )
}

export default LandingPage
