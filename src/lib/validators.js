// Contact form validation. Each rule returns an error message, or '' when valid.

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
export const isPhone = (value) => /^[+\d\s()-]{7,}$/.test(value.trim())

export const contactInitialValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

const rules = {
  name: (v) => (v.trim() ? '' : 'Please enter your name.'),
  email: (v) => {
    if (!v.trim()) return 'Please enter your email.'
    return isEmail(v) ? '' : 'That email doesn’t look right.'
  },
  phone: (v) => (!v.trim() || isPhone(v) ? '' : 'Please enter a valid phone number.'),
  service: (v) => (v ? '' : 'Choose the service you’re interested in.'),
  message: (v) => (v.trim() ? '' : 'Tell us a little about your project.'),
}

/** Error for one field, or '' when it is valid. */
export function validateField(name, value) {
  return rules[name] ? rules[name](value ?? '') : ''
}

/** Every field's errors. An empty object means the form is valid. */
export function validateContact(values) {
  const errors = {}
  for (const name of Object.keys(rules)) {
    const message = validateField(name, values[name])
    if (message) errors[name] = message
  }
  return errors
}
