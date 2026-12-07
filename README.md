# ლენდინგი: საიტები პატარა ბიზნესებისთვის

Next.js (App Router) + Tailwind CSS. სტატიკური export, Vercel-ზე გაშვებისთვის მზად.

## რა სად არის

| ფაილი | რას შეიცავს |
| --- | --- |
| `src/config/site.ts` | **ყველაფერი, რაც შეიძლება შეცვალო:** ბრენდის სახელი, WhatsApp, Instagram, ელ-ფოსტა, ქალაქი, ფასები, ნამუშევრები, ხშირი კითხვები, SEO ტექსტი |
| `src/components/sections/` | საიტის სექციები (Hero, ვისთვის, რას იღებ, პროცესი, ნამუშევრები, ფასები, კითხვები, CTA) |
| `src/components/mockups.tsx` | ტელეფონის და ლეპტოპის მოკაპები (HTML/CSS-ით, სურათების გარეშე) |
| `src/app/globals.css` | ფერები (ღია და მუქი რეჟიმი), ანიმაციები |
| `src/app/og.png/route.tsx` | გაზიარების სურათი (Facebook, WhatsApp), აეწყობა build-ის დროს |
| `public/` | favicon და სხვა სტატიკური ფაილები (მაგ. ნამუშევრების სქრინშოტები `public/works/`-ში) |
| `old-site/` | ძველი საიტის კოდი, უცვლელად |

აქცენტის ფერი იცვლება `src/app/globals.css`-ში: `--accent` (ღილაკები) და `--accent-text` (ტექსტი ღია ფონზე).

## დემო საიტები

ოთხი სრული დემო, თითოეული საკუთარი დიზაინით. ნამუშევრების ბარათები მათ ხსნის.

| გვერდი | ბიზნესი | ფაილი |
| --- | --- | --- |
| `/demo/salon` | ლუნა — სილამაზის სტუდია | `src/app/demo/salon/page.tsx` |
| `/demo/cafe` | ბუნი — კაფე | `src/app/demo/cafe/page.tsx` |
| `/demo/dental` | სმაილ კლინიკა — სტომატოლოგია | `src/app/demo/dental/page.tsx` |
| `/demo/tour` | ქარავანი — ტურები | `src/app/demo/tour/page.tsx` |

- საერთო ნაწილები (დემოს ზოლი, ტელეფონის ქვედა ზოლი, მენიუ, რუკა, „ეს დემოა“ ფანჯარა) — `src/components/demo/`, სტილები და ანიმაციები — `src/app/demo/demo.css`.
- ღილაკები „დარეკვა“, „WhatsApp“, „დაჯავშნა“ და ფორმები არაფერს აგზავნის: ხსნის ფანჯარას „ეს დემოა“ და ბმულს შენს WhatsApp-ზე.
- დემოები Google-ში არ ინდექსირდება (`noindex`), რომ გამოგონილი ბიზნესები ძიებაში არ გამოჩნდეს.
- ფოტოები: [Unsplash](https://unsplash.com) (უფასო ლიცენზია), `public/photos/<დემო>/`. თითოეული ფოტოს წყარო — `src/components/demo/photos.ts`.
- ბარათების სქრინშოტები `public/works/`-შია, გაზიარების სურათები `public/og/`-ში. დემოს დიზაინის შეცვლის შემდეგ ისინიც თავიდან უნდა გადაიღო.

## ლოკალურად გაშვება

საჭიროა [Node.js](https://nodejs.org) 20.9 ან უფრო ახალი.

```powershell
npm install
npm run dev
```

გახსენი http://localhost:3000. ფაილის შენახვისას გვერდი თავისით განახლდება.

საბოლოო (სტატიკური) ვერსიის შესამოწმებლად:

```powershell
npm run build
npm run preview
```

`npm run build` ქმნის `out/` საქაღალდეს: ეს არის მთლიანი საიტი, მზა ატვირთვისთვის.

## Vercel-ზე ატვირთვა

**ეს რეპოზიტორი უკვე მიბმულია Vercel-ზე:** ყოველი `git push` `main` ბრანჩზე საიტს ავტომატურად აახლებს 1–2 წუთში.

ახალ Vercel პროექტზე გასაშვებად:

1. ატვირთე კოდი GitHub-ზე.
2. შედი [vercel.com](https://vercel.com)-ზე → **Add New… → Project** → აირჩიე რეპოზიტორი.
3. Framework Preset: **Next.js** (`vercel.json` ამას თავისით უთითებს). დანარჩენი პარამეტრები დატოვე ისე, როგორც არის → **Deploy**.
4. დომეინის მისაბმელად: **Settings → Domains** → ჩაწერე შენი დომეინი და მიჰყევი DNS-ის ინსტრუქციას.

დომეინის შეცვლისას განაახლე `url` ველიც `src/config/site.ts`-ში (Google-ისთვის და გაზიარების სურათისთვის).

## Cloudflare Pages-ზე ატვირთვა

1. შედი [dash.cloudflare.com](https://dash.cloudflare.com)-ზე → **Workers & Pages → Create → Pages → Connect to Git** → აირჩიე ეს რეპოზიტორი.
2. Build-ის პარამეტრები:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `22`
3. **Save and Deploy**. მიიღებ მისამართს `*.pages.dev` — ჯერ ის შეამოწმე.
4. დომეინი: პროექტში **Custom domains → Set up a domain** → `urigod.ge`. თუ დომეინის DNS Cloudflare-ზეა, ჩანაწერს თავად შექმნის; თუ არა, მიჰყევი მის ინსტრუქციას. ამის შემდეგ Vercel-ზე დომეინი მოხსენი, რომ ორი ჰოსტინგი ერთმანეთს არ ეჯიბრებოდეს.

ყოველი `git push` `main`-ზე Cloudflare-ზეც ავტომატურად განაახლებს საიტს.
