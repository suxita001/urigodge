import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { WhatsappIcon } from '@/components/icons'
import { PageIntro } from '@/components/Section'
import { site, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'ჩვენ შესახებ და კონტაქტი',
  description: 'Urigod.ge — თბილისის რესტორნების, კაფეების და ბარების გზამკვლევი მენიუებით, ფასებით და მაგიდის დაჯავშნით.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageIntro title="ჩვენ შესახებ" text="Urigod.ge გეხმარება, იპოვო სად ისადილო თბილისში — და მიხვიდე ზუსტად ისე, როგორც გინდა." />
      <div className="prose-ka container-x max-w-3xl text-[1.0625rem]">
        <p>
          რესტორნის არჩევისას ყველაზე ხშირად ერთსა და იმავეს ვეძებთ: რა არის მენიუში, რა ღირს, ღიაა თუ არა ახლა და არის თუ არა თავისუფალი მაგიდა. Urigod ამ ყველაფერს ერთ გვერდზე აგროვებს — მენიუს
          ფოტოებით და ფასებით, სამუშაო საათებს, მისამართს, შეთავაზებებს და ონლაინ ჯავშანს.
        </p>
        <p>ინფორმაციას რესტორნები თავად ანახლებენ მართვის პანელიდან, ამიტომ ფასები და საათები ჩვეულებრივ აქტუალურია. მაინც გირჩევთ, მნიშვნელოვან დეტალებს ადგილზეც გადაამოწმოთ.</p>

        <h2 id="demo" className="scroll-mt-24">
          სადემონსტრაციო რესტორნები
        </h2>
        <p>
          Urigod ახლა ივსება. სანამ რეალური რესტორნები ემატება, საიტზე ნაჩვენებია სადემონსტრაციო ადგილებიც, რომ ნახო, როგორ მუშაობს ძიება, ფილტრები და მენიუ. ასეთი რესტორნები „დემო“ ნიშნით
          არის მონიშნული: მათი სახელები, მენიუები, ფასები და რეიტინგი გამოგონილია, ფოტოები კი საილუსტრაციოა. სადემონსტრაციო რესტორანში ჯავშნის გაკეთება შეუძლებელია.
        </p>
        <p>
          ხარ რესტორნის მფლობელი? <Link href="/for-restaurants">დაამატე შენი ადგილი</Link>.
        </p>

        <h2 id="contact" className="scroll-mt-24">
          კონტაქტი
        </h2>
        <p>კითხვა, შენიშვნა ან თანამშრომლობის იდეა გაქვს? მოგვწერე.</p>
      </div>
      <div className="container-x mt-6 grid grid-cols-1 max-w-3xl gap-3 sm:grid-cols-2">
        <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 hover:border-ink/25">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm text-muted">ელფოსტა</span>
            <span className="block truncate font-semibold">{site.email}</span>
          </span>
        </a>
        <a href={whatsappLink('გამარჯობა!')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 hover:border-ink/25">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-soft text-green">
            <WhatsappIcon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm text-muted">WhatsApp</span>
            <span className="block font-semibold">{site.whatsappLabel}</span>
          </span>
        </a>
      </div>
    </>
  )
}
