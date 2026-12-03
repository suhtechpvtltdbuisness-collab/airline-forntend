export const readTravellers = (form: FormData, count: number) =>
  Array.from({ length: count }, (_, index) => ({
    name: String(form.get(`name${index}`)).trim(),
    age: Number(form.get(`age${index}`)),
    gender: String(form.get(`gender${index}`)).toUpperCase(),
  }))

export const readContact = (form: FormData) => ({ mobile: String(form.get('mobile')), email: String(form.get('email')) })
