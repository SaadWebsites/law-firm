export type Consultation = {
  practice: string
  name: string
  email: string
  phone: string
  preferredTime: string
  summary: string
}

export type ConsultationResult = {
  code: string
}

const formspreeEndpoint = () => {
  const formId = (import.meta.env.VITE_FORMSPREE_FORM_ID as string | undefined) ?? ''
  return formId ? `https://formspree.io/f/${formId}` : ''
}

/**
 * Submit a consultation request.
 *
 * Sends the request to a Formspree form when VITE_FORMSPREE_FORM_ID is
 * configured (add it to a `.env` file, e.g. VITE_FORMSPREE_FORM_ID=yourFormId).
 * The form must contain fields named exactly like the keys in `Consultation`
 * (practice, name, email, phone, preferredTime, summary).
 *
 * Without a configured form id, this falls back to demo mode and resolves
 * locally. A confirmation code is always returned to the user.
 */
export async function submitConsultation(request: Consultation): Promise<ConsultationResult> {
  const code = `SV-${Math.floor(10000 + Math.random() * 90000)}`

  const endpoint = formspreeEndpoint()
  if (endpoint) {
    const formData = new FormData()
    for (const [key, value] of Object.entries({ ...request, code })) {
      formData.append(key, value)
    }
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    })
    if (!res.ok) {
      throw new Error('Consultation request could not be sent. Please try again or call us.')
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 600))
  return { code }
}
