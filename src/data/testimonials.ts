export type Testimonial = {
  id: string
  name: string
  role: string
  rating: number
  quote: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Jennifer R.',
    role: 'Personal Injury Client',
    rating: 5,
    quote:
      'After my accident, I was overwhelmed. Eleanor and her team handled everything — the insurance company, the medical bills, the court. I got a settlement that changed my life.',
  },
  {
    id: 't2',
    name: 'David M.',
    role: 'Criminal Defense Client',
    rating: 5,
    quote:
      'Daniel Brooks never gave up. Charges that should have ruined my future were dismissed. I will be grateful to this firm for the rest of my life.',
  },
  {
    id: 't3',
    name: 'Sarah & Thomas K.',
    role: 'Family Law Clients',
    rating: 5,
    quote:
      'Divorce is painful, but our attorney made the process fair and dignified. Our kids come first in every decision, and we walked away protected.',
  },
  {
    id: 't4',
    name: 'Robert G.',
    role: 'Business Owner',
    rating: 5,
    quote:
      'Marcus Vale structured our acquisition flawlessly. The contract review alone saved us from a lawsuit that would have bankrupted the company.',
  },
  {
    id: 't5',
    name: 'Maria L.',
    role: 'Immigration Client',
    rating: 5,
    quote:
      'After nine years, my family is finally together in the U.S. Amara was patient, honest and relentless. We never felt like just a case number.',
  },
  {
    id: 't6',
    name: 'Harold B.',
    role: 'Estate Planning Client',
    rating: 5,
    quote:
      'Setting up our trust was simple and clear. The firm explained everything in plain English and made sure our grandchildren are protected.',
  },
]

export const HOME_TESTIMONIALS = TESTIMONIALS.slice(0, 3)
