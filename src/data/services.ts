export interface Service {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  intro: string;
  includes: string[];
  helps: string[];
}

export const services: Service[] = [
  {
    slug: 'skilled-nursing', title: 'Skilled nursing care in the comfort of home.', eyebrow: 'Skilled Nursing',
    description: 'Clinical assessment, teaching, monitoring, and ordered nursing services delivered at home in Chicago.',
    intro: 'Skilled nursing may help when professional follow-up is needed after hospitalization, surgery, a change in condition, or for clinical needs that can safely be managed at home.',
    includes: ['Wound assessment and ordered care', 'Diabetes teaching and monitoring', 'Medication management and education', 'Blood pressure and disease-process teaching', 'Catheter, ostomy, and tracheostomy education', 'IV infusion therapy when ordered'],
    helps: ['After a hospital discharge', 'After surgery', 'When a wound needs professional follow-up', 'When a new diagnosis requires education'],
  },
  {
    slug: 'physical-therapy', title: 'Physical therapy at home for safer movement and recovery.', eyebrow: 'Physical Therapy',
    description: 'Home physical therapy focused on strength, mobility, balance, gait, and functional recovery.',
    intro: 'Home physical therapy focuses on functional movement where it matters most: the patient’s actual home environment.',
    includes: ['Therapeutic exercise', 'Gait and transfer training', 'Balance and home-mobility practice', 'Arthritis management', 'Muscle re-education', 'Pre- and post-surgical knee and hip support'],
    helps: ['Safer walking', 'Improved strength and balance', 'Better transfers', 'Greater confidence moving through the home'],
  },
  {
    slug: 'occupational-therapy', title: 'Occupational therapy at home for daily independence.', eyebrow: 'Occupational Therapy',
    description: 'Practical support for daily activities, home safety, adaptive techniques, and independence.',
    intro: 'Occupational therapy focuses on the tasks people need and want to perform in everyday life, within the environment where those tasks happen.',
    includes: ['Activities-of-daily-living training', 'Fine-motor coordination', 'Perceptual-motor work', 'Assistive-device training', 'Adaptive equipment education', 'Home-safety strategies'],
    helps: ['Dressing and bathing routines', 'Safer household activity', 'Adapting after functional changes', 'Using equipment with confidence'],
  },
  {
    slug: 'speech-therapy', title: 'Speech therapy at home for communication and related needs.', eyebrow: 'Speech Therapy',
    description: 'Home-based speech-language services for communication and related functional needs when ordered.',
    intro: 'Speech therapy may support speech, language, communication, cognition, and swallowing needs when evaluation, orders, and the plan of care indicate it is appropriate.',
    includes: ['Speech and articulation practice', 'Language support', 'Non-oral communication strategies', 'Cognitive-communication support', 'Patient and caregiver education', 'Swallowing support when ordered and appropriate'],
    helps: ['Changes after illness or injury', 'Communication challenges', 'Cognitive-communication needs', 'Caregiver education'],
  },
  {
    slug: 'medical-social-worker', title: 'Support for the practical side of recovery at home.', eyebrow: 'Medical Social Worker',
    description: 'Guidance with resources, planning, and patient and family support during recovery.',
    intro: 'Medical needs can create practical, financial, and emotional questions. Medical social work can help connect the care plan with real-world resources.',
    includes: ['Community-resource assessment', 'Long-term planning guidance', 'Senior housing application support', 'Financial-assistance counseling', 'Patient and family emotional support', 'Department of Aging referrals'],
    helps: ['Navigating community resources', 'Planning for changing care needs', 'Understanding support options', 'Connecting clinical and practical needs'],
  },
  {
    slug: 'home-health-aide', title: 'Home health aide support within a coordinated plan.', eyebrow: 'Home Health Aide',
    description: 'Personal-care assistance provided as part of an eligible home-health plan of care.',
    intro: 'Home health aides can assist with certain personal-care and functional needs when those services are part of an eligible home-health plan of care.',
    includes: ['Personal care within the plan of care', 'Range-of-motion exercise assistance', 'Activities-of-daily-living support', 'Assistance with ambulatory aids', 'Observation and reporting to the care team'],
    helps: ['Patients also receiving qualifying skilled services', 'Daily routines included in the authorized plan', 'Reinforcing safe functional routines'],
  },
  {
    slug: 'wound-care', title: 'Wound care at home with a consistent clinical approach.', eyebrow: 'Wound Care',
    description: 'Structured nursing support for wound assessment, ordered care, education, and monitoring.',
    intro: 'Wound care often depends on careful assessment, consistent technique, patient and caregiver education, and timely communication when a wound changes.',
    includes: ['Wound assessment and monitoring', 'Ordered dressing changes', 'Patient and caregiver education', 'Infection-prevention teaching', 'Communication with the ordering clinician', 'Escalation when changes require attention'],
    helps: ['Surgical wound follow-up', 'Pressure-injury care when ordered', 'Diabetic wound monitoring', 'Caregiver technique and safety education'],
  },
];
