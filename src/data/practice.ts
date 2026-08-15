export type PracticeArea = {
  id: string
  title: string
  summary: string
  description: string
  features: string[]
  image: string
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'personal-injury',
    title: 'Personal Injury',
    summary: 'Serious injury claims handled end-to-end — from evidence to maximum compensation.',
    description:
      'Car accidents, slip-and-falls, medical negligence and wrongful death. We build the strongest possible case so you can focus on recovery while we fight for the settlement you deserve.',
    features: ['Free case evaluation', 'Contingency fee basis', 'Medical bill negotiation', 'Trial-ready litigation'],
    image: 'photo-1589829545856-d10d557cf95f',
  },
  {
    id: 'family-law',
    title: 'Family Law',
    summary: 'Divorce, custody and support handled with care and conviction.',
    description:
      'Divorce, child custody, alimony and adoption. We protect what matters most to you — your family, your assets and your future — with compassionate, decisive counsel.',
    features: ['Divorce & separation', 'Child custody & support', 'Alimony & asset division', 'Adoption & guardianship'],
    image: 'photo-1517048676732-d65bc937f952',
  },
  {
    id: 'criminal-defense',
    title: 'Criminal Defense',
    summary: 'Aggressive defense from the moment you are charged.',
    description:
      'Misdemeanors to serious felonies. Every client deserves a defense. We challenge every detail of the prosecution case and pursue dismissal, reduction or acquittal.',
    features: ['24/7 arrest response', 'Charges reviewed & challenged', 'Bond hearings', 'Negotiation & trial defense'],
    image: 'photo-1505664194779-8beaceb93744',
  },
  {
    id: 'business-law',
    title: 'Business & Corporate',
    summary: 'Formation, contracts and disputes — the legal backbone of your company.',
    description:
      'Entity formation, partnership agreements, commercial contracts and business litigation. We help companies from founding to exit make legally sound decisions.',
    features: ['Entity formation & structure', 'Contracts & agreements', 'Mergers & acquisitions', 'Commercial disputes'],
    image: 'photo-1497366216548-37526070297c',
  },
  {
    id: 'estate-planning',
    title: 'Estate Planning & Probate',
    summary: 'Protect your family and your legacy with clear, modern estate plans.',
    description:
      'Wills, trusts, powers of attorney and probate administration. We create plans that prevent conflict, minimize taxes and ensure your wishes are honored.',
    features: ['Wills & living trusts', 'Powers of attorney', 'Probate administration', 'Estate tax planning'],
    image: 'photo-1481627834876-b7833e8f5570',
  },
  {
    id: 'real-estate',
    title: 'Real Estate Law',
    summary: 'Residential and commercial transactions closed without surprises.',
    description:
      'Purchase and sale agreements, title issues, landlord-tenant disputes and commercial leasing. We protect your investment at every stage of the transaction.',
    features: ['Purchase & sale closings', 'Title review & disputes', 'Lease drafting & review', 'Zoning & land use'],
    image: 'photo-1560518883-ce09059eeffa',
  },
  {
    id: 'employment-law',
    title: 'Employment Law',
    summary: 'Protecting employees and employers in the modern workplace.',
    description:
      'Wrongful termination, discrimination, wage disputes and workplace policies. Whether you are an employee or an employer, we protect your rights.',
    features: ['Wrongful termination', 'Discrimination & harassment', 'Wage & hour disputes', 'Employment contracts'],
    image: 'photo-1521791136064-7986c2920216',
  },
  {
    id: 'immigration-law',
    title: 'Immigration Law',
    summary: 'Clear guidance through complex immigration processes.',
    description:
      'Family petitions, work visas, green cards and citizenship. We navigate the paperwork and deadlines so you can build your life in the U.S. with confidence.',
    features: ['Family & employment visas', 'Green cards & citizenship', 'Deportation defense', 'Business immigration'],
    image: 'photo-1497215728101-856f4ea42174',
  },
]

export const HOME_PRACTICE_AREAS = PRACTICE_AREAS.slice(0, 6)
