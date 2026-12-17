import type { Metadata } from 'next'
import { AccountView } from '@/components/account/AccountView'
import { PageIntro } from '@/components/Section'

export const metadata: Metadata = {
  title: 'ჩემი ანგარიში',
  description: 'შესვლა, რეგისტრაცია, ჯავშნები და პროფილი.',
  robots: { index: false, follow: false },
}

export default function AccountPage() {
  return (
    <>
      <PageIntro title="ჩემი ანგარიში" />
      <AccountView />
    </>
  )
}
