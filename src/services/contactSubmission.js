const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL?.trim()

export async function submitEnquiry(enquiry) {
  if (!contactEndpoint) return { status: 'not_configured' }

  let endpoint
  try {
    endpoint = new URL(contactEndpoint, window.location.origin)
  } catch {
    throw new Error('The enquiry endpoint is invalid.')
  }

  const localHttp = endpoint.protocol === 'http:'
    && ['localhost', '127.0.0.1'].includes(endpoint.hostname)
  if (endpoint.protocol !== 'https:' && !localHttp) {
    throw new Error('The enquiry endpoint must use HTTPS.')
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(enquiry),
  })

  if (!response.ok) throw new Error('The enquiry service returned an error.')

  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The enquiry service returned an invalid response.')
  }

  if (result.success !== true) throw new Error('The enquiry service did not confirm delivery.')
  return { status: 'sent' }
}
