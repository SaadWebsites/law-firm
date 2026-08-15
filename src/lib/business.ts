export const BUSINESS = {
  name: 'Sterling & Vale Law Group',
  shortName: 'Sterling & Vale',
  tagline: 'Trusted Legal Counsel for Families & Businesses',
  phone: '(555) 318-4420',
  phoneHref: 'tel:+15553184420',
  email: 'hello@sterlingvalelaw.com',
  address: '1200 Commerce Tower, Suite 800, Charlotte, NC 28202',
  hours: [
    { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
    { day: 'Saturday', time: 'By appointment' },
    { day: 'Sunday', time: 'Closed' },
  ],
}

export function img(id: string, w = 900) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
}
