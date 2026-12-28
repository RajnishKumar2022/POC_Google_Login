import { useState } from 'react'
import { useForm } from 'react-hook-form'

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

function SignUp() {
  const [theme, setTheme] = useState(() => (
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  ))
  const dark = theme === 'dark'

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { fullName: '', email: '', password: '' },
  })

  const onSubmit = (data) => console.log(data)

  const fieldClass = (invalid) => [
    'w-full rounded-2xl border px-4 py-3.5 text-sm outline-none transition',
    dark
      ? 'border-[#3c5244] bg-[#101814] text-[#f3f7f3] placeholder:text-[#7e8e81] hover:border-[#5c7662] focus:border-[#9dcaa0] focus:ring-4 focus:ring-[#9dcaa0]/15'
      : 'border-[#d7e0d6] bg-[#fbfcf9] text-[#17251f] placeholder:text-[#9aa59c] hover:border-[#b7cbb8] focus:border-[#5f8b68] focus:ring-4 focus:ring-[#5f8b68]/15',
    invalid ? 'border-red-400 focus:border-red-400 focus:ring-red-400/15' : '',
  ].join(' ')

  return (
    <main className={`relative min-h-screen ${dark ? 'bg-[#0c1210] text-[#edf3ed]' : 'bg-[#f4f6f0] text-[#17251f]'}`}>
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b lg:hidden ${dark ? 'from-[#1c3a2c] to-transparent' : 'from-[#dce8dc] to-transparent'}`} />

      <div className="relative mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-[#2c5842] via-[#1f4634] to-[#13291e] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16 2xl:px-20">
          <div className="pointer-events-none absolute -right-36 -top-32 h-[32rem] w-[32rem] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-16 -top-12 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 -left-36 h-[34rem] w-[34rem] rounded-full bg-[#b7d4b4]/15 blur-3xl" />

          <a href="/" className="relative z-10 inline-flex w-fit items-center gap-3" aria-label="Daymark home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20">
              <CheckIcon />
            </span>
            <span className="text-xl font-bold tracking-tight">daymark</span>
          </a>

          <div className="relative z-10 mx-auto w-full max-w-xl py-14">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#d7e6d8]">
              <span className="h-2 w-2 rounded-full bg-[#c5e0b6]" />
              A clearer start, every day
            </p>
            <h1 className="mt-7 max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] xl:text-6xl">
              Make room for
              <span className="mt-1 block font-serif italic font-normal text-[#d5ead0]">what matters.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-[#d5e2d6]">
              Keep work follow-ups, home errands, and personal plans together—then take them one step at a time.
            </p>

            <div className="mt-10 max-w-md rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#c9d8cb]">A little plan for today</p>
                  <p className="mt-1 text-sm font-semibold">You&apos;re making progress</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d6e5cb]/15 text-[#d6e5cb]">
                  <CheckIcon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <p className="flex items-center gap-3 text-sm text-[#e4eee4]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#b7d4b4] text-[#173a2b]"><CheckIcon className="h-3.5 w-3.5" /></span>
                  Reply to a work message
                </p>
                <p className="flex items-center gap-3 text-sm text-[#e4eee4]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#b7d4b4] text-[#173a2b]"><CheckIcon className="h-3.5 w-3.5" /></span>
                  Pick up groceries on the way home
                </p>
                <p className="flex items-center gap-3 text-sm text-white/70">
                  <span className="h-5 w-5 rounded-full border border-white/40" />
                  Take a proper lunch break
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-[#c9d8cb]">A simple list for real life, busy days, and fresh starts.</p>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-16 2xl:px-20">
          <div className="flex items-center justify-between gap-4">
            <a href="/" className="inline-flex items-center gap-2.5 lg:hidden" aria-label="Daymark home">
              <span className={`grid h-9 w-9 place-items-center rounded-xl text-white ${dark ? 'bg-[#3d6b52]' : 'bg-[#244c3b]'}`}>
                <CheckIcon className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold tracking-tight">daymark</span>
            </a>

            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <div
                className={`flex items-center rounded-full border p-1 ${dark ? 'border-[#3c5244] bg-[#17211b]' : 'border-[#e4e8df] bg-white shadow-sm'}`}
                role="group"
                aria-label="Color theme"
              >
                <button
                  type="button"
                  aria-pressed={theme === 'light'}
                  onClick={() => setTheme('light')}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${theme === 'light' ? 'bg-[#edf3e9] text-[#244c3b]' : dark ? 'text-[#aab8ac] hover:text-white' : 'text-[#66736c] hover:text-[#244c3b]'}`}
                >
                  Light
                </button>
                <button
                  type="button"
                  aria-pressed={theme === 'dark'}
                  onClick={() => setTheme('dark')}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${theme === 'dark' ? 'bg-[#314838] text-[#e7f3e7]' : 'text-[#66736c] hover:text-[#244c3b]'}`}
                >
                  Dark
                </button>
              </div>
              <p className={`hidden text-sm sm:block ${dark ? 'text-[#aab8ac]' : 'text-[#66736c]'}`}>
                Already a member?{' '}
                <a href="/login" className={`font-semibold ${dark ? 'text-[#c5e0b6] hover:text-white' : 'text-[#3d6b52] hover:text-[#173a2b]'}`}>
                  Sign in
                </a>
              </p>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[29rem] flex-1 flex-col justify-center py-8 sm:py-12">
            <div className={`rounded-[1.85rem] border p-6 sm:p-9 ${dark ? 'border-[#3c5244] bg-[#16201a] shadow-[0_30px_80px_-36px_rgba(0,0,0,0.85)]' : 'border-[#e6ebe3] bg-white shadow-[0_28px_70px_-36px_rgba(31,57,43,0.35)]'}`}>
              <div className="mb-8">
                <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-[#b7d4b4]' : 'text-[#5f8b68]'}`}>Your next step starts here</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-[2.15rem]">Create your account</h2>
                <p className={`mt-3 text-sm leading-6 ${dark ? 'text-[#b3c2b5]' : 'text-[#6d7b72]'}`}>
                  A few details and you&apos;re ready to get organized.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label htmlFor="fullName" className="mb-2 block text-sm font-medium">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Alex Morgan"
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    className={fieldClass(Boolean(errors.fullName))}
                    {...register('fullName', { required: 'Full name is required' })}
                  />
                  {errors.fullName && <p className={`mt-2 text-xs ${dark ? 'text-red-300' : 'text-red-600'}`} role="alert">{errors.fullName.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">Email address</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    className={fieldClass(Boolean(errors.email))}
                    {...register('email', { required: 'Email is required' })}
                  />
                  {errors.email && <p className={`mt-2 text-xs ${dark ? 'text-red-300' : 'text-red-600'}`} role="alert">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
                  <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    aria-invalid={errors.password ? 'true' : 'false'}
                    className={fieldClass(Boolean(errors.password))}
                    {...register('password', { required: 'Password is required' })}
                  />
                  {errors.password && <p className={`mt-2 text-xs ${dark ? 'text-red-300' : 'text-red-600'}`} role="alert">{errors.password.message}</p>}
                </div>

                <button
                  type="submit"
                  className="group mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#244c3b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#244c3b]/25 transition hover:-translate-y-0.5 hover:bg-[#173a2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fb892]"
                >
                  Create account
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </form>

              <p className={`mt-6 text-center text-sm sm:hidden ${dark ? 'text-[#aab8ac]' : 'text-[#66736c]'}`}>
                Already a member?{' '}
                <a href="/login" className={`font-semibold ${dark ? 'text-[#c5e0b6]' : 'text-[#3d6b52]'}`}>
                  Sign in
                </a>
              </p>

              <p className={`mt-6 text-center text-xs leading-5 ${dark ? 'text-[#8ea093]' : 'text-[#8b978e]'}`}>
                Keep the reminders, deadlines, and personal plans that make up a real day in one simple list.
              </p>
            </div>
          </div>

          <p className={`text-center text-xs ${dark ? 'text-[#7e8e81]' : 'text-[#8b978e]'}`}>
            © Daymark · Make room for what matters.
          </p>
        </section>
      </div>
    </main>
  )
}

export default SignUp
