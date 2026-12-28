import { useState } from 'react'
import { NavLink } from "react-router";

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

const demoTasks = [
    { id: 'reply', title: 'Reply to Sam about Friday’s meeting', category: 'WORK' },
    { id: 'estimate', title: 'Send the revised project estimate', category: 'WORK' },
    { id: 'groceries', title: 'Pick up milk and vegetables', category: 'HOME' },
    { id: 'bill', title: 'Pay the electricity bill', category: 'HOME' },
    { id: 'walk', title: 'Take a 20-minute walk', category: 'YOU' },
]

function LandingPage() {
    const [theme, setTheme] = useState('light')
    const [completedTasks, setCompletedTasks] = useState(['reply', 'groceries'])
    const todayLabel = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    }).format(new Date())
    const completedCount = completedTasks.length

    function toggleTask(taskId) {
        setCompletedTasks((currentTasks) => (
            currentTasks.includes(taskId)
                ? currentTasks.filter((id) => id !== taskId)
                : [...currentTasks, taskId]
        ))
    }

    return (
        <main className={`min-h-screen overflow-hidden bg-[#fbfaf7] text-[#17251f] dark:bg-[#111812] dark:text-[#edf3ed] ${theme === 'dark' ? 'dark' : ''}`}>
            <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-12">
                <a href="#home" className="flex items-center gap-2.5" aria-label="Daymark home">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244c3b] text-white">
                        <CheckIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xl font-bold tracking-tight">daymark</span>
                </a>
                <nav className="hidden items-center gap-8 text-sm font-medium text-[#66736c] dark:text-[#aab8ac] md:flex">
                    <a className="transition hover:text-[#244c3b] dark:hover:text-[#b6d0b6]" href="#features">Features</a>
                    <a className="transition hover:text-[#244c3b] dark:hover:text-[#b6d0b6]" href="#how-it-helps">Why a to-do list?</a>
                    <a className="transition hover:text-[#244c3b] dark:hover:text-[#b6d0b6]" href="#use-cases">Who it&apos;s for</a>
                </nav>
                <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-full border border-[#e7e9df] bg-white p-1 dark:border-[#344238] dark:bg-[#1a241d]" role="group" aria-label="Color theme">
                        <button
                            type="button"
                            aria-pressed={theme === 'light'}
                            onClick={() => setTheme('light')}
                            className={`rounded-full px-3 py-2 text-xs font-semibold transition ${theme === 'light' ? 'bg-[#edf3e9] text-[#244c3b] dark:bg-[#344b38] dark:text-[#e2eee2]' : 'text-[#66736c] hover:text-[#244c3b] dark:text-[#aab8ac] dark:hover:text-white'}`}
                        >
                            Light
                        </button>
                        <button
                            type="button"
                            aria-pressed={theme === 'dark'}
                            onClick={() => setTheme('dark')}
                            className={`rounded-full px-3 py-2 text-xs font-semibold transition ${theme === 'dark' ? 'bg-[#edf3e9] text-[#244c3b] dark:bg-[#344b38] dark:text-[#e2eee2]' : 'text-[#66736c] hover:text-[#244c3b] dark:text-[#aab8ac] dark:hover:text-white'}`}
                        >
                            Dark
                        </button>
                    </div>
                    <a
                        href="#get-started"
                        className="rounded-full bg-[#244c3b] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#173a2b] sm:px-5 sm:text-sm"
                    >
                        <span className="sm:hidden">Start</span>
                        <span className="hidden sm:inline">
                            <nav>
                                <NavLink to="/register" end>
                                    Get started
                                </NavLink>

                            </nav>
                        </span>
                    </a>
                </div>
            </header>

            <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 sm:px-10 sm:pb-28 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-32 lg:pt-20">
                <div className="relative z-10">
                    <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8dd] bg-[#f0f6ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#416b50] dark:border-[#34483a] dark:bg-[#1c2b20] dark:text-[#b6d0b6]">
                        <span className="h-2 w-2 rounded-full bg-[#77a77d]" />
                        A simple list for everyday life
                    </p>
                    <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
                        Keep track of
                        <span className="block font-serif italic font-normal text-[#598064] dark:text-[#9cbd9f]">what matters.</span>
                    </h1>
                    <p className="mt-7 max-w-xl text-lg leading-8 text-[#66736c] dark:text-[#aab8ac]">
                        Save a work follow-up, a grocery reminder, or an appointment you don&apos;t want to forget.
                        Pick a next step, check things off, and keep the rest of your day in view.
                    </p>
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a
                            id="get-started"
                            href="#features"
                            className="rounded-full bg-[#244c3b] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#244c3b]/15 transition hover:-translate-y-0.5 hover:bg-[#173a2b]"
                        >
                            See a sample day
                            <span aria-hidden="true" className="ml-2">→</span>
                        </a>
                        <a href="#how-it-helps" className="px-3 py-3 text-sm font-semibold text-[#416b50] transition hover:text-[#173a2b] dark:text-[#b6d0b6] dark:hover:text-white">
                            See how it helps
                        </a>
                    </div>
                    <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#66736c] dark:text-[#aab8ac]">
                        <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064] dark:text-[#9cbd9f]" /> Keep tasks in one place</span>
                        <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064] dark:text-[#9cbd9f]" /> See what&apos;s next</span>
                        <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-[#598064] dark:text-[#9cbd9f]" /> Track what&apos;s done</span>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
                    <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#e7efdf] blur-3xl dark:bg-[#38513a]" />
                    <div className="absolute -bottom-12 -left-8 h-52 w-52 rounded-full bg-[#f4e7d2] blur-3xl dark:bg-[#4b3d2b]" />
                    <div className="task-preview-enter relative rotate-1 rounded-[2rem] border border-[#e9e8df] bg-white p-5 shadow-[0_28px_80px_-35px_rgba(31,57,43,0.3)] dark:border-[#344238] dark:bg-[#1a241d] sm:p-7">
                        <div className="flex items-center justify-between border-b border-[#f0f0eb] pb-5 dark:border-[#344238]">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#91a095] dark:text-[#9aa99c]">{todayLabel}</p>
                                <h2 className="mt-1 text-2xl font-semibold tracking-tight">Today&apos;s list</h2>
                            </div>
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f0f6ef] text-lg dark:bg-[#29382b]">☀</span>
                        </div>
                        <div className="mt-6 flex items-center justify-between">
                            <p className="text-sm font-semibold text-[#526158] dark:text-[#d2ded4]">Today&apos;s focus</p>
                            <p className="text-xs font-medium text-[#91a095] dark:text-[#9aa99c]">{completedCount} of {demoTasks.length} completed</p>
                        </div>
                        <div
                            className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#edf0eb] dark:bg-[#303b32]"
                            role="progressbar"
                            aria-label="Today's task progress"
                            aria-valuemin="0"
                            aria-valuemax={demoTasks.length}
                            aria-valuenow={completedCount}
                        >
                            <div
                                className="h-full rounded-full bg-[#6f9a72] transition-[width] duration-500 ease-out"
                                style={{ width: `${(completedCount / demoTasks.length) * 100}%` }}
                            />
                        </div>
                        <div className="mt-5 space-y-2.5">
                            {demoTasks.map((task) => {
                                const isCompleted = completedTasks.includes(task.id)

                                return (
                                    <button
                                        key={task.id}
                                        type="button"
                                        aria-pressed={isCompleted}
                                        aria-label={`${isCompleted ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
                                        onClick={() => toggleTask(task.id)}
                                        className={`task-row-enter group flex w-full items-center gap-3 rounded-2xl p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f9a72] ${isCompleted ? 'bg-[#f8faf6] dark:bg-[#202c23]' : 'border border-[#e8eee5] hover:border-[#c6d8c5] dark:border-[#344238] dark:hover:border-[#617263]'}`}
                                    >
                                        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-all duration-300 ${isCompleted ? 'border-[#6f9a72] bg-[#6f9a72] text-white' : 'border-[#c6d2c7] group-hover:border-[#6f9a72] dark:border-[#617263]'}`}>
                                            {isCompleted && <CheckIcon className="h-3.5 w-3.5" />}
                                        </span>
                                        <span className={`flex-1 text-sm transition-all duration-300 ${isCompleted ? 'text-[#9aa59c] line-through dark:text-[#89968b]' : 'font-medium'}`}>
                                            {task.title}
                                        </span>
                                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${task.category === 'HOME' ? 'bg-[#e7f0e5] text-[#547a59] dark:bg-[#2b3b2d] dark:text-[#b6d0b6]' : task.category === 'WORK' ? 'bg-[#edf0fa] text-[#6572a0] dark:bg-[#30344a] dark:text-[#bfc7f0]' : 'bg-[#fbf0df] text-[#9a7545] dark:bg-[#443927] dark:text-[#e2c48d]'}`}>
                                            {task.category}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                        <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f2f6ef] p-4 dark:bg-[#243329]">
                            <span className="text-xl">✦</span>
                            <p className="text-xs leading-5 text-[#5d7561] dark:text-[#c1d0c5]">
                                {completedCount === demoTasks.length
                                    ? 'Everything on this list is done. Take a moment to enjoy that feeling.'
                                    : completedCount === 0
                                        ? 'Pick one small thing to begin. You can take it from there.'
                                        : 'A short list is easier to finish than a perfect one.'}
                            </p>
                        </div>
                    </div>
                    <div className="floating-note absolute -bottom-6 -left-7 hidden items-center gap-3 rounded-2xl border border-[#ebe9e0] bg-white px-4 py-3 shadow-lg dark:border-[#344238] dark:bg-[#1a241d] sm:flex">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f8efdf] text-lg dark:bg-[#443927]">🌱</span>
                        <div><p className="text-xs font-semibold">Look at you go</p><p className="mt-0.5 text-[11px] text-[#91a095] dark:text-[#9aa99c]">One step at a time.</p></div>
                    </div>
                </div>
            </section>

            <section id="features" className="border-y border-[#eeede5] bg-white dark:border-[#29352c] dark:bg-[#172019]">
                <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274] dark:text-[#9cbd9f]">Less juggling, more doing</p>
                        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">A simple place for everything on your mind.</h2>
                        <p className="mt-4 text-base leading-7 text-[#758078] dark:text-[#aab8ac]">A good list doesn&apos;t add more to your day. It makes everything already in it feel a little easier to handle.</p>
                    </div>
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { number: '01', title: 'Keep the small things', copy: 'Note the dentist appointment, the grocery run, or the message you need to answer before you forget.' },
                            { number: '02', title: 'Choose what comes first', copy: 'Spot the deadline, errand, or call that needs your attention today—and leave the rest for later.' },
                            { number: '03', title: 'See what you finished', copy: 'Check off the call you made or the bill you paid. Your list shows what got done, not just what is pending.' },
                            { number: '04', title: 'Move plans when life changes', copy: 'If the day gets busy, reschedule a task or remove it. Your list should fit real life, not add guilt.' },
                        ].map((feature) => (
                            <article key={feature.number} className="rounded-3xl border border-[#eeede5] bg-[#fbfaf7] p-6 dark:border-[#344238] dark:bg-[#1a241d]">
                                <span className="text-xs font-bold tracking-[0.15em] text-[#86a189] dark:text-[#9cbd9f]">{feature.number}</span>
                                <h3 className="mt-7 text-lg font-semibold tracking-tight">{feature.title}</h3>
                                <p className="mt-3 text-sm leading-6 text-[#758078] dark:text-[#aab8ac]">{feature.copy}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="how-it-helps" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-12">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274] dark:text-[#9cbd9f]">The power of writing it down</p>
                    <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Your brain is for ideas, not remembering every little thing.</h2>
                    <p className="mt-5 max-w-xl leading-7 text-[#758078] dark:text-[#aab8ac]">
                        You might remember the grocery list while answering work messages, then forget to book that appointment. Writing each task down gives you one place to check instead of relying on memory.
                    </p>
                    <p className="mt-4 max-w-xl leading-7 text-[#758078] dark:text-[#aab8ac]">
                        A useful list is not a schedule for every minute. It can simply help you see what has a deadline, what can wait, and what you can realistically finish today.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <article className="rounded-3xl bg-[#edf3e9] p-7 dark:bg-[#233126] sm:translate-y-8">
                        <span className="text-3xl">🧠</span>
                        <h3 className="mt-5 font-semibold">A quieter mind</h3>
                        <p className="mt-2 text-sm leading-6 text-[#64756a] dark:text-[#b4c3b5]">Keep the parcel pickup, the prescription refill, and the call to the clinic in one place.</p>
                    </article>
                    <article className="rounded-3xl bg-[#f7eee1] p-7 dark:bg-[#332b20]">
                        <span className="text-3xl">🧭</span>
                        <h3 className="mt-5 font-semibold">A clearer direction</h3>
                        <p className="mt-2 text-sm leading-6 text-[#756b5d] dark:text-[#c9b99e]">Write down the report deadline, then break it into “check the figures” and “send the draft.”</p>
                    </article>
                    <article className="rounded-3xl bg-[#f3eee9] p-7 dark:bg-[#302a25]">
                        <span className="text-3xl">🌿</span>
                        <h3 className="mt-5 font-semibold">A kinder routine</h3>
                        <p className="mt-2 text-sm leading-6 text-[#756b5d] dark:text-[#c9b99e]">Add a walk, a lunch break, or twenty minutes to read—alongside the chores and appointments.</p>
                    </article>
                    <article className="rounded-3xl bg-[#eaf0f1] p-7 dark:bg-[#222f32] sm:translate-y-[-2rem]">
                        <span className="text-3xl">✨</span>
                        <h3 className="mt-5 font-semibold">A sense of momentum</h3>
                        <p className="mt-2 text-sm leading-6 text-[#647075] dark:text-[#b4c3c5]">Mark the calls, dishes, or emails you finish and see how much you handled by the end of the day.</p>
                    </article>
                </div>
            </section>

            <section id="use-cases" className="bg-[#244c3b] text-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b6d0b6]">For all the hats you wear</p>
                        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">One list for work. Life. And everything in between.</h2>
                        <p className="mt-5 leading-7 text-[#d2ded4]">A to-do list can hold the routine things you repeat each week and the one-off tasks that are easy to lose track of.</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {[
                            { emoji: '💼', title: 'At work', copy: 'List the document to review, the person to follow up with, and the date a draft is due.' },
                            { emoji: '🏡', title: 'At home', copy: 'Keep track of groceries, laundry, rent or utility bills, and the repair you keep putting off.' },
                            { emoji: '📚', title: 'While learning', copy: 'Plan which chapter to read, what to revise before a test, or when to practice a new skill.' },
                            { emoji: '🧳', title: 'When life gets busy', copy: 'Remember appointment times, forms to submit, items to pack, and people you need to call.' },
                            { emoji: '🌻', title: 'For your own goals', copy: 'Set a reminder for a weekly run, guitar practice, or time to work on a personal project.' },
                            { emoji: '☕', title: 'On an ordinary day', copy: 'Write down the packed lunch, the dog walk, the dishes, and the message you owe a friend.' },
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
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274] dark:text-[#9cbd9f]">A routine that feels doable</p>
                    <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Turn a busy mind into a simple plan.</h2>
                    <p className="mt-4 leading-7 text-[#758078] dark:text-[#aab8ac]">
                        Start with the tasks already on your mind. Then make the list specific enough that you know what to do next.
                    </p>
                </div>
                <div className="mt-12 grid gap-5 md:grid-cols-3">
                    {[
                        {
                            number: '01',
                            title: 'Get it all out',
                            copy: 'Add the grocery run, the electricity bill, the work reply, and the appointment you need to book. Get them out of your head first.',
                        },
                        {
                            number: '02',
                            title: 'Pick a few priorities',
                            copy: 'Check for deadlines, then pick a few tasks that fit around your meetings, commute, meals, and other plans.',
                        },
                        {
                            number: '03',
                            title: 'Make the next step small',
                            copy: 'Instead of “finish the report,” try “check the numbers” or “send the first draft by 3.” Clear actions are easier to begin.',
                        },
                    ].map((step) => (
                        <article key={step.number} className="rounded-3xl border border-[#eeede5] bg-white p-7 dark:border-[#344238] dark:bg-[#1a241d]">
                            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#edf3e9] text-xs font-bold text-[#416b50] dark:bg-[#344b38] dark:text-[#c1d9c2]">{step.number}</span>
                            <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                            <p className="mt-3 text-sm leading-6 text-[#758078] dark:text-[#aab8ac]">{step.copy}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
                <div className="grid gap-12 rounded-[2rem] bg-[#f2f3eb] p-8 dark:bg-[#1d2920] sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6f9274] dark:text-[#9cbd9f]">A gentler way to get things done</p>
                        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em]">Make your list work for you—not the other way around.</h2>
                    </div>
                    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                        {[
                            'Put a due date next to the bill, form, or work task that actually has one.',
                            'Turn “sort out the kitchen” into “put away dishes” and “wipe the counter.”',
                            'Keep errands like groceries and parcel pickup alongside work follow-ups.',
                            'If plans change, move a task to tomorrow instead of carrying it around in your head.',
                        ].map((benefit) => (
                            <div key={benefit} className="flex gap-3 text-sm leading-6 text-[#637067] dark:text-[#c0ccc1]">
                                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dce9d9] text-[#416b50] dark:bg-[#344b38] dark:text-[#c1d9c2]"><CheckIcon className="h-3.5 w-3.5" /></span>
                                {benefit}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-12">
                <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#eaf0e6] px-7 py-14 text-center dark:bg-[#202e23] sm:px-12 sm:py-16">
                    <span className="text-3xl">🌤️</span>
                    <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">You don&apos;t have to do it all. Just start with one thing.</h2>
                    <p className="mx-auto mt-4 max-w-xl leading-7 text-[#68766b] dark:text-[#b4c3b5]">Start with one thing you need to remember today—a reply, an errand, or an appointment. Add the next task when you&apos;re ready.</p>
                    <a href="#home" className="mt-8 inline-flex rounded-full bg-[#244c3b] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#173a2b]">
                        Make a little space
                        <span aria-hidden="true" className="ml-2">↑</span>
                    </a>
                </div>
            </section>

            <footer className="border-t border-[#eeede5] dark:border-[#29352c]">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-sm text-[#839087] dark:text-[#9aa99c] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
                    <a href="#home" className="flex items-center gap-2 font-semibold text-[#244c3b] dark:text-[#b6d0b6]">
                        <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#244c3b] text-white"><CheckIcon className="h-4 w-4" /></span>
                        daymark
                    </a>
                    <p>Work tasks, home errands, and personal reminders in one list.</p>
                    <p>Plan for today. Adjust when plans change.</p>
                </div>
            </footer>
        </main>
    )
}

export default LandingPage
