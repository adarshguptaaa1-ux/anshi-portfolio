import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Camera, Mail, MapPin, Phone, Send } from 'lucide-react'
import Container from '../components/Container'
import { brand, contactDetails, regionalServiceAreas } from '../data/siteConfig'
import { submitEnquiry } from '../services/contactSubmission'

const ENQUIRY_TYPES = [
  'Wedding / Sangeet Choreography',
  'Bollywood Choreography',
  'School Annual Function',
  'Live Show',
  'Personal Dance Classes',
  'Music Album',
  'Movie Song',
  'Other Collaboration',
]

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  enquiryType: '',
  eventDate: '',
  location: '',
  message: '',
}

function getServiceSelection() {
  try {
    const service = sessionStorage.getItem('selectedService')
    if (!service) return ''

    const normalized = service.toLowerCase()
    if (normalized.includes('wedding')) return 'Wedding / Sangeet Choreography'
    if (normalized.includes('bollywood')) return 'Bollywood Choreography'
    if (normalized.includes('school') || normalized.includes('annual')) return 'School Annual Function'
    if (normalized.includes('live show')) return 'Live Show'
    if (normalized.includes('personal') || normalized.includes('class')) return 'Personal Dance Classes'
    if (normalized.includes('music album')) return 'Music Album'
    if (normalized.includes('movie') || normalized.includes('film')) return 'Movie Song'
    return ''
  } catch {
    return ''
  }
}

function validate(values) {
  const errors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  const phoneDigits = values.phone.replace(/\D/g, '')
  const phonePattern = /^\+?[\d\s().-]+$/

  if (!values.fullName.trim()) errors.fullName = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.phone.trim()) errors.phone = 'Please enter a phone number.'
  else if (!phonePattern.test(values.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number, including country code if needed.'
  }
  if (!values.enquiryType) errors.enquiryType = 'Please choose an enquiry type.'
  if (!values.message.trim()) errors.message = 'Please tell me a little about your enquiry.'
  return errors
}

function normalizeConfiguredDetails() {
  const email = contactDetails.email.trim()
  const phone = contactDetails.phone.trim()
  const whatsappDigits = contactDetails.whatsappNumber.replace(/\D/g, '')
  let instagramUrl = ''

  try {
    const candidate = new URL(contactDetails.instagramUrl)
    if (candidate.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(candidate.hostname)) {
      instagramUrl = candidate.toString()
    }
  } catch {
    instagramUrl = ''
  }

  return {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? email : '',
    phone: phone && phone.replace(/\D/g, '').length >= 7 ? phone : '',
    whatsappUrl: whatsappDigits.length >= 7 && whatsappDigits.length <= 15
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Hello ${brand.name}, I would like to enquire about choreography.`)}`
      : '',
    instagramUrl,
    serviceArea: contactDetails.serviceArea.trim(),
  }
}

