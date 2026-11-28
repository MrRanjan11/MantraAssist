import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@sanity/client'

const configPath = 'C:/Users/Mantra/.config/sanity/config.json'
if (!fs.existsSync(configPath)) {
  console.error('No Sanity CLI config found at', configPath)
  process.exit(1)
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'))
const token = config.authToken

const client = createClient({
  projectId: 'eu4lo2e5',
  dataset: 'production',
  token: token,
  apiVersion: '2026-02-01',
  useCdn: false,
})

async function run() {
  console.log('🚀 Starting Comprehensive Sanity Import for MantraAssist...')

  // 1. Medical Specialties
  console.log('Importing Specialties...')
  const specialties = [
    {
      _id: 'specialty-dermatology',
      _type: 'specialty',
      title: 'Dermatology & Skin Clinics',
      slug: { _type: 'slug', current: 'dermatology' },
      badge: 'SKIN & COSMETIC CLINIC AUTOMATION',
      headline: 'AI Receptionist & Patient Triage for Dermatology Clinics',
      subheadline:
        'Handle high-volume cosmetic and medical inquiries, photo pre-consultation triage, and automated follow-ups for dermatology practices.',
      keyBenefits: [
        { _key: 'b1', title: 'Cosmetic vs. Medical Triage', description: 'Accurately distinguish between urgent rashes/lesions and cosmetic procedure inquiries.' },
        { _key: 'b2', title: 'Procedure Deposit Collection', description: 'Automate confirmation reminders and intake deposits to cut no-show rates to under 3%.' },
      ],
      commonProcedures: ['Acne Consultation', 'Skin Cancer Screening', 'Botox & Fillers', 'Laser Therapy', 'Biopsy Follow-Up'],
      ctaText: 'Explore Dermatology AI',
    },
    {
      _id: 'specialty-orthopedics',
      _type: 'specialty',
      title: 'Orthopedic Clinics',
      slug: { _type: 'slug', current: 'orthopedic' },
      badge: 'SURGICAL & MUSCULOSKELETAL AUTOMATION',
      headline: 'Smart Scheduling & Surgery Coordination for Orthopedic Practices',
      subheadline:
        'Coordinate imaging referrals, physical therapy bookings, and post-operative pain-management check-ins automatically.',
      keyBenefits: [
        { _key: 'b1', title: 'Post-Op Outreach Calls', description: 'Automated Day 1, Day 3, and Week 2 recovery monitoring calls connecting to nurse triage if pain spikes.' },
        { _key: 'b2', title: 'MRI & X-Ray Pre-Authorization', description: 'Streamline imaging booking workflows alongside provider consults.' },
      ],
      commonProcedures: ['Joint Replacement Consultation', 'Sports Injury Assessment', 'Fracture Care', 'Physical Therapy Booking'],
      ctaText: 'Explore Orthopedic AI',
    },
    {
      _id: 'specialty-ophthalmology',
      _type: 'specialty',
      title: 'Eye Clinics & Ophthalmology',
      slug: { _type: 'slug', current: 'eye-clinic' },
      badge: 'VISION & EYE SURGERY CLINICS',
      headline: 'Patient Call Automation for Eye Clinics & Laser Centers',
      subheadline:
        'Deliver prompt vision-loss emergency triage, routine eye exam scheduling, and cataract surgery intake.',
      keyBenefits: [
        { _key: 'b1', title: 'Red-Eye / Sudden Vision Triage', description: 'Immediate protocol routing for retinal detachment or eye trauma symptoms.' },
        { _key: 'b2', title: 'LASIK & Cataract Lead Capture', description: 'Instant 24/7 answers to pricing, eligibility, and consultation scheduling.' },
      ],
      commonProcedures: ['Comprehensive Eye Exam', 'Cataract Surgery Evaluation', 'LASIK Consultation', 'Glaucoma Monitoring'],
      ctaText: 'Explore Eye Clinic AI',
    },
    {
      _id: 'specialty-obgyn',
      _type: 'specialty',
      title: "Women's Wellness & OB/GYN",
      slug: { _type: 'slug', current: 'women-wellness' },
      badge: "OB/GYN & WOMEN'S HEALTH",
      headline: 'Empathetic, Continuous AI Care Coordination for Women’s Health',
      subheadline:
        'Support prenatal milestones, annual wellness appointments, and confidential reproductive health inquiries around the clock.',
      keyBenefits: [
        { _key: 'b1', title: 'Trimester Milestone Check-ins', description: 'Scheduled friendly voice check-ins guiding expecting mothers through lab timings.' },
        { _key: 'b2', title: 'Confidential Patient Inquiries', description: 'HIPAA-compliant, private handling of sensitive health questions with instant escalation.' },
      ],
      commonProcedures: ['Annual Well-Woman Exam', 'Prenatal Ultrasound', 'Postpartum Follow-up', 'Contraceptive Consultation'],
      ctaText: "Explore Women's Health AI",
    },
    {
      _id: 'specialty-dental',
      _type: 'specialty',
      title: 'Dental & Oral Surgery',
      slug: { _type: 'slug', current: 'dental' },
      badge: 'DENTAL PRACTICES',
      headline: 'Zero Missed Patient Calls for Dental & Orthodontic Offices',
      subheadline:
        'Fill your dental hygiene chairs, handle toothache emergencies on weekends, and confirm recall cleanings effortlessly.',
      keyBenefits: [
        { _key: 'b1', title: 'Weekend Toothache Handling', description: 'Route genuine dental emergencies to on-call dentists while booking non-urgent cases.' },
        { _key: 'b2', title: 'Recall Reactivation', description: 'AI voice reminders that reactivate dormant patients overdue for 6-month cleanings.' },
      ],
      commonProcedures: ['Routine Dental Cleaning', 'Crown & Bridge', 'Emergency Toothache', 'Orthodontic Consultation', 'Teeth Whitening'],
      ctaText: 'Explore Dental AI',
    },
  ]

  for (const s of specialties) {
    await client.createOrReplace(s)
  }

  // 2. EHR & System Integrations
  console.log('Importing EHR Integrations...')
  const integrations = [
    {
      _id: 'integration-epic',
      _type: 'integration',
      name: 'Epic Systems',
      slug: { _type: 'slug', current: 'epic' },
      category: 'ehr',
      summary: 'Deep bi-directional integration with Epic MyChart and Cadence scheduling engines.',
      syncCapabilities: ['Real-time appointment slots', 'Patient demographic matching', 'Provider schedule overrides', 'Clinical note dispatch'],
      status: 'live',
    },
    {
      _id: 'integration-cerner',
      _type: 'integration',
      name: 'Oracle Health (Cerner)',
      slug: { _type: 'slug', current: 'cerner' },
      category: 'ehr',
      summary: 'Seamless interoperability with Cerner Millennium and ambulatory scheduling tools.',
      syncCapabilities: ['Patient search & verification', 'Bi-directional slot booking', 'Order & referral check'],
      status: 'live',
    },
    {
      _id: 'integration-athenahealth',
      _type: 'integration',
      name: 'AthenaHealth',
      slug: { _type: 'slug', current: 'athenahealth' },
      category: 'ehr',
      summary: 'Native API connectivity with AthenaOne calendar, billing, and patient records.',
      syncCapabilities: ['Instant slot availability check', 'Patient intake synchronization', 'Insurance eligibility verification'],
      status: 'live',
    },
    {
      _id: 'integration-nextgen',
      _type: 'integration',
      name: 'NextGen Healthcare',
      slug: { _type: 'slug', current: 'nextgen' },
      category: 'ehr',
      summary: 'Direct scheduling and messaging integration tailored for multi-specialty clinics.',
      syncCapabilities: ['Enterprise calendar sync', 'HIPAA message logging', 'Telehealth visit tagging'],
      status: 'live',
    },
    {
      _id: 'integration-abdm',
      _type: 'integration',
      name: 'ABDM Compliant Software',
      slug: { _type: 'slug', current: 'abdm-compliant' },
      category: 'ehr',
      summary: 'Full compliance with Ayushman Bharat Digital Mission (ABDM) standards for Indian healthcare networks.',
      syncCapabilities: ['ABHA ID creation & validation', 'M1, M2, and M3 milestone certified', 'Electronic health records linkage'],
      status: 'live',
    },
  ]

  for (const item of integrations) {
    await client.createOrReplace(item)
  }

  // 3. Competitor Comparisons
  console.log('Importing Competitor & Alternative Comparisons...')
  const comparisons = [
    {
      _id: 'comparison-vs-lyngo',
      _type: 'comparison',
      title: 'MantraAssist vs. Lyngo: Healthcare AI Receptionist Comparison',
      slug: { _type: 'slug', current: 'mantraassist-vs-lyngo' },
      targetEntity: 'Lyngo AI',
      summary: 'Compare clinical depth, EHR integration versatility, multi-lingual support, and RCM capabilities between MantraAssist and Lyngo.',
      keyAdvantages: [
        'Dedicated clinical triage workflows with nurse routing protocols',
        'Direct bi-directional EHR integration (Epic, Cerner, AthenaHealth, NextGen)',
        'Full RCM and claims verification integration in one platform',
        'Human-in-the-loop escalation with zero call drops',
      ],
      featureMatrix: [
        { _key: 'f1', feature: 'Medical Terminology Accuracy', mantraAssist: '99.2% (Medical-Grade LLM)', alternative: 'General purpose voice AI' },
        { _key: 'f2', feature: 'Bi-Directional EHR Booking', mantraAssist: 'Real-time via native FHIR/API', alternative: 'Third-party calendar overlays' },
        { _key: 'f3', feature: 'Inbound + Outbound Care Calls', mantraAssist: 'Included (Post-op, recalls, reminders)', alternative: 'Inbound only' },
        { _key: 'f4', feature: 'Billing & Claims Triage', mantraAssist: 'Built-in RCM assistant', alternative: 'Not available' },
      ],
    },
    {
      _id: 'comparison-vs-traditional-answering',
      _type: 'comparison',
      title: 'MantraAssist vs. Traditional Medical Answering Services',
      slug: { _type: 'slug', current: 'ai-vs-traditional-answering-service' },
      targetEntity: 'Traditional Call Center',
      summary: 'Why modern clinics are upgrading from third-party human call centers to 24/7 clinical AI voice receptionists.',
      keyAdvantages: [
        'Zero patient hold times (answers on ring 1 every time)',
        'Up to 75% operational cost reduction',
        'Direct scheduling without passing paper notes or callbacks',
        '100% consistent HIPAA compliance with automated audit logs',
      ],
      featureMatrix: [
        { _key: 'f1', feature: 'Answer Speed', mantraAssist: '< 2 seconds (Instant)', alternative: '2 to 15 minute hold times' },
        { _key: 'f2', feature: 'Direct Booking in EHR', mantraAssist: 'Yes, instant live booking', alternative: 'No, takes a message for staff' },
        { _key: 'f3', feature: 'Concurrent Calls Handled', mantraAssist: 'Unlimited simultaneous calls', alternative: 'Constrained by staff count' },
        { _key: 'f4', feature: 'Monthly Cost', mantraAssist: 'Predictable flat software fee', alternative: 'Per-minute billing with surge rates' },
      ],
    },
    {
      _id: 'comparison-vs-hippocratic',
      _type: 'comparison',
      title: 'MantraAssist vs. Hippocratic AI & Notable Health',
      slug: { _type: 'slug', current: 'hippocratic-ai-alternatives' },
      targetEntity: 'Enterprise AI Vendors',
      summary: 'How MantraAssist provides faster deployment, lower barrier to entry, and bespoke clinical workflows for independent practices and mid-market networks.',
      keyAdvantages: [
        'Live in under 48 hours without months of consulting setup',
        'Transparent pricing tailored for practices of 1 to 50+ providers',
        'Custom voice cloning and brand persona matching',
      ],
      featureMatrix: [
        { _key: 'f1', feature: 'Deployment Time', mantraAssist: '24 - 48 Hours', alternative: '3 to 6 months' },
        { _key: 'f2', feature: 'Practice Size Focus', mantraAssist: 'Independent Clinics & Mid-Market Health Systems', alternative: 'Large Hospital Enterprises Only' },
      ],
    },
  ]

  for (const comp of comparisons) {
    await client.createOrReplace(comp)
  }

  // 4. Careers
  console.log('Importing Career Openings across Global Locations...')
  const careers = [
    {
      _id: 'career-bdm-usa',
      _type: 'career',
      title: 'Business Development Manager - AI Solutions (USA)',
      slug: { _type: 'slug', current: 'business-development-manager-ai-solutions-usa' },
      department: 'Sales & Growth',
      location: 'Remote (United States)',
      type: 'Full-time',
      experienceLevel: 'Mid to Senior Level (3-5+ years in Healthcare SaaS)',
      salary: '$90,000 - $140,000 base + uncapped commission',
      description: 'Lead enterprise partnerships with US ambulatory surgical centers, specialty clinics, and medical groups adopting MantraAssist Voice AI.',
      requirements: ['Proven B2B healthcare SaaS sales record', 'Understanding of EHR workflows and clinic operations', 'Exceptional consultative communication'],
      responsibilities: ['Prospect and close healthcare group accounts', 'Conduct discovery calls and platform demonstrations', 'Collaborate with clinical implementation teams'],
      isActive: true,
    },
    {
      _id: 'career-bdm-uk',
      _type: 'career',
      title: 'Business Development Manager - AI Solutions (UK & Europe)',
      slug: { _type: 'slug', current: 'business-development-manager-ai-solutions-uk' },
      department: 'Sales & Growth',
      location: 'London, UK / Remote',
      type: 'Full-time',
      experienceLevel: 'Mid-Level (3+ years)',
      salary: '£60,000 - £90,000 OTE',
      description: 'Expand MantraAssist into private clinic networks and NHS digital innovation partners across the UK and Europe.',
      requirements: ['Experience selling to UK private clinics and healthcare trusts', 'Knowledge of GDPR/NHS information governance'],
      responsibilities: ['Build enterprise pipeline', 'Represent MantraAssist at health tech conferences'],
      isActive: true,
    },
    {
      _id: 'career-bdm-canada',
      _type: 'career',
      title: 'Business Development Manager - AI Solutions (Canada)',
      slug: { _type: 'slug', current: 'business-development-manager-ai-solutions-canada' },
      department: 'Sales & Growth',
      location: 'Toronto / Remote',
      type: 'Full-time',
      experienceLevel: '3+ years',
      salary: 'Competitive Base + Commission',
      description: 'Drive clinic adoption of MantraAssist across Canadian dental, dermatology, and general practice clinics.',
      requirements: ['Canadian healthcare ecosystem knowledge', 'SaaS sales experience'],
      responsibilities: ['Lead generation, demos, and closing agreements'],
      isActive: true,
    },
    {
      _id: 'career-founder-office-delhi',
      _type: 'career',
      title: "Founder's Office - Strategy & Operations",
      slug: { _type: 'slug', current: 'founder-office-job-in-delhi' },
      department: 'Executive / Operations',
      location: 'Delhi NCR, India (Hybrid)',
      type: 'Full-time',
      experienceLevel: '1-3 years / High-agency generalist',
      salary: 'Industry Competitive + Equity',
      description: 'Work directly alongside the founders to orchestrate product rollout, international expansion, and strategic partnerships.',
      requirements: ['First-principles thinker with outstanding execution speed', 'Data-driven problem solver', 'Top-tier academic or startup background'],
      responsibilities: ['Execute zero-to-one strategic initiatives', 'Coordinate cross-functional engineering and sales projects'],
      isActive: true,
    },
    {
      _id: 'career-founder-office-intern',
      _type: 'career',
      title: "Founder's Office Intern",
      slug: { _type: 'slug', current: 'founder-office-intern-job-in-delhi' },
      department: 'Executive / Operations',
      location: 'Delhi NCR / Remote',
      type: 'Internship (Fast-track to full time)',
      experienceLevel: 'Students / Recent Graduates',
      salary: 'Stipend + Pre-Placement Offer (PPO)',
      description: 'Fast-paced operational role learning directly from founders how to scale an AI healthtech company globally.',
      requirements: ['High curiosity', 'Great analytical and communication skills'],
      responsibilities: ['Market research, competitor benchmarking, customer success operations'],
      isActive: true,
    },
  ]

  for (const c of careers) {
    await client.createOrReplace(c)
  }

  // 5. Legal & Compliance Policies
  console.log('Importing Legal & Compliance Policies...')
  const legalPages = [
    {
      _id: 'legal-privacy-policy',
      _type: 'legalPage',
      title: 'Privacy Policy',
      slug: { _type: 'slug', current: 'privacy-policy' },
      lastUpdated: '2026-01-15',
      summary: 'Details how MantraAssist collects, safeguards, and processes patient and healthcare provider data.',
      content: [
        {
          _key: 'p1',
          _type: 'block',
          children: [
            {
              _key: 'c1',
              _type: 'span',
              text: 'At MantraAssist, protecting patient privacy and safeguarding sensitive health data is our highest imperative. This Privacy Policy outlines our strict adherence to HIPAA, GDPR, and data protection standards governing the use of our healthcare conversational AI platform.',
            },
          ],
        },
      ],
    },
    {
      _id: 'legal-terms-of-service',
      _type: 'legalPage',
      title: 'Terms of Service',
      slug: { _type: 'slug', current: 'terms' },
      lastUpdated: '2026-01-15',
      summary: 'Governing agreement for healthcare practices and partners utilizing MantraAssist services and software.',
      content: [
        {
          _key: 'p1',
          _type: 'block',
          children: [
            {
              _key: 'c1',
              _type: 'span',
              text: 'These Terms of Service govern the access and use of MantraAssist AI reception, call center automation, and patient engagement services by licensed clinics, health systems, and healthcare providers.',
            },
          ],
        },
      ],
    },
    {
      _id: 'legal-hipaa-compliance',
      _type: 'legalPage',
      title: 'HIPAA & ABDM Compliance Statement',
      slug: { _type: 'slug', current: 'compliance' },
      lastUpdated: '2026-02-01',
      summary: 'Comprehensive overview of MantraAssist end-to-end encryption, BAA agreements, and security architecture.',
      content: [
        {
          _key: 'p1',
          _type: 'block',
          children: [
            {
              _key: 'c1',
              _type: 'span',
              text: 'MantraAssist is engineered from the ground up to comply with the Health Insurance Portability and Accountability Act (HIPAA) of 1996. We execute Business Associate Agreements (BAAs) with every covered entity and employ AES-256 encryption at rest and TLS 1.3 in transit.',
            },
          ],
        },
      ],
    },
  ]

  for (const lp of legalPages) {
    await client.createOrReplace(lp)
  }

  // 6. Authors
  console.log('Importing Authors...')
  const authors = [
    {
      _id: 'author-falak',
      _type: 'author',
      name: 'Falak',
      slug: { _type: 'slug', current: 'falak' },
      role: 'Healthcare Technology Writer & Researcher',
      bio: 'Specializing in conversational AI, patient communication trends, and clinic workflow automation at MantraAssist.',
    },
    {
      _id: 'author-mantraassist',
      _type: 'author',
      name: 'MantraAssist Clinical Team',
      slug: { _type: 'slug', current: 'mantraassist' },
      role: 'Clinical Operations & Product Advisory',
      bio: 'A multidisciplinary team of doctors, practice managers, and AI engineers committed to elevating healthcare access.',
    },
    {
      _id: 'author-veni',
      _type: 'author',
      name: 'Veni',
      slug: { _type: 'slug', current: 'veni' },
      role: 'Healthcare Practice Solutions Architect',
      bio: 'Leading clinic automation implementations, EHR integrations, and patient experience optimization across global practices.',
    },
    {
      _id: 'author-dr-shweta-jain',
      _type: 'author',
      name: 'Dr. Shweta Jain',
      slug: { _type: 'slug', current: 'dr-shweta-jain' },
      role: 'Chief Medical Advisor',
      bio: 'Guiding clinical triage safety protocols, medical terminology verification, and empathetic patient engagement standards.',
    },
  ]

  for (const a of authors) {
    await client.createOrReplace(a)
  }

  // 7. Full Blog Posts
  console.log('Importing Blog Articles...')
  const blogPosts = [
    {
      _id: 'post-ai-voice-receptionist-guide',
      _type: 'post',
      title: 'How AI Voice Agents Are Solving the Healthcare Staffing Shortage in 2026',
      slug: { _type: 'slug', current: 'how-ai-voice-agents-solve-healthcare-staffing-shortage' },
      publishedAt: '2026-02-15T09:00:00Z',
      excerpt: 'Healthcare staffing shortages and high front-desk turnover are pushing clinic operational costs to historic highs. Discover how AI voice receptionists handle 70%+ of routine calls with empathy and speed.',
      author: { _type: 'reference', _ref: 'author-falak' },
    },
    {
      _id: 'post-stop-patient-no-shows',
      _type: 'post',
      title: 'The Blueprint to Reducing Patient No-Shows by 40% with Intelligent Automated Reminders',
      slug: { _type: 'slug', current: 'reduce-patient-no-shows-with-ai' },
      publishedAt: '2026-02-18T10:30:00Z',
      excerpt: 'Missed appointments cost US clinics over $150 billion annually. Learn why two-way conversational voice confirmations outperform generic SMS blasts.',
      author: { _type: 'reference', _ref: 'author-veni' },
    },
    {
      _id: 'post-ehr-scheduling-integration',
      _type: 'post',
      title: 'Integrating AI Voice Scheduling with Epic, Cerner, and AthenaHealth: Best Practices',
      slug: { _type: 'slug', current: 'ehr-voice-scheduling-integration-guide' },
      publishedAt: '2026-02-22T14:00:00Z',
      excerpt: 'A technical deep-dive into bi-directional FHIR APIs, scheduling provider buffers, and preventing double-bookings with automated conversational agents.',
      author: { _type: 'reference', _ref: 'author-mantraassist' },
    },
    {
      _id: 'post-rcm-first-pass-claims',
      _type: 'post',
      title: 'Achieving a 98% First-Pass Clean Claim Rate with AI Billing Triage',
      slug: { _type: 'slug', current: 'achieve-98-clean-claim-rate-rcm-ai' },
      publishedAt: '2026-02-25T11:00:00Z',
      excerpt: 'How automated insurance verification and front-desk demographic scrubbing eliminate eligibility denials before claims are submitted.',
      author: { _type: 'reference', _ref: 'author-dr-shweta-jain' },
    },
  ]

  for (const post of blogPosts) {
    await client.createOrReplace(post)
  }

  console.log('🎉 Comprehensive Sanity Import Complete! All collections are loaded.')
}

run().catch((err) => {
  console.error('Import failed:', err)
  process.exit(1)
})
