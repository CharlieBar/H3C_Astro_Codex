export interface DetailSection {
  id: string;
  kicker: string;
  title: string;
  body?: string;
  items?: string[];
  links?: { label: string; href: string; description: string }[];
  process?: { label: string; description: string }[];
}

export interface PageDetail {
  sections: DetailSection[];
  heroActions?: { label: string; href: string; event: 'phone_click' | 'fax_click'; type: 'phone' | 'fax' }[];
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
  'services/physical-therapy': {
    sections: [
      { id: 'who-it-helps', kicker: 'Who it may help', title: 'Skilled movement practice tied to daily function.', body: 'Home physical therapy may be considered when illness, injury, surgery, weakness, pain, or a change in balance makes walking and everyday mobility harder. Services depend on evaluation, orders, eligibility, and the plan of care.', items: ['People returning home after a hospital or rehabilitation stay', 'Patients recovering from knee, hip, or other surgery', 'People with new weakness, balance concerns, or difficulty walking', 'Patients learning to use a walker, cane, or other ordered device'] },
      { id: 'home-setting', kicker: 'Why home matters', title: 'Practice happens where the real obstacles are.', body: 'The therapist can evaluate movement in the spaces the patient actually uses: the bed, chairs, bathroom, hallways, entry steps, and usual walking routes. That context helps connect clinical goals to safer daily routines.', items: ['Bed mobility and transfers', 'Sit-to-stand practice from the patient’s own chairs', 'Walking on the home’s actual surfaces and routes', 'Stair and threshold practice when appropriate', 'Home safety and fall-risk observations', 'Caregiver instruction for safe assistance'] },
      { id: 'visit', kicker: 'During a visit', title: 'Assessment, practice, education, and measurable goals.', body: 'A visit may include assessment of strength, balance, gait, transfers, endurance, pain, and device use, followed by exercises or functional practice ordered for the individual. The therapist documents progress and communicates relevant changes to the care team.' },
      { id: 'questions', kicker: 'Questions to ask', title: 'Understand what to practice between visits.', items: ['Which activity is the immediate priority?', 'How much help should a caregiver provide?', 'Is the walker or cane fitted and used correctly?', 'Which symptoms mean stop, call the care team, or seek emergency help?', 'How will progress be measured in the home?'] },
    ],
    faqs: [
      { question: 'Is home physical therapy only for people who cannot walk?', answer: 'No. It may address balance, transfers, strength, endurance, stairs, device use, and other functional needs. Admission and the plan depend on the individual evaluation and eligibility requirements.' },
      { question: 'Will therapy guarantee independent walking?', answer: 'No. Goals and progress vary with the person’s condition, orders, participation, safety, and response to treatment. The therapist sets realistic, measurable goals after evaluation.' },
      { question: 'Should family members practice transfers without instruction?', answer: 'Ask the therapist to demonstrate and observe the technique first. A transfer that is safe for one person may not be safe for another.' },
    ],
    related: [
      { label: 'Post-hospital care', href: '/care/post-hospital-care/', description: 'Prepare for mobility, medication, and safety questions after discharge.' },
      { label: 'Post-surgical care', href: '/care/post-surgical-home-care/', description: 'Connect recovery instructions with movement and clinical follow-up at home.' },
      { label: 'Medicare home health', href: '/medicare-home-health/', description: 'Review the general requirements for covered home health services.' },
    ],
    safety: 'Stop activity and follow the care plan’s escalation instructions for new or worsening symptoms. Call 911 for chest pain, severe breathing difficulty, signs of stroke, loss of consciousness, a serious fall injury, or another emergency.',
    cta: { eyebrow: 'Talk with intake', title: 'Could home physical therapy fit the recovery plan?', copy: 'Intake can explain the referral information needed and confirm current availability without promising admission or an outcome.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Request care', secondaryHref: '/request-care/' },
  },
  'care/post-hospital-care': {
    sections: [
      { id: 'transition', kicker: 'Hospital to home', title: 'The discharge plan has to work in daily life.', body: 'A hospital order or recommendation may begin the home health process, but the agency still reviews the skilled need, documentation, eligibility, coverage, staffing, and service availability. Not every discharged patient qualifies.', items: ['Confirm which clinician will follow the patient after discharge', 'Reconcile the medication list and identify what changed', 'Understand wound, equipment, diet, and activity instructions', 'Know which follow-up appointments are already scheduled'] },
      { id: 'first-days', kicker: 'What home health may address', title: 'Turn written instructions into safer routines.', body: 'Depending on the order and plan of care, skilled nursing or therapy may assess the patient, reinforce education, review medication instructions, monitor a wound or condition, practice mobility, evaluate the home setup, and communicate important findings.', items: ['New or changed medications', 'Walking, transfers, stairs, and fall risk', 'Ordered wound or device care', 'New equipment and supplies', 'Patient and caregiver questions', 'Changes that should reach the ordering clinician'] },
      { id: 'prepare', kicker: 'Prepare the home', title: 'Keep the essential information together.', items: ['Discharge instructions and current medication list', 'Provider, pharmacy, and agency contact information', 'Ordered equipment and supplies', 'A clear walking path and safe place for visits', 'A written list of symptoms, questions, and changes'] },
      { id: 'coordination', kicker: 'Care coordination', title: 'Home findings should connect back to the clinical plan.', body: 'The home health team follows the authorized plan, documents visits, and communicates clinically significant changes through established channels. Medication or treatment changes must come from an authorized prescriber.' },
    ],
    faqs: [
      { question: 'Does a hospital order guarantee home health admission?', answer: 'No. The order or referral starts the process. The agency must still review clinical fit, documentation, eligibility, coverage, staffing, and service availability.' },
      { question: 'What if the discharge medication list is confusing?', answer: 'Do not guess or stop a medication on your own. Contact the discharging team, prescribing clinician, pharmacist, or home health clinician through the established pathway.' },
      { question: 'How soon will the first visit happen?', answer: 'Timing depends on the individual referral and review. The website does not promise same-day, next-day, or another start-of-care timeframe.' },
    ],
    related: [
      { label: 'Skilled nursing', href: '/services/skilled-nursing/', description: 'Assessment, teaching, monitoring, and ordered care at home.' },
      { label: 'Physical therapy', href: '/services/physical-therapy/', description: 'Functional mobility practice in the patient’s real environment.' },
      { label: 'What happens after a hospital order', href: '/resources/what-happens-after-hospital-orders-home-health/', description: 'A step-by-step guide to referral review and the first visit.' },
    ],
    safety: 'Use the discharge instructions and care team’s escalation plan for concerning changes. Call 911 for severe breathing difficulty, chest pain, signs of stroke, uncontrolled bleeding, loss of consciousness, or another emergency.',
    cta: { eyebrow: 'Plan the transition', title: 'Ask intake what is needed after discharge.', copy: 'Have the discharge team and ordering clinician information nearby. Intake can explain the review process and approved way to share documents.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Request care', secondaryHref: '/request-care/' },
  },
  'care/post-surgical-home-care': {
    sections: [
      { id: 'support', kicker: 'Recovery at home', title: 'Follow the surgeon’s plan in the setting where recovery happens.', body: 'Home health may be considered when a patient has an ordered skilled need after surgery and can receive care safely at home. Eligibility and the disciplines involved are individualized.', items: ['Skilled assessment and patient or caregiver teaching', 'Ordered wound monitoring or dressing care', 'Medication and symptom education within the plan', 'Walking, transfers, stairs, and exercise practice', 'Home safety and assistive-device use', 'Communication with the surgeon or ordering clinician'] },
      { id: 'prepare', kicker: 'Before coming home', title: 'Set up the route, supplies, and questions.', items: ['Place frequently used items within easy reach', 'Clear walking paths and secure loose rugs or cords', 'Confirm equipment and weight-bearing instructions', 'Keep the discharge plan, medication list, and follow-up schedule together', 'Ask who to call about the incision, pain, swelling, fever, or mobility changes'] },
      { id: 'visit', kicker: 'During visits', title: 'Clinical follow-up and functional practice stay connected.', body: 'A nurse may assess, teach, or perform ordered care. A physical therapist may evaluate movement and practice transfers, gait, stairs, or an individualized exercise program. The exact work follows the order and plan of care.' },
      { id: 'questions', kicker: 'Questions to ask', title: 'Know the boundaries of the recovery plan.', items: ['What activity and weight-bearing instructions apply?', 'How should the incision or dressing be monitored?', 'Which symptoms should be reported, and to whom?', 'Which device should be used for each walking route?', 'When are the surgeon and therapy follow-ups?'] },
    ],
    faqs: [
      { question: 'Does every surgery qualify for home health?', answer: 'No. The person must have an appropriate skilled need and meet the applicable clinical, documentation, payer, and service requirements.' },
      { question: 'Can home health replace the surgeon’s follow-up?', answer: 'No. Home health works within the ordered plan and communicates relevant findings, but it does not replace surgical follow-up or individualized medical direction.' },
      { question: 'Can the website tell me how to change a dressing?', answer: 'No. Dressing care must follow the patient-specific order and clinician instruction. Contact the care team if the instructions are unclear.' },
    ],
    related: [
      { label: 'Physical therapy', href: '/services/physical-therapy/', description: 'Practice mobility, transfers, stairs, and device use at home.' },
      { label: 'Skilled nursing', href: '/services/skilled-nursing/', description: 'Ordered assessment, teaching, monitoring, and clinical care.' },
      { label: 'Wound care', href: '/services/wound-care/', description: 'Understand ordered wound follow-up and escalation guidance.' },
      { label: 'Knee replacement guide', href: '/resources/home-health-after-knee-replacement/', description: 'Questions and preparation for recovery after knee replacement.' },
      { label: 'Hip replacement guide', href: '/resources/home-health-after-hip-replacement/', description: 'Home setup, movement, and clinical follow-up after hip replacement.' },
      { label: 'Medicare home health', href: '/medicare-home-health/', description: 'Review general eligibility and coverage requirements.' },
    ],
    safety: 'Follow the surgeon’s written instructions for urgent concerns. Call 911 for severe breathing difficulty, chest pain, signs of stroke, uncontrolled bleeding, loss of consciousness, or another emergency.',
    cta: { eyebrow: 'Prepare the referral', title: 'Connect the surgical plan to home.', copy: 'Intake can explain what information may be needed from the surgeon or discharge team and confirm current service availability.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Referral pathway', secondaryHref: '/refer-a-patient/' },
  },
  'healthcare-professionals': {
    sections: [
      { id: 'pathway', kicker: 'Referral pathway', title: 'Start with the skilled need and current clinical story.', body: 'Call intake for routing and to confirm the approved transmission method. The team reviews whether the requested services can be delivered safely and appropriately under a home health plan.', items: ['Identify the ordering physician or allowed practitioner', 'State the skilled reason for home health', 'Include recent clinical and functional information', 'Identify requested disciplines and patient location', 'Share coverage information through the approved workflow', 'Note safety, access, caregiver, and language considerations'] },
      { id: 'disciplines', kicker: 'Clinical disciplines', title: 'Match the referral to the patient’s needs at home.', items: ['Skilled nursing', 'Physical therapy', 'Occupational therapy', 'Speech-language pathology', 'Medical social services', 'Home health aide services within an eligible plan', 'Wound care as represented in current agency materials, subject to case-specific availability'] },
      { id: 'coordination', kicker: 'Coordination philosophy', title: 'Close the loop without overpromising the outcome.', body: 'The agency reviews the referral, clarifies missing information, coordinates an accepted plan with the ordering provider, and communicates relevant status or clinical changes through established channels. The website does not guarantee admission or timing.' },
      { id: 'documentation', kicker: 'Documentation notes', title: 'Requirements vary; intake confirms the exact packet.', body: 'A recent clinical note or discharge summary, orders, diagnoses supporting the skilled need, medication information, and face-to-face documentation may be relevant. The exact required documents depend on the individual referral and payer rules.' },
    ],
    faqs: [
      { question: 'Who may initiate a referral inquiry?', answer: 'Physicians, hospital teams, discharge planners, case managers, social workers, practice staff, patients, and families may start a conversation. Required orders and documentation still must come from appropriate sources.' },
      { question: 'Can protected health information be emailed to the general intake address?', answer: 'Do not send protected health information through ordinary email unless intake confirms an approved secure method. Call for the current referral workflow.' },
      { question: 'Does Healing Hands guarantee acceptance or a start date?', answer: 'No. Clinical fit, documentation, eligibility, coverage, staffing, service area, and safe delivery must be reviewed first.' },
    ],
    related: [
      { label: 'Refer a patient', href: '/refer-a-patient/', description: 'Phone, fax, preparation, and status guidance for referrals.' },
      { label: 'Medicare documentation', href: '/medicare-home-health/physician-orders/', description: 'Why assessment, certification, orders, and the plan of care matter.' },
      { label: 'Post-hospital care', href: '/care/post-hospital-care/', description: 'Support the transition from discharge instructions to home.' },
    ],
    safety: 'Use established clinical escalation channels for current patients. Do not use general email for emergencies or urgent patient changes; call 911 for emergencies.',
    cta: { eyebrow: 'Professional intake', title: 'Confirm the referral pathway before sending records.', copy: 'Call intake for the approved secure destination, case-specific documentation requirements, or referral status.', primaryLabel: 'Refer a patient', primaryHref: '/refer-a-patient/', secondaryLabel: 'Call 773-792-3333', secondaryHref: 'tel:+17737923333' },
  },
  'patients-families': {
    sections: [
      { id: 'what-it-is', kicker: 'What home health is', title: 'Intermittent clinical care delivered under a plan.', body: 'Home health is different from around-the-clock home care or companionship. Depending on orders and eligibility, nurses, therapists, medical social workers, or home health aides may visit for specific goals and services.' },
      { id: 'start', kicker: 'How to start', title: 'A conversation begins the review.', items: ['Call intake or speak with the ordering clinician or discharge team', 'Identify the skilled need being considered', 'Ask what assessment, order, and referral documents are needed', 'Confirm coverage and availability for the patient’s address', 'Understand that a conversation or referral does not guarantee admission'] },
      { id: 'first-visit', kicker: 'The first visit', title: 'Expect assessment, questions, and a clearer plan.', body: 'The clinician confirms information, assesses needs within the discipline’s scope, reviews orders and safety, explains the visit plan, and identifies what the patient or caregiver should know between visits.', items: ['Have the medication list and discharge instructions ready', 'Keep ordered equipment and supplies available', 'Write down symptoms, changes, and questions', 'Ask who to call after hours and in an emergency'] },
      { id: 'family-role', kicker: 'How family can help', title: 'Support understanding without taking over.', items: ['Listen and take notes with the patient’s permission', 'Use teach-back to confirm instructions', 'Help keep pathways, equipment, and supplies organized', 'Report changes through the care plan’s channels', 'Protect the patient’s choices, privacy, and independence'] },
    ],
    faqs: [
      { question: 'Who comes to the home?', answer: 'Only the disciplines ordered and accepted into the plan may visit. This may include nursing, physical therapy, occupational therapy, speech-language pathology, medical social services, or eligible aide services.' },
      { question: 'Does Medicare cover home health?', answer: 'Medicare may cover qualifying home health services when all requirements are met. Coverage is individualized and is not guaranteed by contacting the agency.' },
      { question: 'How is home health different from home care?', answer: 'Home health is skilled, clinician-directed, and generally intermittent. “Home care” may refer to non-clinical companion or custodial support, which follows different eligibility and payment rules.' },
      { question: 'What should I do in an emergency?', answer: 'Call 911 or seek emergency medical care. Do not wait for a website, email, or routine home health response.' },
    ],
    related: [
      { label: 'What is home health?', href: '/resources/what-is-home-health-care/', description: 'A plain-language family guide to skilled care at home.' },
      { label: 'Who may qualify?', href: '/medicare-home-health/who-qualifies/', description: 'Understand the general Medicare home health framework.' },
      { label: 'What to expect', href: '/patients-families/what-to-expect/', description: 'Prepare for visits and communication with the care team.' },
    ],
    safety: 'Call 911 for an emergency. For concerning but non-emergency changes, use the specific instructions and phone numbers provided by the patient’s current care team.',
    cta: { eyebrow: 'A calm next step', title: 'Call intake with the question you have now.', copy: 'You do not need to determine eligibility alone. Intake can explain the process and what information may be needed.', primaryLabel: 'Request care', primaryHref: '/request-care/', secondaryLabel: 'Understand Medicare home health', secondaryHref: '/medicare-home-health/' },
  },
  'check-eligibility': {
    sections: [
      { id: 'not-automated', kicker: 'What this pathway is', title: 'A guided conversation—not an automated determination.', body: 'The website cannot determine Medicare eligibility, payer coverage, agency acceptance, or whether a particular discipline is appropriate. Intake can help identify the information needed for an individual review.' },
      { id: 'medicare', kicker: 'For Medicare questions', title: 'Several requirements generally must be met together.', items: ['A qualifying part-time or intermittent skilled need', 'Homebound status under Medicare’s definition', 'Provider assessment, certification, and orders', 'An established and periodically reviewed plan of care', 'Services from a Medicare-certified home health agency'] },
      { id: 'prepare', kicker: 'Before you call', title: 'Have the facts that shape the review.', items: ['The general skilled need or recovery concern', 'Ordering clinician or discharge-team information', 'How the person currently leaves home and what help is required', 'The requested services and patient location', 'The exact insurance plan name without emailing member identifiers'] },
    ],
    faqs: [
      { question: 'Can Healing Hands guarantee Medicare coverage?', answer: 'No. Medicare or the patient’s health plan makes coverage determinations based on the individual facts and applicable rules.' },
      { question: 'Does a physician order guarantee admission?', answer: 'No. Orders are important, but the agency still reviews clinical fit, documentation, eligibility, coverage, staffing, service area, and safe delivery.' },
      { question: 'Should I email my Medicare number?', answer: 'No. Do not send Medicare, insurance member, Social Security, or detailed health information through ordinary email. Call for the approved workflow.' },
    ],
    related: [
      { label: 'Medicare home health', href: '/medicare-home-health/', description: 'The benefit, general requirements, covered services, and limits.' },
      { label: 'Who qualifies?', href: '/resources/who-qualifies-for-medicare-home-health/', description: 'A detailed plain-language eligibility guide.' },
      { label: 'Request care', href: '/request-care/', description: 'Contact intake safely without an unapproved online form.' },
    ],
    safety: 'Eligibility questions are not emergency care. Call 911 for an emergency or follow the current clinician’s urgent instructions for concerning changes.',
    cta: { eyebrow: 'General eligibility conversation', title: 'Call intake, then confirm benefits with the payer.', copy: 'Healing Hands can explain the referral review. Medicare or the patient’s plan makes the coverage determination.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Medicare eligibility guide', secondaryHref: '/medicare-home-health/who-qualifies/' },
  },
  'about/careers': {
    sections: [
      { id: 'interest', kicker: 'Career interest', title: 'Ask what roles and application steps are current.', body: 'No online careers form is configured because an approved secure submission destination has not been confirmed. Call the office for current openings and the approved application process.', items: ['Ask which roles are currently open', 'Confirm where to send a resume or application', 'Do not send identity documents or other sensitive records to an unverified address', 'Expect role-specific credential and background requirements to be explained during the approved process'] },
    ],
    related: [
      { label: 'About Healing Hands', href: '/about/', description: 'The agency’s approach to coordinated care at home.' },
      { label: 'Our disciplines', href: '/services/', description: 'Explore the services represented in current agency records.' },
      { label: 'General contact', href: '/contact/', description: 'Office phone, hours, address, and general contact information.' },
    ],
    cta: { eyebrow: 'Career interest', title: 'Call for current opportunities.', copy: 'The office can confirm whether a role is open and provide the approved application instructions.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333' },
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
      { label: 'How to get a referral', href: '/resources/how-to-get-home-health-referral/', description: 'Provider orders, referral review, and secure next steps.' },
      { label: 'After a hospital order', href: '/resources/what-happens-after-hospital-orders-home-health/', description: 'Prepare for referral review, discharge, and the first visit.' },
      { label: 'After knee replacement', href: '/resources/home-health-after-knee-replacement/', description: 'Home setup, mobility practice, and clinical follow-up.' },
      { label: 'After hip replacement', href: '/resources/home-health-after-hip-replacement/', description: 'Prepare the home and understand therapy and nursing roles.' },
      { label: 'Skilled wound care at home', href: '/resources/when-skilled-wound-care-at-home-is-appropriate/', description: 'When ordered wound follow-up may require nursing skill.' },
      { label: 'What a home health nurse does', href: '/resources/what-home-health-nurse-does/', description: 'Assessment, ordered care, teaching, and coordination.' },
      { label: 'What home physical therapy looks like', href: '/resources/what-home-physical-therapy-looks-like/', description: 'Movement assessment and practice in the real home environment.' },
    ],
    safety: 'Educational content cannot diagnose a condition, determine eligibility, or replace advice from the patient’s healthcare professional.',
    cta: { eyebrow: 'Need a care-process answer?', title: 'Talk with intake about referral next steps.', copy: 'Keep ordinary email general and call for the approved method before sending protected health information.', primaryLabel: 'Call 773-792-3333', primaryHref: 'tel:+17737923333', secondaryLabel: 'Request care', secondaryHref: '/request-care/' },
  },
  'refer-a-patient': {
    heroActions: [
      { label: 'Call intake', href: 'tel:+17737923333', event: 'phone_click', type: 'phone' },
      { label: 'Fax referral', href: 'tel:+17737923330', event: 'fax_click', type: 'fax' },
    ],
    sections: [
      { id: 'who-can-refer', kicker: 'Who can refer', title: 'A professional referral can begin from many care settings.', body: 'Physicians and allowed practitioners, hospital and rehabilitation teams, discharge planners, case managers, social workers, and practice staff may begin the conversation. Patients and families may also call intake, though required orders and documentation must come from appropriate sources.' },
      { id: 'when-to-consider', kicker: 'When home health may be considered', title: 'Start with the skilled need and the patient’s ability to receive care safely at home.', items: ['Clinical follow-up after hospitalization or surgery', 'Intermittent skilled nursing assessment, teaching, monitoring, or ordered treatment', 'Functional changes that may require physical, occupational, or speech therapy', 'Caregiver teaching tied to the clinician-directed plan', 'Home health aide or medical social services within an eligible coordinated plan'] },
      { id: 'services', kicker: 'Services available', title: 'Connect the referral to the appropriate discipline.', links: [
        { label: 'Skilled Nursing', href: '/services/skilled-nursing/', description: 'Assessment, teaching, monitoring, and ordered nursing care.' },
        { label: 'Physical Therapy', href: '/services/physical-therapy/', description: 'Mobility, balance, strength, transfers, and functional recovery.' },
        { label: 'Occupational Therapy', href: '/services/occupational-therapy/', description: 'Daily activities, home safety, and adaptive techniques.' },
        { label: 'Speech Therapy', href: '/services/speech-therapy/', description: 'Communication, cognition, and related functional needs.' },
        { label: 'Medical Social Services', href: '/services/medical-social-worker/', description: 'Resource guidance, planning, and patient-family support.' },
        { label: 'Home Health Aide', href: '/services/home-health-aide/', description: 'Eligible personal-care support within the plan of care.' },
        { label: 'Wound Care', href: '/services/wound-care/', description: 'Ordered wound assessment, care, teaching, and escalation.' },
      ] },
      { id: 'process', kicker: 'Referral process', title: 'A clear path from referral to start-of-care planning.', process: [
        { label: 'Referral', description: 'Intake receives the referral through the approved workflow.' },
        { label: 'Intake review', description: 'The team checks the request and identifies missing information.' },
        { label: 'Eligibility / clinical review', description: 'Clinical fit, documentation, coverage, staffing, and service availability are reviewed.' },
        { label: 'Provider coordination', description: 'The team clarifies orders and the plan with the ordering provider when needed.' },
        { label: 'Start-of-care planning', description: 'If accepted, the team coordinates the individualized next step without promising a universal timeframe.' },
      ] },
      { id: 'prepare', kicker: 'What information may be needed', title: 'Prepare a concise packet; intake confirms the exact requirements.', body: 'Referral documentation may vary by patient, payer, and clinical situation. The Healing Hands intake team can confirm what is needed for a specific referral.', items: ['Patient contact and demographic information', 'Ordering provider and recent face-to-face documentation', 'Relevant order, diagnoses, and skilled need', 'Discharge summary or recent clinical note when applicable', 'Coverage information and requested disciplines', 'Safety, access, caregiver, or language considerations needed for coordination'] },
      { id: 'coordination', kicker: 'How care is coordinated', title: 'Close the loop across intake, provider, patient, and care team.', body: 'Intake reviews the referral, clarifies missing information, and coordinates accepted services with the ordering provider and the patient’s plan of care. Call intake to confirm receipt, ask what is missing, or clarify current status.' },
      { id: 'medicare', kicker: 'Medicare & documentation guidance', title: 'Orders and documentation support the review; they do not guarantee admission or coverage.', body: 'For Medicare home health, qualifying skilled need, homebound status, provider assessment and certification, orders, a plan of care, and other applicable requirements generally work together. The payer makes coverage determinations, and Healing Hands must still review clinical fit and availability.' },
      { id: 'send', kicker: 'Direct contact', title: 'Use the channel that matches the information.', body: 'Call intake for routing and to confirm the approved secure transmission method. Fax referral documents only after confirming the current workflow. Keep ordinary email limited to general questions without protected health information.', items: ['Phone: 773-792-3333', 'Fax: 773-792-3330', 'General intake email: intake@h3chealth.com', 'Office hours: Monday–Friday, 9:00 AM–5:30 PM'] },
    ],
    faqs: [
      { question: 'Can I email a full patient referral?', answer: 'Do not use ordinary email for detailed health information unless Healing Hands confirms an approved secure method. Call intake for the current referral workflow.' },
      { question: 'What documents are always required?', answer: 'Requirements vary by payer, clinical need, and referral source. The list above is preparation guidance; intake confirms the exact packet.' },
      { question: 'Does a complete referral guarantee acceptance?', answer: 'No. Acceptance depends on clinical review, eligibility, coverage, staffing, service area, and whether the requested care can be delivered safely.' },
    ],
    related: [
      { label: 'For healthcare professionals', href: '/healthcare-professionals/', description: 'Referral guidance for clinicians, hospitals, and case managers.' },
      { label: 'Medicare eligibility', href: '/medicare-home-health/who-qualifies/', description: 'General Medicare home health requirements.' },
      { label: 'Physician orders', href: '/medicare-home-health/physician-orders/', description: 'How assessment, certification, orders, and the plan of care connect.' },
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
