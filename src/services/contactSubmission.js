const contactEndpoint = 'https://formsubmit.co/ajax/artistanshigupta98@gmail.com'

export async function submitEnquiry(enquiry) {
  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      'Full Name': enquiry.fullName,
      'Email Address': enquiry.email,
      'Phone Number': enquiry.phone,
      'Type of Enquiry': enquiry.enquiryType,
      'Event or Performance Date': enquiry.eventDate,
      Location: enquiry.location,
      Message: enquiry.message,
      _subject: 'New Enquiry – Anshi Portfolio',
      _replyto: enquiry.email,
      _honey: enquiry._honey || '',
    }),
  })

  if (!response.ok) {
    throw new Error('The enquiry service could not accept your message.')
  }

  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The enquiry service returned an unreadable response.')
  }

  const confirmed = result?.success === true || result?.success === 'true'
  const serviceMessage = typeof result?.message === 'string' ? result.message : ''
  if (confirmed && /activation|verification|verify|activate/i.test(serviceMessage)) {
    return { status: 'activation_required' }
  }

  if (!confirmed) {
    throw new Error('The enquiry service did not confirm delivery.')
  }

  return { status: 'sent' }
}
