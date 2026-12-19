// Same rule as the server: 6+ characters, one uppercase, one lowercase.
export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 6 characters', test: (v: string) => v.length >= 6 },
  { id: 'upper', label: 'One uppercase letter (A-Z)', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'One lowercase letter (a-z)', test: (v: string) => /[a-z]/.test(v) },
] as const

export const isPasswordValid = (value: string) => PASSWORD_RULES.every((rule) => rule.test(value))
