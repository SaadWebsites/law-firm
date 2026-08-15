export type Attorney = {
  id: string
  name: string
  role: string
  education: string
  bio: string
  focus: string[]
  image: string
}

export const ATTORNEYS: Attorney[] = [
  {
    id: 'eleanor-sterling',
    name: 'Eleanor Sterling',
    role: 'Managing Partner',
    education: 'J.D., Harvard Law School',
    bio: 'A trial lawyer for over 20 years, Eleanor founded the firm on the belief that every client deserves counsel that listens and fights. She has recovered tens of millions for injury victims and families.',
    focus: ['Personal Injury', 'Estate Planning'],
    image: 'photo-1573497019940-1c28c88b4f3e',
  },
  {
    id: 'marcus-vale',
    name: 'Marcus Vale',
    role: 'Senior Partner',
    education: 'J.D., Duke University School of Law',
    bio: 'Marcus counsels businesses from startup through exit, structuring deals that hold up in court and in the boardroom. A former federal clerk, he brings precision to every contract.',
    focus: ['Business & Corporate', 'Real Estate'],
    image: 'photo-1560250097-0b93528c311a',
  },
  {
    id: 'daniel-brooks',
    name: 'Daniel Brooks',
    role: 'Partner',
    education: 'J.D., University of North Carolina School of Law',
    bio: 'A former public defender, Daniel has taken more than 60 cases to trial. He is known for an aggressive courtroom style and an unwavering commitment to the accused.',
    focus: ['Criminal Defense', 'Employment'],
    image: 'photo-1519085360753-af0119f7cbe7',
  },
  {
    id: 'amara-okafor',
    name: 'Amara Okafor',
    role: 'Associate Attorney',
    education: 'J.D., Georgetown University Law Center',
    bio: 'Amara leads the firm’s immigration practice and co-manages employment matters. Fluent in three languages, she guides families and professionals through complex processes with clarity.',
    focus: ['Immigration', 'Family Law'],
    image: 'photo-1573496359142-b8d87734a5a2',
  },
]
