const messages: Record<string, string> = {
  'auth/invalid-credential': 'ელფოსტა ან პაროლი არასწორია.',
  'auth/invalid-login-credentials': 'ელფოსტა ან პაროლი არასწორია.',
  'auth/wrong-password': 'პაროლი არასწორია.',
  'auth/user-not-found': 'ამ ელფოსტით ანგარიში ვერ მოიძებნა.',
  'auth/email-already-in-use': 'ეს ელფოსტა უკვე დარეგისტრირებულია. სცადე შესვლა.',
  'auth/invalid-email': 'ელფოსტის ფორმატი არასწორია.',
  'auth/missing-email': 'შეიყვანე ელფოსტა.',
  'auth/missing-password': 'შეიყვანე პაროლი.',
  'auth/weak-password': 'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო.',
  'auth/password-does-not-meet-requirements': 'პაროლი არ აკმაყოფილებს მოთხოვნებს.',
  'auth/too-many-requests': 'ძალიან ბევრი მცდელობაა. სცადე ცოტა ხანში.',
  'auth/user-disabled': 'ეს ანგარიში დაბლოკილია.',
  'auth/network-request-failed': 'ინტერნეტთან კავშირი ვერ მოხერხდა.',
  'auth/requires-recent-login': 'უსაფრთხოებისთვის თავიდან შედი ანგარიშზე.',
  'permission-denied': 'ამ მოქმედების უფლება არ გაქვს.',
  unavailable: 'სერვისი დროებით მიუწვდომელია. სცადე თავიდან.',
  'not-found': 'მონაცემები ვერ მოიძებნა.',
  'deadline-exceeded': 'მოთხოვნას ძალიან დიდი დრო დასჭირდა. სცადე თავიდან.',
}

export function errorCode(e: unknown): string | undefined {
  if (e && typeof e === 'object' && 'code' in e && typeof e.code === 'string') return e.code.replace(/^firestore\//, '')
  return undefined
}

export function errorMessage(e: unknown, fallback = 'რაღაც შეცდომა მოხდა. სცადე თავიდან.'): string {
  const code = errorCode(e)
  return (code && messages[code]) || fallback
}
