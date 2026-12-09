// End-of-service gratuity and leave salary, as set out in the articles they sit in.
const aed = (n) => `AED ${n.toLocaleString('en-AE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export function calculate(form) {
  const v = (name) => Math.max(0, Number(form.elements[name]?.value) || 0)
  const daily = v('salary') / 30
  let total = 0
  let note = ''
  if (form.dataset.calc === 'gratuity') {
    const years = v('years') + v('months') / 12
    if (daily && years > 0 && years < 1) note = 'Gratuity applies after one full year of continuous service.'
    else if (daily && years >= 1) {
      const full = daily * 21 * Math.min(years, 5) + daily * 30 * Math.max(years - 5, 0)
      const cap = v('salary') * 24
      total = Math.min(full, cap)
      note = full > cap ? 'Capped at two years’ basic salary.' : `Based on a daily wage of ${aed(daily)}.`
    }
  } else if (daily && v('days')) {
    total = daily * v('days')
    note = `Based on a daily wage of ${aed(daily)}.`
  }
  const small = form.querySelector('[data-empty]')
  form.querySelector('output').textContent = aed(total)
  small.textContent = note || small.dataset.empty
}
