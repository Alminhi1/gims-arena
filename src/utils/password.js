// One rule for passwords, used by the sign-up and reset pages.
// It must match the Supabase setting: 8+ characters with lowercase, uppercase, digit and symbol.
export function passwordProblem(pw) {
  if (pw.length < 8) return 'Use at least 8 characters.'
  if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw) || !/[^A-Za-z0-9]/.test(pw)) {
    return 'Use a lowercase letter, an uppercase letter, a digit and a symbol.'
  }
  return ''
}