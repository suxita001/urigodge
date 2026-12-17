'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { errorMessage } from '@/lib/firebase/errors'

type Mode = 'login' | 'register' | 'reset'

export function AuthForm({ onDone, initialMode = 'login', intro }: { onDone?: () => void; initialMode?: Mode; intro?: string }) {
  const [mode, setMode] = useState<Mode>(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [bad, setBad] = useState<'' | 'name' | 'email' | 'password'>('')
  const [notice, setNotice] = useState('')

  const switchTo = (m: Mode) => {
    setMode(m)
    setError('')
    setBad('')
    setNotice('')
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setNotice('')
    const fail = (field: 'name' | 'email' | 'password', msg: string) => {
      setBad(field)
      setError(msg)
      document.getElementById(`auth-${field}`)?.focus()
    }
    setBad('')
    if (mode === 'register' && name.trim().length < 2) return fail('name', 'შეიყვანე სახელი.')
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return fail('email', 'შეიყვანე სწორი ელფოსტა.')
    if (mode !== 'reset' && password.length < 6) return fail('password', 'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო.')
    setBusy(true)
    try {
      const m = await import('@/lib/firebase/auth')
      if (mode === 'login') await m.signIn(email, password)
      if (mode === 'register') await m.register(name, email, password)
      if (mode === 'reset') {
        await m.resetPassword(email)
        setNotice('თუ ამ ელფოსტით ანგარიში არსებობს, პაროლის აღდგენის ბმულს მალე მიიღებ.')
        setBusy(false)
        return
      }
      onDone?.()
    } catch (err) {
      setError(errorMessage(err))
    }
    setBusy(false)
  }

  return (
    <div>
      {mode !== 'reset' ? (
        <div className="grid grid-cols-2 rounded-xl bg-sunken p-1 text-sm font-semibold" role="tablist" aria-label="ანგარიში">
          {(['login', 'register'] as const).map((m) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => switchTo(m)} className={`h-9 rounded-lg transition ${mode === m ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink'}`}>
              {m === 'login' ? 'შესვლა' : 'რეგისტრაცია'}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <h3 className="text-lg font-bold">პაროლის აღდგენა</h3>
          <p className="mt-1 text-sm text-muted">შეიყვანე ელფოსტა და გამოგიგზავნით ახალი პაროლის დაყენების ბმულს.</p>
        </div>
      )}
      {intro && mode !== 'reset' ? <p className="mt-4 text-sm text-muted">{intro}</p> : null}

      <form onSubmit={submit} className="mt-4 space-y-3.5" noValidate>
        {mode === 'register' ? (
          <div>
            <label className="label" htmlFor="auth-name">
              სახელი
            </label>
            <input id="auth-name" className="field" aria-invalid={bad === 'name'} aria-describedby={bad === 'name' ? 'auth-error' : undefined} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} />
          </div>
        ) : null}
        <div>
          <label className="label" htmlFor="auth-email">
            ელფოსტა
          </label>
          <input id="auth-email" type="email" className="field" aria-invalid={bad === 'email'} aria-describedby={bad === 'email' ? 'auth-error' : undefined} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" />
        </div>
        {mode !== 'reset' ? (
          <div>
            <div className="flex items-baseline justify-between">
              <label className="label" htmlFor="auth-password">
                პაროლი
              </label>
              {mode === 'login' ? (
                <button type="button" className="text-sm font-medium text-accent hover:underline" onClick={() => switchTo('reset')}>
                  დაგავიწყდა?
                </button>
              ) : null}
            </div>
            <div className="relative">
              <input
                id="auth-password"
                aria-invalid={bad === 'password'}
                aria-describedby={bad === 'password' ? 'auth-error' : undefined}
                type={show ? 'text' : 'password'}
                className="field pr-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-ink" aria-label={show ? 'პაროლის დამალვა' : 'პაროლის ჩვენება'}>
                {show ? <EyeOff className="size-[18px]" aria-hidden="true" /> : <Eye className="size-[18px]" aria-hidden="true" />}
              </button>
            </div>
            {mode === 'register' ? <p className="mt-1.5 text-xs text-muted">მინიმუმ 6 სიმბოლო.</p> : null}
          </div>
        ) : null}

        {error ? (
          <p id="auth-error" className="rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p className="rounded-lg bg-green-soft px-3 py-2 text-sm text-green" role="status">
            {notice}
          </p>
        ) : null}

        <button type="submit" className="btn btn-dark w-full" disabled={busy}>
          {busy ? <LoaderCircle className="size-[18px] animate-spin" aria-hidden="true" /> : null}
          {mode === 'login' ? 'შესვლა' : mode === 'register' ? 'ანგარიშის შექმნა' : 'ბმულის გაგზავნა'}
        </button>
        {mode === 'register' ? (
          <p className="text-xs leading-relaxed text-muted">
            რეგისტრაციით ეთანხმები{' '}
            <Link href="/terms" className="underline" target="_blank">
              წესებს
            </Link>{' '}
            და{' '}
            <Link href="/privacy" className="underline" target="_blank">
              კონფიდენციალურობის პოლიტიკას
            </Link>
            .
          </p>
        ) : null}
        {mode === 'reset' ? (
          <button type="button" className="w-full text-sm font-semibold text-muted hover:text-ink" onClick={() => switchTo('login')}>
            შესვლაზე დაბრუნება
          </button>
        ) : null}
      </form>
    </div>
  )
}