function ContactDetails() {
  const details = normalizeConfiguredDetails()
  const hasDetails = details.email || details.phone || details.whatsappUrl || details.instagramUrl || details.serviceArea

  return (
    <div className="contact-details">
      {details.email && (
        <a className="contact-detail" href={`mailto:${details.email}`}>
          <Mail size={17} aria-hidden="true" />
          <span>{details.email}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {details.phone && (
        <a className="contact-detail" href={`tel:${details.phone.replace(/[^\d+]/g, '')}`}>
          <Phone size={17} aria-hidden="true" />
          <span>{details.phone}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {details.whatsappUrl && (
        <a className="contact-detail" href={details.whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Send size={17} aria-hidden="true" />
          <span>Message on WhatsApp</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {details.instagramUrl && (
        <a className="contact-detail" href={details.instagramUrl} target="_blank" rel="noopener noreferrer">
          <Camera size={17} aria-hidden="true" />
          <span>Instagram</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {details.serviceArea && (
        <p className="contact-detail contact-area">
          <MapPin size={17} aria-hidden="true" />
          <span>{details.serviceArea}</span>
        </p>
      )}
      {!hasDetails && (
        <p className="contact-details-note">
          Contact details will be added here once confirmed. Enquiry delivery requires a secure email endpoint.
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(() => ({
    ...INITIAL_VALUES,
    enquiryType: getServiceSelection(),
  }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef(null)

  useEffect(() => {
    const handleServiceSelection = () => {
      setValues((current) => ({ ...current, enquiryType: getServiceSelection() }))
      setErrors((current) => {
        if (!current.enquiryType) return current
        const next = { ...current }
        delete next.enquiryType
        return next
      })
      setStatus({ type: '', message: '' })
    }

    window.addEventListener('contact-service-selected', handleServiceSelection)
    return () => window.removeEventListener('contact-service-selected', handleServiceSelection)
  }, [])

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    if (status.type) setStatus({ type: '', message: '' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setStatus({ type: '', message: '' })

    if (Object.keys(nextErrors).length) {
      const firstInvalidField = formRef.current?.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)
      firstInvalidField?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      const result = await submitEnquiry({
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        location: values.location.trim(),
        message: values.message.trim(),
        _honey: new FormData(formRef.current).get('_honey') || '',
      })
      if (result.status === 'activation_required') {
        setStatus({
          type: 'activation-required',
          message: 'FormSubmit requires recipient activation before it can deliver enquiries. Check the recipient inbox for its activation email, then submit this enquiry again. Your details are still here.',
        })
        return
      }

      setValues(INITIAL_VALUES)
      formRef.current?.reset()
      setStatus({
        type: 'success',
        message: 'Thank you. Your enquiry has been sent successfully.',
      })
    } catch (error) {
      setStatus({
        type: 'error',
        message: `${error.message || 'We could not send your enquiry.'} Please try again. Your details are still here.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <Container>
        <div className="contact-inner">
          <div className="contact-intro">
            <p className="contact-eyebrow">Let&apos;s create something beautiful</p>
            <h2 id="contact-heading">Every Great Performance Begins With a Conversation.</h2>
            <span className="contact-divider" aria-hidden="true" />
            <p className="contact-description">
              Planning a celebration, a performance or a creative collaboration? Tell me a little about your vision, and let&apos;s bring it to life through dance.
            </p>
            <p className="contact-invitation">
              Share what you have in mind. I&apos;d love to hear about it.
            </p>

            <div className="contact-service-areas">
              <h3>Choreography Services Across Bhopal &amp; Nearby Cities</h3>
              <p>{regionalServiceAreas.description}</p>
            </div>

            <div className="contact-orbit" aria-hidden="true">
              <span className="contact-orbit-ring contact-orbit-ring-one" />
              <span className="contact-orbit-ring contact-orbit-ring-two" />
              <span className="contact-orbit-center"><ArrowDownRight size={22} strokeWidth={1} /></span>
            </div>

            <ContactDetails />
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span>Enquiry</span>
              <span>01 — 07</span>
            </div>
            <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />
              <div className="contact-fields-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    maxLength={120}
                    autoComplete="name"
                    value={values.fullName}
                    onChange={updateField}
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                  />
                  {errors.fullName && <span id="contact-name-error" className="contact-field-error">{errors.fullName}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    maxLength={254}
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={updateField}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && <span id="contact-email-error" className="contact-field-error">{errors.email}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number <span aria-hidden="true">*</span></label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    maxLength={25}
                    autoComplete="tel"
                    inputMode="tel"
                    value={values.phone}
                    onChange={updateField}
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : 'contact-phone-help'}
                  />
                  <span id="contact-phone-help" className="contact-field-help">Include your country code for international numbers.</span>
                  {errors.phone && <span id="contact-phone-error" className="contact-field-error">{errors.phone}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-enquiry-type">Type of Enquiry <span aria-hidden="true">*</span></label>
                  <select
                    id="contact-enquiry-type"
                    name="enquiryType"
                    value={values.enquiryType}
                    onChange={updateField}
                    required
                    aria-invalid={Boolean(errors.enquiryType)}
                    aria-describedby={errors.enquiryType ? 'contact-type-error' : undefined}
                  >
                    <option value="">Select an enquiry type</option>
                    {ENQUIRY_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                  </select>
                  {errors.enquiryType && <span id="contact-type-error" className="contact-field-error">{errors.enquiryType}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-date">Event or Performance Date <span>(optional)</span></label>
                  <input
                    id="contact-date"
                    name="eventDate"
                    type="date"
                    value={values.eventDate}
                    onChange={updateField}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-location">Location <span>(optional)</span></label>
                  <input
                    id="contact-location"
                    name="location"
                    type="text"
                    maxLength={120}
                    autoComplete="address-level2"
                    value={values.location}
                    onChange={updateField}
                  />
                </div>

                <div className="contact-field contact-field-wide">
                  <label htmlFor="contact-message">Tell me about your vision <span aria-hidden="true">*</span></label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    maxLength={2000}
                    value={values.message}
                    onChange={updateField}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  />
                  {errors.message && <span id="contact-message-error" className="contact-field-error">{errors.message}</span>}
                </div>
              </div>

              {status.message && (
                <p className={`contact-form-status is-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite">
                  {status.message}
                </p>
              )}

              <div className="contact-form-footer">
                <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
                <button className="contact-submit" type="submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? 'Sending…' : 'Send Enquiry'}</span>
                  <Send size={16} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
