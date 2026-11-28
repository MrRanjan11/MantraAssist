import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@sanity/client'

// Read Sanity CLI auth token
const configPath = 'C:/Users/Mantra/.config/sanity/config.json'
if (!fs.existsSync(configPath)) {
  console.error('No Sanity CLI config found at', configPath)
  process.exit(1)
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
const token = config.authToken

if (!token) {
  console.error('No authToken found in Sanity config')
  process.exit(1)
}

const client = createClient({
  projectId: 'eu4lo2e5',
  dataset: 'production',
  token: token,
  apiVersion: '2026-02-01',
  useCdn: false,
})

async function run() {
  console.log('Connecting to Sanity project eu4lo2e5...')

  // 1. Site Settings
  console.log('Creating Site Settings...')
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    companyName: 'MantraAssist',
    supportEmail: 'contact@mantraassist.com',
    contactPhone: '+1 (800) 555-0199',
    address: 'Global Healthcare Automation Solutions',
    socialLinks: {
      twitter: 'https://x.com/MantraAssist',
      linkedin: 'https://www.linkedin.com/company/mantraassist/',
      youtube: 'https://www.youtube.com/@mantra.assist',
      instagram: 'https://www.instagram.com/mantraassist/',
      facebook: 'https://www.facebook.com/mantraassist/',
    },
    announcement: {
      enabled: true,
      message: 'MantraAssist 2.0 is live! Explore our new AI Healthcare Voice Agents.',
      link: 'https://mantraassist.com/voice-ai',
    },
  })

  // 2. Solutions
  console.log('Importing Core Solutions...')
  const solutions = [
    {
      _id: 'solution-voice-ai',
      _type: 'solution',
      title: 'Voice AI',
      slug: { _type: 'slug', current: 'voice-ai' },
      badge: 'AI VOICE AGENTS FOR CLINICS',
      heroHeadline: 'AI Voice Agents for Healthcare Practice & Patient Engagement',
      heroSubheadline:
        'Automate inbound patient calls, 24/7 call answering, appointment bookings, prescription triage, and patient follow-ups with natural medical conversational AI.',
      metrics: [
        { _key: 'm1', value: '70%', label: 'Task Automation' },
        { _key: 'm2', value: '98%', label: 'Transcription Accuracy' },
        { _key: 'm3', value: '24/7', label: 'Availability' },
      ],
      features: [
        { _key: 'f1', title: '24/7 Inbound Call Answering', description: 'Zero missed calls with instant response in fluent natural voice.' },
        { _key: 'f2', title: 'Live EHR Scheduling Integration', description: 'Real-time calendar booking syncing directly with Epic, Cerner, AthenaHealth, and NextGen.' },
        { _key: 'f3', title: 'Intelligent Clinical Triage', description: 'Protocol-based routing ensuring emergency calls reach providers immediately.' },
      ],
      ctaText: 'Request a Demo',
    },
    {
      _id: 'solution-call-center-automation',
      _type: 'solution',
      title: 'Call Center Automation',
      slug: { _type: 'slug', current: 'call-center-automation' },
      badge: 'HEALTHCARE CALL CENTER AUTOMATION',
      heroHeadline: 'Healthcare Call Center Automation Software',
      heroSubheadline:
        'Transform high call volumes into streamlined patient care journeys. Reduce call wait times to zero and eliminate staff burnout.',
      metrics: [
        { _key: 'm1', value: '< 2 sec', label: 'Average Pickup Time' },
        { _key: 'm2', value: '85%', label: 'First-Call Resolution' },
        { _key: 'm3', value: '60%', label: 'Overhead Cost Reduction' },
      ],
      features: [
        { _key: 'f1', title: 'Multi-Line Overflow Handling', description: 'Handle 100+ concurrent calls during peak morning rushes with zero hold times.' },
        { _key: 'f2', title: 'Intelligent Voice Verification', description: 'HIPAA-compliant patient verification using secure DOB and phone matching.' },
      ],
      ctaText: 'Request a Demo',
    },
    {
      _id: 'solution-appointment-automation',
      _type: 'solution',
      title: 'Appointment Automation',
      slug: { _type: 'slug', current: 'appointment-automation' },
      badge: 'AI SCHEDULING SOFTWARE',
      heroHeadline: 'AI Appointment Scheduling Software for Healthcare Practices',
      heroSubheadline:
        'No more manual booking. No more no-shows. AI handles your scheduling, reminders, and cancellations so doctors focus on patient care.',
      metrics: [
        { _key: 'm1', value: '40%', label: 'Drop in Patient No-Shows' },
        { _key: 'm2', value: '2.5x', label: 'More Appointments Booked' },
      ],
      features: [
        { _key: 'f1', title: 'Automated SMS & Voice Reminders', description: 'Timely 2-way reminders allowing patients to confirm, reschedule, or cancel instantly.' },
        { _key: 'f2', title: 'Automated Waitlist Backfill', description: 'Instantly notify waiting patients when a cancellation opens up a slot.' },
      ],
      ctaText: 'Request a Demo',
    },
    {
      _id: 'solution-revenue-cycle-management',
      _type: 'solution',
      title: 'Revenue Cycle Management',
      slug: { _type: 'slug', current: 'revenue-cycle-management' },
      badge: 'AI RCM & BILLING AUTOMATION',
      heroHeadline: 'AI-Powered Revenue Cycle Management Software',
      heroSubheadline:
        'From scheduling to collections, streamline the entire claims lifecycle, accelerate reimbursements, and reduce denials without adding headcount.',
      metrics: [
        { _key: 'm1', value: '98%', label: 'Clean Claims Rate' },
        { _key: 'm2', value: '14 Days', label: 'Faster Collections' },
      ],
      features: [
        { _key: 'f1', title: 'Real-Time Prior Authorization', description: 'Automate insurance verification and eligibility checks before the patient arrives.' },
        { _key: 'f2', title: 'Automated Denial Appeals', description: 'Generate audit-ready appeal letters with supporting clinical documentation in seconds.' },
      ],
      ctaText: 'Request a Demo',
    },
    {
      _id: 'solution-value-based-care',
      _type: 'solution',
      title: 'Value-Based Care',
      slug: { _type: 'slug', current: 'value-based-care' },
      badge: 'VALUE-BASED CARE AUTOMATION',
      heroHeadline: 'AI-Powered Value-Based Care Software for Healthcare',
      heroSubheadline:
        'Empower your organization with Intelligent AI Agents that proactively close care gaps, optimize risk capture, and elevate quality scores across value-based contracts.',
      metrics: [
        { _key: 'm1', value: '92%', label: 'Care Gap Closure' },
        { _key: 'm2', value: '4.8★', label: 'Patient Satisfaction Score' },
      ],
      features: [
        { _key: 'f1', title: 'Proactive Chronic Care Outreach', description: 'Automated check-ins for diabetic, hypertensive, and post-discharge patients.' },
        { _key: 'f2', title: 'HEDIS & MIPS Quality Score Optimization', description: 'Ensure timely preventive screenings and compliance tracking.' },
      ],
      ctaText: 'Request a Demo',
    },
  ]

  for (const sol of solutions) {
    await client.createOrReplace(sol)
  }

  // 3. Categories
  console.log('Importing Categories...')
  const categories = [
    { _id: 'cat-voice-ai', _type: 'category', title: 'AI Receptionist & Voice AI', description: 'Conversational voice agents and patient engagement' },
    { _id: 'cat-clinical-ops', _type: 'category', title: 'Clinical Operations', description: 'Triage, scheduling, and practice workflows' },
    { _id: 'cat-rcm', _type: 'category', title: 'Revenue Cycle Management', description: 'Medical billing, insurance verification, and denials' },
    { _id: 'cat-vbc', _type: 'category', title: 'Value-Based Care', description: 'Care gaps, quality metrics, and chronic disease management' },
  ]
  for (const cat of categories) {
    await client.createOrReplace(cat)
  }

  // 4. Authors
  console.log('Importing Authors...')
  const authors = [
    {
      _id: 'author-dr-shweta-jain',
      _type: 'author',
      name: 'Dr. Shweta Jain',
      slug: { _type: 'slug', current: 'dr-shweta-jain' },
      bio: 'Physician and Clinical AI Advisor at MantraAssist, focusing on clinical protocol validation, medical accuracy, and patient safety in conversational healthcare systems.',
    },
    {
      _id: 'author-editorial-team',
      _type: 'author',
      name: 'MantraAssist Healthcare Research Team',
      slug: { _type: 'slug', current: 'mantra-research-team' },
      bio: 'Healthcare technology specialists, clinical workflow engineers, and AI researchers publishing insights on modern practice automation.',
    },
  ]
  for (const a of authors) {
    await client.createOrReplace(a)
  }

  // 5. Testimonials
  console.log('Importing Testimonials...')
  const testimonials = [
    {
      _id: 'test-1',
      _type: 'testimonial',
      authorName: 'Dr. Robert Chen, MD',
      roleOrPractice: 'Managing Partner, Bayview Dermatology Group',
      quote:
        'Before MantraAssist, our front desk was drowning in 300+ phone calls every morning. With MantraAssist AI Receptionist, hold times dropped to zero, patient no-shows decreased by 38%, and our staff finally has time to focus on patients in the clinic.',
      rating: 5,
    },
    {
      _id: 'test-2',
      _type: 'testimonial',
      authorName: 'Elena Rostova',
      roleOrPractice: 'Practice Administrator, Metro Orthopedic Specialists',
      quote:
        'The EHR integration with our AthenaHealth calendar was seamless. The AI books directly into open provider slots, verifies insurance eligibility, and sends 2-way SMS confirmations. It paid for itself in the first month.',
      rating: 5,
    },
    {
      _id: 'test-3',
      _type: 'testimonial',
      authorName: 'Dr. Marcus Vance, DO',
      roleOrPractice: 'Medical Director, Summit Family Health Center',
      quote:
        'Our after-hours patient triage used to cost thousands per month with third-party answering services that often made errors. MantraAssist answers 24/7 with perfect medical accuracy and escalates genuine emergencies instantly.',
      rating: 5,
    },
  ]
  for (const t of testimonials) {
    await client.createOrReplace(t)
  }

  // 6. FAQs
  console.log('Importing FAQs...')
  const faqs = [
    {
      _id: 'faq-1',
      _type: 'faq',
      question: 'How does MantraAssist AI integrate with our existing EHR / EMR?',
      answer:
        'MantraAssist integrates bi-directionally with over 50+ leading healthcare systems including Epic, Cerner, AthenaHealth, NextGen, eClinicalWorks, and AdvancedMD via secure FHIR APIs and certified HL7 connections. Appointments and patient notes sync in real-time.',
      category: 'EHR Integration',
    },
    {
      _id: 'faq-2',
      _type: 'faq',
      question: 'Is MantraAssist fully HIPAA compliant and secure?',
      answer:
        'Yes. MantraAssist is 100% HIPAA compliant, SOC 2 Type II certified, and signs Business Associate Agreements (BAAs) with all healthcare organizations. All voice recordings and patient health information (PHI) are encrypted both in transit (TLS 1.3) and at rest (AES-256).',
      category: 'Security & Compliance',
    },
    {
      _id: 'faq-3',
      _type: 'faq',
      question: 'Can the AI voice sound natural and handle complex medical accents?',
      answer:
        'Yes. MantraAssist uses specialized clinical acoustic models trained on medical terminology, prescription names, and conversational healthcare nuances across 40+ languages and accents, ensuring natural and empathetic interaction.',
    },
    {
      _id: 'faq-4',
      _type: 'faq',
      question: 'What happens when a patient has a medical emergency on the call?',
      answer:
        'Our Clinical Triage AI continuously monitors conversation context. If emergency symptoms (chest pain, acute shortness of breath, stroke indicators) are detected, the system immediately advises calling 911 and live-transfers the call to on-call clinical staff.',
      category: 'Clinical Safety',
    },
    {
      _id: 'faq-5',
      _type: 'faq',
      question: 'How quickly can our clinic go live with MantraAssist?',
      answer:
        'Most practices go live within 5 to 7 business days. Our clinical integration team configures your practice workflows, call routing schedules, and provider templates with zero downtime.',
      category: 'Onboarding & Pricing',
    },
  ]
  for (const f of faqs) {
    await client.createOrReplace(f)
  }

  // 7. Careers
  console.log('Importing Careers...')
  const careers = [
    {
      _id: 'career-senior-voice-engineer',
      _type: 'career',
      title: 'Senior Healthcare AI Voice Engineer',
      department: 'AI Research & Engineering',
      location: 'Remote (US / Global)',
      employmentType: 'full-time',
      description:
        'Join our core AI team to architect ultra-low-latency conversational speech pipelines, real-time speech-to-speech models, and clinical dialogue systems for healthcare providers.',
      requirements: [
        '5+ years building production Python / WebRTC / audio streaming systems',
        'Experience with Whisper, FastSpeech, or modern LLM speech orchestration',
        'Deep understanding of HIPAA data protection and distributed systems',
      ],
      isActive: true,
      applyUrl: 'https://mantraassist.com/apply-now',
    },
    {
      _id: 'career-clinical-operations-manager',
      _type: 'career',
      title: 'Clinical Operations & Workflow Specialist',
      department: 'Clinical Operations',
      location: 'Remote (US)',
      employmentType: 'full-time',
      description:
        'Bridge the gap between medical practices and our AI platform. You will design clinical triage decision trees, validate specialty workflows, and ensure physician satisfaction.',
      requirements: [
        'Clinical background (RN, BSN, Practice Manager, or MHA preferred)',
        '3+ years experience with medical practice management & EHR systems',
        'Passion for leveraging technology to eliminate healthcare administrative burden',
      ],
      isActive: true,
      applyUrl: 'https://mantraassist.com/apply-now',
    },
  ]
  for (const c of careers) {
    await client.createOrReplace(c)
  }

  // 8. Sample Featured Article
  console.log('Importing Featured Articles...')
  await client.createOrReplace({
    _id: 'post-ai-receptionist-guide',
    _type: 'post',
    title: 'The Complete 2026 Guide to AI Medical Receptionists for Healthcare Practices',
    slug: { _type: 'slug', current: 'ai-medical-receptionist-complete-guide' },
    author: { _type: 'reference', _ref: 'author-dr-shweta-jain' },
    categories: [{ _type: 'reference', _ref: 'cat-voice-ai', _key: 'c1' }],
    publishedAt: new Date().toISOString(),
    excerpt:
      'Learn how modern medical clinics are using AI voice receptionists to eliminate hold times, automate scheduling, and recover thousands in lost clinic revenue.',
    body: [
      {
        _key: 'b1',
        _type: 'block',
        style: 'normal',
        children: [
          {
            _key: 't1',
            _type: 'span',
            text: 'Across healthcare practices nationwide, front desk staff are experiencing historic levels of burnout. Studies show that between 20% and 35% of inbound patient phone calls go unanswered during peak hours—representing not only lost revenue, but delayed patient care.',
          },
        ],
      },
      {
        _key: 'b2',
        _type: 'block',
        style: 'h2',
        children: [
          {
            _key: 't2',
            _type: 'span',
            text: 'What Is an AI Medical Receptionist?',
          },
        ],
      },
      {
        _key: 'b3',
        _type: 'block',
        style: 'normal',
        children: [
          {
            _key: 't3',
            _type: 'span',
            text: 'Unlike rigid interactive voice response (IVR) phone trees with frustrating keypad prompts, modern AI receptionists like MantraAssist utilize natural speech-to-speech intelligence. Patients converse naturally as they would with a human receptionist, while the AI securely verifies identity, checks schedule availability, and writes appointments directly into the EHR.',
          },
        ],
      },
    ],
  })

  console.log('✅ Successfully imported all content into Sanity dataset: production!')
}

run().catch((err) => {
  console.error('Import failed:', err)
  process.exit(1)
})
