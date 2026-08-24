export interface DetailSection {
  id: string;
  kicker: string;
  title: string;
  body?: string;
  items?: string[];
}

export interface PageDetail {
  sections: DetailSection[];
  faqs?: { question: string; answer: string }[];
  related?: { label: string; href: string; description: string }[];
  safety?: string;
  cta?: { eyebrow: string; title: string; copy: string; primaryLabel: string; primaryHref: string; secondaryLabel?: string; secondaryHref?: string };
}

export const pageDetails: Record<string, PageDetail> = {
  'services/skilled-nursing': {
    sections: [
      { id: 'who-it-helps', kicker: 'Who it may help', title: 'Clinical follow-up when the plan cannot stop at discharge.', body: 'Skilled nursing may be considered when a patient needs intermittent assessment, treatment, teaching, or monitoring that requires a licensed nurse and can be delivered safely at home.', items: ['People returning home after hospitalization or surgery', 'Patients learning to manage a new diagnosis, medication routine, or device', 'People with an ordered wound, catheter, ostomy, infusion, or other skilled need', 'Families who need teaching tied to the clinician-directed plan'] },
      { id: 'visit', kicker: 'During a visit', title: 'Assessment, ordered care, and practical teaching.', body: 'The exact visit follows the order and plan of care. A nurse may assess the patient, complete ordered care, review medications, teach the patient or caregiver, document findings, and communicate material changes to the ordering clinician.', items: ['Keep the current medication list, discharge instructions, and supplies available', 'Ask the nurse to explain what to watch between visits', 'Use teach-back: repeat the plan in your own words', 'Write down new symptoms, questions, or functional changes'] },
      { id: 'coordination', kicker: 'How coordination works', title: 'One plan shared across the care team.', body: 'Home health nurses work within an authorized plan of care and coordinate with the ordering provider and other involved disciplines. Visit frequency, goals, and services are individualized rather than promised by the website.' },
      { id: 'questions', kicker: 'Questions to ask', title: 'Make the plan understandable before the visit ends.', items: ['What is the skilled purpose of today’s visit?', 'Which changes should prompt a routine call, a same-day call, or emergency care?', 'Who is responsible for supplies and medication questions?', 'How will progress or concerns be shared with the ordering provider?'] },
    ],
    faqs: [
      { question: 'Does skilled nursing mean around-the-clock care?', answer: 'No. Home health nursing is generally part-time or intermittent and follows the authorized plan of care. It is different from 24-hour private-duty or custodial care.' },
      { question: 'Can a nurse change medications?', answer: 'A home health nurse can assess, teach, and communicate concerns, but medication changes must come from an authorized prescriber.' },
      { question: 'How quickly can visits begin?', answer: 'Timing depends on referral completeness, clinical review, orders, coverage, staffing, and service availability. Call intake for the current situation; the website does not promise a start-of-care timeframe.' },
    ],
    related: [
      { label: 'Wound care', href: '/services/wound-care/', description: 'Assessment, ordered care, education, and escalation guidance.' },
      { label: 'Post-hospital care', href: '/care/post-hospital-care/', description: 'Prepare for the transition from discharge instructions to home.' },
      { label: 'Medicare eligibility', href: '/medicare-home-health/who-qualifies/', description: 'Review the general requirements for Medicare home health.' },
    ],
    safety: 'Call 911 for severe breathing difficulty, chest pain, uncontrolled bleeding, signs of stroke, loss of consciousness, or another emergency. Do not wait for a routine home health response.',
    cta: { eyebrow: 'Talk with intake', title: 'Is skilled nursing part of the next step?', copy: 'Intake can explain the referral information needed and confirm current service availability for the patient’s address.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Request care', secondaryHref: '/request-care/' },
  },
  'services/wound-care': {
    sections: [
      { id: 'who-it-helps', kicker: 'Who it may help', title: 'Ordered wound follow-up in the home environment.', body: 'Home wound care may be considered when a qualified clinician orders skilled assessment, treatment, monitoring, or teaching that can be provided safely at home.', items: ['Post-surgical wounds requiring ordered follow-up', 'Pressure injuries or diabetic wounds under a clinician-directed plan', 'Patients or caregivers learning an ordered dressing routine', 'Wounds that need consistent measurement, documentation, and communication'] },
      { id: 'visit', kicker: 'During a visit', title: 'A consistent process, adapted to the order.', body: 'A visit may include assessment of the wound and surrounding skin, ordered cleansing or dressing care, review of supplies and technique, education, documentation, and communication when findings change.', items: ['Have current wound orders and supplies available', 'Keep dressings in a clean, dry storage area', 'Ask which changes require a call before the next visit', 'Do not add products or change the ordered routine without clinical guidance'] },
      { id: 'coordination', kicker: 'How coordination works', title: 'Changes should reach the right clinician.', body: 'The home health nurse documents findings and communicates clinically significant changes through the care plan’s established channels. The ordering provider determines treatment changes.' },
      { id: 'questions', kicker: 'Questions to ask', title: 'Know the plan between visits.', items: ['What is the current wound-care order?', 'Which supplies should be used, and who arranges them?', 'What changes should be photographed or reported?', 'Who should the patient call after hours?'] },
    ],
    faqs: [
      { question: 'Does every wound qualify for home health?', answer: 'No. Admission depends on clinical need, orders, payer requirements, service availability, and whether the care can be delivered safely at home.' },
      { question: 'Can a family caregiver change the dressing?', answer: 'Only when the care team determines it is appropriate and provides instruction tied to the ordered plan. Ask for demonstration and teach-back before doing wound care independently.' },
      { question: 'Is wound care currently available everywhere in the Chicago area?', answer: 'Program scope and geographic availability must be confirmed during intake for the specific address.' },
    ],
    related: [
      { label: 'Skilled nursing', href: '/services/skilled-nursing/', description: 'Learn how nursing assessment, teaching, and coordination work at home.' },
      { label: 'Post-surgical care', href: '/care/post-surgical-home-care/', description: 'Questions to prepare for recovery after surgery.' },
      { label: 'Request care', href: '/request-care/', description: 'Contact intake without sending detailed medical information online.' },
    ],
    safety: 'Seek urgent clinical guidance for new or worsening redness, warmth, swelling, drainage, odor, pain, fever, or a dressing that becomes saturated. Call 911 for uncontrolled bleeding or another emergency.',
    cta: { eyebrow: 'Confirm availability', title: 'Ask intake about ordered wound care.', copy: 'Call with the patient’s location and referral status. Do not email wound photos or detailed medical information unless intake gives you an approved secure method.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Referral options', secondaryHref: '/refer-a-patient/' },
  },
  'medicare-home-health': {
    sections: [
      { id: 'requirements', kicker: 'The basic requirements', title: 'Several conditions generally must be met together.', body: 'Medicare home health is an individualized benefit. In general, a beneficiary must need qualifying part-time or intermittent skilled services, be homebound under Medicare’s definition, be under the care of a physician or allowed practitioner, receive services under a plan of care, and use a Medicare-certified agency.', items: ['A qualifying skilled need', 'Homebound status documented for the individual', 'A related face-to-face assessment and provider certification', 'Orders and an established plan of care', 'A Medicare-certified home health agency'] },
      { id: 'coverage', kicker: 'What may be covered', title: 'Skilled services—not unlimited care at home.', body: 'When all requirements are met, coverage may include intermittent skilled nursing, physical therapy, occupational therapy, speech-language pathology, medical social services, and limited aide services tied to qualifying skilled care.' },
      { id: 'not-covered', kicker: 'Common limits', title: 'What Medicare home health generally does not replace.', items: ['24-hour care in the home', 'Meal delivery', 'Homemaker services unrelated to the care plan', 'Custodial or personal care when that is the only care needed'] },
      { id: 'next-questions', kicker: 'Questions to ask', title: 'Clarify eligibility, coverage, and availability separately.', items: ['What is the documented skilled need?', 'How does the provider describe homebound status?', 'Which disciplines and visit frequency are ordered?', 'Is the agency in network for the patient’s specific plan?', 'What written notice applies if Medicare may not pay?'] },
    ],
    faqs: [
      { question: 'Does needing help at home mean Medicare will cover home health?', answer: 'No. The beneficiary must meet all applicable eligibility and coverage requirements. Needing personal help alone is not enough.' },
      { question: 'Can someone leave home and still be considered homebound?', answer: 'Potentially. Medicare allows certain medical trips and short or infrequent absences. The determination depends on the individual facts and provider documentation.' },
      { question: 'Is Healing Hands Medicare-certified?', answer: 'Yes. The July 2026 CMS Provider Data Catalog lists Healing Hands Home Care, Inc. under CCN 147727 with an original certification date of October 10, 2002.' },
    ],
    related: [
      { label: 'Who qualifies?', href: '/medicare-home-health/who-qualifies/', description: 'Walk through the general eligibility requirements.' },
      { label: 'What Medicare may cover', href: '/medicare-home-health/what-medicare-covers/', description: 'Review covered service categories and common limits.' },
      { label: 'What homebound means', href: '/medicare-home-health/homebound-requirement/', description: 'Understand the two-part homebound standard.' },
    ],
    safety: 'This page provides general education, not an individual coverage decision. Confirm benefits with Medicare or the patient’s plan and discuss clinical eligibility with the ordering provider.',
    cta: { eyebrow: 'A practical next step', title: 'Separate the care need from the coverage question.', copy: 'Intake can explain what referral information is needed. Medicare or the patient’s plan makes the coverage determination.', primaryLabel: 'Check next steps', primaryHref: '/check-eligibility/', secondaryLabel: 'Call intake', secondaryHref: 'tel:+17737923333' },
  },
  'medicare-home-health/who-qualifies': {
    sections: [
      { id: 'skilled-need', kicker: 'Qualifying skilled need', title: 'The person must need a service that requires clinical skill.', body: 'Medicare generally requires intermittent skilled nursing, physical therapy, or speech-language pathology, or a continuing need for occupational therapy under applicable rules. Personal assistance alone is not a qualifying skilled need.' },
      { id: 'homebound', kicker: 'Homebound status', title: 'Leaving home must be difficult, require help, or be medically inadvisable.', body: 'The person must also normally be unable to leave home, and leaving must require considerable effort. Medical trips and some short or infrequent absences may still be allowed.' },
      { id: 'provider-plan', kicker: 'Provider & plan', title: 'Assessment, certification, orders, and a plan of care connect the benefit.', items: ['A related face-to-face assessment', 'Provider certification of eligibility', 'Orders for the needed disciplines', 'An established and periodically reviewed plan of care', 'Services from a Medicare-certified home health agency'] },
      { id: 'prepare', kicker: 'Prepare for review', title: 'Bring facts, not a self-diagnosis of eligibility.', items: ['The skilled reason home health is being considered', 'Recent hospital, surgery, or provider information', 'How the person leaves home and what help is required', 'The requested disciplines and patient location', 'The exact Medicare or Medicare Advantage plan'] },
    ],
    faqs: [
      { question: 'Is a hospital referral enough to qualify?', answer: 'No. A referral starts the process, but eligibility, documentation, coverage, agency acceptance, and service availability still must be reviewed.' },
      { question: 'Does homebound mean never leaving home?', answer: 'No. Medicare recognizes medical trips and certain short or infrequent absences. The full two-part standard still must be documented.' },
      { question: 'Can a diagnosis alone establish eligibility?', answer: 'No. Eligibility depends on the person’s skilled need, homebound status, provider certification, plan of care, and other applicable requirements.' },
    ],
    related: [
      { label: 'Full eligibility guide', href: '/resources/who-qualifies-for-medicare-home-health/', description: 'Read the requirements with examples and questions to ask.' },
      { label: 'What homebound means', href: '/resources/what-homebound-means-for-medicare-home-health/', description: 'Understand the two-part homebound standard.' },
      { label: 'What Medicare may cover', href: '/resources/what-medicare-covers-for-home-health/', description: 'Review service categories, limits, and costs.' },
    ],
    safety: 'This page is general education. The ordering provider documents clinical eligibility, and Medicare or the patient’s plan makes the coverage determination.',
    cta: { eyebrow: 'Check next steps', title: 'Start with the skilled need and referral status.', copy: 'Intake can explain which information is needed for review without promising admission or coverage.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Eligibility pathway', secondaryHref: '/check-eligibility/' },
  },
  'resources': {
    sections: [
      { id: 'medicare-guides', kicker: 'Medicare home health', title: 'Start with eligibility, coverage, and the homebound standard.', body: 'These guides use Medicare.gov and CMS sources to explain general rules in plain language. They do not make an individual coverage decision.' },
      { id: 'using-guides', kicker: 'How to use this library', title: 'Read, write down questions, then confirm the individual facts.', items: ['Use the guide that matches the immediate decision', 'Bring questions to the ordering provider and payer', 'Connect the topic to a relevant service or recovery page', 'Call intake for referral-process questions', 'Call 911 for an emergency'] },
    ],
    related: [
      { label: 'Who qualifies?', href: '/resources/who-qualifies-for-medicare-home-health/', description: 'The five general Medicare home health requirements.' },
      { label: 'What Medicare covers', href: '/resources/what-medicare-covers-for-home-health/', description: 'Covered service categories and common exclusions.' },
      { label: 'What homebound means', href: '/resources/what-homebound-means-for-medicare-home-health/', description: 'The two-part standard and permitted absences.' },
    ],
    safety: 'Educational content cannot diagnose a condition, determine eligibility, or replace advice from the patient’s healthcare professional.',
    cta: { eyebrow: 'Need a care-process answer?', title: 'Talk with intake about referral next steps.', copy: 'Keep ordinary email general and call for the approved method before sending protected health information.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Request care', secondaryHref: '/request-care/' },
  },
  'refer-a-patient': {
    sections: [
      { id: 'send', kicker: 'Referral channels', title: 'Use the channel that matches the information.', body: 'For a general routing question, call intake. For referral documents, call first to confirm the approved secure workflow. Do not place protected health information in an ordinary website form or unsecured email.', items: ['Phone: 773-792-3333', 'Fax: 773-792-3330', 'General intake email: intake@h3chealth.com', 'Office hours: Monday–Friday, 9:00 AM–5:30 PM'] },
      { id: 'prepare', kicker: 'Before you send', title: 'A concise referral reduces avoidable follow-up.', items: ['Patient contact and demographic information', 'Ordering provider and recent face-to-face documentation', 'Relevant order, diagnoses, and skilled need', 'Discharge summary or recent clinical note when applicable', 'Coverage information and requested disciplines', 'Safety, access, caregiver, or language considerations needed for coordination'] },
      { id: 'review', kicker: 'What intake reviews', title: 'Clinical fit, documentation, coverage, and availability.', body: 'Intake reviews the referral before acceptance. A referral does not guarantee admission, coverage, a particular discipline, or a start-of-care date.' },
      { id: 'status', kicker: 'Follow-up', title: 'Use direct contact for status and missing items.', body: 'Call intake to confirm receipt, ask what documentation is missing, or clarify the current decision. Do not send duplicate packets until intake confirms they are needed.' },
    ],
    faqs: [
      { question: 'Can I email a full patient referral?', answer: 'Do not use ordinary email for detailed health information unless Healing Hands confirms an approved secure method. Call intake for the current referral workflow.' },
      { question: 'What documents are always required?', answer: 'Requirements vary by payer, clinical need, and referral source. The list above is preparation guidance; intake confirms the exact packet.' },
      { question: 'Does a complete referral guarantee acceptance?', answer: 'No. Acceptance depends on clinical review, eligibility, coverage, staffing, service area, and whether the requested care can be delivered safely.' },
    ],
    related: [
      { label: 'For healthcare professionals', href: '/healthcare-professionals/', description: 'Referral guidance for clinicians, hospitals, and case managers.' },
      { label: 'Medicare eligibility', href: '/medicare-home-health/who-qualifies/', description: 'General Medicare home health requirements.' },
      { label: 'Skilled nursing', href: '/services/skilled-nursing/', description: 'Clinical follow-up, teaching, and monitoring at home.' },
    ],
    safety: 'Do not use email or a future website form for emergencies or urgent clinical changes. Call 911 for emergencies and use the established clinical escalation pathway for current patients.',
    cta: { eyebrow: 'Professional intake', title: 'Confirm the secure referral pathway.', copy: 'Call before transmitting protected health information. Intake can confirm the right destination and required documents.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Email a general question', secondaryHref: 'mailto:intake@h3chealth.com' },
  },
  'request-care': {
    sections: [
      { id: 'start', kicker: 'Start safely', title: 'Share only what intake needs to route the conversation.', body: 'The website does not yet use an approved secure submission service. Call intake for care questions. If you email, keep the message general and do not include diagnoses, medication lists, insurance identifiers, or other detailed health information.', items: ['Your name and preferred callback number', 'Whether you are the patient, family member, or professional', 'The patient’s city or ZIP code for an availability check', 'Whether a clinician or discharge team has discussed home health'] },
      { id: 'prepare', kicker: 'What to have nearby', title: 'A few details can make the call more useful.', items: ['Ordering clinician or discharge-team contact, if applicable', 'The general reason home health is being considered', 'Insurance plan name—not the member number in ordinary email', 'Questions about referral, eligibility, or service availability'] },
      { id: 'expect', kicker: 'What happens next', title: 'An intake conversation begins review; it is not an admission decision.', body: 'Intake may request additional clinical, referral, coverage, and location information through an approved process. Timing and acceptance depend on the individual review.' },
    ],
    faqs: [
      { question: 'Can a family member call?', answer: 'Yes. A family member or caregiver may start a general conversation, though the agency may need patient permission and clinician documentation before discussing or arranging care.' },
      { question: 'Can I send medical records by email?', answer: 'Do not send detailed medical records to ordinary email. Call intake for the approved secure method.' },
      { question: 'Is this for emergencies?', answer: 'No. Call 911 or seek emergency care for an emergency.' },
    ],
    related: [
      { label: 'Getting started', href: '/patients-families/getting-started/', description: 'Understand the typical referral and review sequence.' },
      { label: 'Check eligibility', href: '/check-eligibility/', description: 'Prepare for a general eligibility conversation.' },
      { label: 'Services', href: '/services/', description: 'Explore the disciplines that may be part of a home health plan.' },
    ],
    safety: 'For severe symptoms, immediate danger, or another emergency, call 911. Do not wait for an intake callback or email response.',
    cta: { eyebrow: 'Healing Hands intake', title: 'Call to discuss the next safe step.', copy: 'The intake team can explain what information may be needed and how to share it securely.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Email a general question', secondaryHref: 'mailto:intake@h3chealth.com' },
  },
};
