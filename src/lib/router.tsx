import { useEffect, useState } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'practice' }
  | { name: 'attorneys' }
  | { name: 'testimonials' }
  | { name: 'about' }
  | { name: 'contact'; practice?: string }

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '')
  const [path, query] = clean.split('?')
  const params = new URLSearchParams(query ?? '')
  switch (path.replace(/\/$/, '')) {
    case 'practice':
      return { name: 'practice' }
    case 'attorneys':
      return { name: 'attorneys' }
    case 'testimonials':
      return { name: 'testimonials' }
    case 'about':
      return { name: 'about' }
    case 'contact':
      return { name: 'contact', practice: params.get('practice') ?? undefined }
    default:
      return { name: 'home' }
  }
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case 'contact':
      return route.practice ? `#/contact?practice=${route.practice}` : '#/contact'
    case 'home':
      return '#/'
    default:
      return `#/${route.name}`
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function navigate(route: Route) {
  window.location.hash = routeToHash(route)
}
