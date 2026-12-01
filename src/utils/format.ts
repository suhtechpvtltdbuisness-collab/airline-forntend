export const inr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')
