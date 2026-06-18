import {
  Heart,
  Shield,
  Home,
  Activity,
  Brain,
  Users,
  Lock,
  Plus,
  Handshake,
  MessageCircle,
  Target,
} from 'lucide-react'

/**
 * The 8 specialist service areas. The reusable ServicePage component renders
 * a detail page for each entry from this data.
 *
 * slug       -> route: /<slug>
 * icon       -> Lucide component
 * tagline    -> one-line card description (home + services grid)
 * subtitle   -> hero subtitle on the detail page
 * image      -> hero/grid background photo (lazy loaded)
 */
export const services = [
  {
    slug: 'health-social-care',
    name: 'Health & Social Care',
    shortName: 'Health & Social Care',
    icon: Heart,
    tagline: 'Navigating care systems and local advocacy',
    subtitle:
      'Practical help to understand, access, and navigate health and social care — without the confusion.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format',
    whatWeOffer: [
      'Guidance through NHS and local authority social care systems',
      'Support at appointments, assessments, and reviews',
      'Help understanding care plans, options, and entitlements',
      'Local advocacy so your voice is properly heard',
      'Coordination between services and professionals',
    ],
    whoFor: [
      'People unsure where to turn for care',
      'Those facing language or system barriers',
      'Carers supporting a loved one',
      'Anyone navigating a new diagnosis or care need',
    ],
    quote:
      'No one should face a maze of care systems alone. We walk every step of the way with you.',
    faqs: [
      {
        q: 'Do you replace my GP or social worker?',
        a: 'No — we complement formal services. We help you understand and navigate them, and advocate alongside you so you get the care you are entitled to.',
      },
      {
        q: 'Can you come to appointments with me?',
        a: 'Where possible, yes. We can offer support at assessments and key appointments. Just tell us what you need and we will do our best to be there.',
      },
      {
        q: 'Is there a cost for this support?',
        a: 'No. As a Community Interest Company, all of our services are completely free. We are funded by the community, for the community.',
      },
    ],
  },
  {
    slug: 'welfare-support',
    name: 'Welfare Support',
    shortName: 'Welfare Support',
    icon: Shield,
    tagline: 'Guidance on benefits, hardship, and emergency support',
    subtitle:
      'Clear, honest support with benefits, debt, and emergency hardship — no jargon, no judgement.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format',
    whatWeOffer: [
      'Benefits checks and claims support',
      'Help with applications, mandatory reconsiderations, and appeals',
      'Emergency hardship guidance and signposting',
      'Budgeting advice and debt signposting',
      'Help accessing local hardship funds and grants',
    ],
    whoFor: [
      'People struggling with the rising cost of living',
      'Anyone unsure what support they are entitled to',
      'Those facing sudden financial hardship',
      'People navigating the benefits system for the first time',
    ],
    quote: 'You may be entitled to more than you think. We help you find it.',
    faqs: [
      {
        q: 'Can you help me claim benefits I am missing out on?',
        a: 'Yes. We run benefits checks to identify what you may be entitled to, and support you through the application process step by step.',
      },
      {
        q: 'I have been refused benefits — can you help me appeal?',
        a: 'We can help you understand the decision and guide you through mandatory reconsiderations and appeals, including helping you gather evidence.',
      },
      {
        q: 'Do you give out money directly?',
        a: 'We are not a grant-giving body, but we can signpost you to local hardship funds, food support, and emergency help you may be eligible for.',
      },
    ],
  },
  {
    slug: 'housing-support',
    name: 'Housing Support',
    shortName: 'Housing Support',
    icon: Home,
    tagline: 'Tenancy aid and eviction prevention',
    subtitle:
      'Stable housing is the foundation of everything else. We help you understand your rights and keep your home.',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&auto=format',
    whatWeOffer: [
      'Tenancy support and practical advice',
      'Help understanding your rights as a tenant',
      'Eviction prevention and arrears guidance',
      'Liaison with landlords, housing officers, and the council',
      'Support with housing applications and forms',
    ],
    whoFor: [
      'Tenants facing eviction or rent arrears',
      'People living in unsuitable or unsafe housing',
      'Those at immediate risk of homelessness',
      'Anyone struggling to resolve a housing issue',
    ],
    quote: 'A safe home should never be out of reach. We help you hold on to it.',
    faqs: [
      {
        q: 'Can you stop my eviction?',
        a: 'We cannot give formal legal representation, but we can help you understand your rights, liaise with your landlord or the council, and connect you with specialist housing legal advice early — which often prevents eviction.',
      },
      {
        q: 'I am homeless now — what can I do?',
        a: 'Contact us straight away. We will help you understand your options, support you to approach the council housing team, and connect you with emergency services.',
      },
      {
        q: 'Do you help private renters too?',
        a: 'Yes. We support private renters, social housing tenants, and homeowners facing housing-related difficulties.',
      },
    ],
  },
  {
    slug: 'general-health',
    name: 'General Health',
    shortName: 'General Health',
    icon: Activity,
    tagline: 'Practical advice for everyday wellness',
    subtitle:
      'Trusted, down-to-earth guidance to look after your everyday health and wellbeing.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&auto=format',
    whatWeOffer: [
      'Everyday wellness guidance you can trust',
      'Help building healthier, sustainable routines',
      'Signposting to trusted local health services',
      'Support managing long-term conditions',
      'Preventative health information and checks',
    ],
    whoFor: [
      'Anyone wanting to feel healthier day to day',
      'People managing a long-term health condition',
      'Those who feel lost in confusing health information',
      'Carers and families looking for trusted guidance',
    ],
    quote: 'Small changes, steady support, and lasting wellbeing.',
    faqs: [
      {
        q: 'Are you a medical service?',
        a: 'No. We are not a clinical service and we do not replace your GP. We offer trusted guidance, help you access the right services, and support you in making healthy choices.',
      },
      {
        q: 'Can you help me register with a GP or dentist?',
        a: 'Yes. We can guide you through registering with local services and help you overcome any barriers, such as language or paperwork.',
      },
      {
        q: 'I have a long-term condition — how can you help?',
        a: 'We offer practical, emotional, and navigational support to help you manage your condition day to day and feel less alone in it.',
      },
    ],
  },
  {
    slug: 'mental-health',
    name: 'Mental & Psychological Support',
    shortName: 'Mental Health',
    icon: Brain,
    tagline: 'Counselling and emotional wellbeing support',
    subtitle:
      'A confidential, judgement-free space to talk, heal, and build emotional resilience.',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&auto=format',
    whatWeOffer: [
      'One-to-one confidential counselling',
      'Emotional wellbeing support',
      'Practical coping strategies and tools',
      'Psychology referrals and signposting',
      'Regular check-ins so you are never alone',
    ],
    whoFor: [
      'People feeling overwhelmed, low, or anxious',
      'Anyone experiencing stress or burnout',
      'Those who have never spoken to anyone before',
      'People waiting for formal mental health services',
    ],
    quote: 'Speaking up is the bravest first step. We are here to listen.',
    faqs: [
      {
        q: 'Is counselling really confidential?',
        a: 'Yes. What you share stays between us, with the only exceptions being where there is a serious risk to your safety or someone else’s — and we would always talk to you first.',
      },
      {
        q: 'How long is the wait?',
        a: 'We aim to respond quickly. Because we do not require a referral, you can often begin talking to someone far sooner than through formal routes.',
      },
      {
        q: 'I am in crisis right now — what should I do?',
        a: 'If you are in immediate danger, call 999. If you need urgent mental health support, call NHS 111 or the Samaritans on 116 123 (free, 24/7). We can support you alongside these services.',
      },
    ],
  },
  {
    slug: 'family-support',
    name: 'Family Support',
    shortName: 'Family Support',
    icon: Users,
    tagline: 'Parenting guidance and household resilience',
    subtitle:
      'Support that strengthens families, eases pressure, and helps households thrive together.',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format',
    whatWeOffer: [
      'Parenting guidance and practical strategies',
      'Support through family conflict and change',
      'Help with routines, boundaries, and communication',
      'Signposting to specialist family services',
      'Household budgeting and planning support',
    ],
    whoFor: [
      'Parents and carers under pressure',
      'Families facing change, separation, or conflict',
      'Households under financial strain',
      'Anyone raising children who needs a helping hand',
    ],
    quote: 'Strong families build strong communities. We support both.',
    faqs: [
      {
        q: 'Do you support the whole family or just one person?',
        a: 'Both. We can work with you individually or with your family together, depending on what is most helpful for your situation.',
      },
      {
        q: 'Will involving you get my children "referred" anywhere?',
        a: 'No. We are an independent community service. We are here to support your family, not to assess or judge you.',
      },
      {
        q: 'My teenager and I are constantly arguing — can you help?',
        a: 'Yes. We can help with communication, boundaries, and rebuilding trust within your household in a way that works for your family.',
      },
    ],
  },
  {
    slug: 'sexual-health',
    name: 'Sexual Health',
    shortName: 'Sexual Health',
    icon: Lock,
    tagline: 'Confidential, judgement-free guidance',
    subtitle:
      'Completely confidential information and signposting for sexual health — always without judgement.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format',
    whatWeOffer: [
      'Confidential information and guidance',
      'Signposting to trusted clinics and testing',
      'Completely non-judgemental support',
      'Relationship, consent, and safety guidance',
      'Discreet referrals where appropriate',
    ],
    whoFor: [
      'Anyone with a private question or concern',
      'People unsure where to turn for trustworthy help',
      'Those who have felt judged elsewhere',
      'Anyone seeking confidential signposting',
    ],
    quote: 'Your questions are safe with us. Always confidential, never judgemental.',
    faqs: [
      {
        q: 'Is this really confidential?',
        a: 'Absolutely. Sexual health support is one of our most sensitive areas, and confidentiality is at the centre of everything we do here.',
      },
      {
        q: 'Do you provide testing or treatment?',
        a: 'We are not a clinical service, so we do not test or treat directly. We will help you find a trusted, confidential clinic and support you in accessing it.',
      },
      {
        q: 'I am nervous about asking for help — is that normal?',
        a: 'Completely. Many people feel the same way. You will be met with respect and zero judgement, whatever your question.',
      },
    ],
  },
  {
    slug: 'additional-support',
    name: 'Additional Support',
    shortName: 'Additional Support',
    icon: Plus,
    tagline: 'Tailored help for unique and complex needs',
    subtitle:
      'If your situation does not fit a box, you belong here. We build support around you.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format',
    whatWeOffer: [
      'Tailored, flexible support plans',
      'Help with complex or multiple needs',
      'Coordination across many services at once',
      'Advocacy in difficult or overwhelming situations',
      'A single, trusted point of contact',
    ],
    whoFor: [
      'People whose needs do not fit neatly into one category',
      'Those facing complex or layered circumstances',
      'Anyone who has slipped through the gaps elsewhere',
      'People who need a hand holding it all together',
    ],
    quote: 'Whatever your situation, we will find a way forward — together.',
    faqs: [
      {
        q: 'My situation is complicated — is that a problem?',
        a: 'Not at all. Complex situations are exactly what this service is for. We take the time to understand the whole picture and build support around you.',
      },
      {
        q: 'Can you help with more than one thing at a time?',
        a: 'Yes. We often coordinate support across several areas — for example housing, welfare, and mental health — so you do not have to repeat your story to multiple services.',
      },
      {
        q: 'I have been turned away elsewhere — can you still help?',
        a: 'We will always try. If we cannot help directly, we will work hard to connect you with someone who can, and stay with you through the process.',
      },
    ],
  },
]

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug)

/** Shared 3-step process used on Home, ServicePage, etc. */
export const processSteps = [
  {
    n: 1,
    title: 'Reach Out',
    text: 'Contact us by phone, email, or online form. However you reach us, you will be met with warmth.',
  },
  {
    n: 2,
    title: 'We Listen',
    text: 'A specialist will listen to your situation without judgement, pressure, or paperwork.',
  },
  {
    n: 3,
    title: "You're Supported",
    text: 'We connect you to the right services and stay with you for as long as you need.',
  },
]

/** Shared support-method cards used on Home + How We Help. */
export const supportMethods = [
  {
    Icon: Handshake,
    title: 'One-to-One Cases',
    text: 'A dedicated personal case worker who gets to know your situation.',
  },
  {
    Icon: Users,
    title: 'Peer Support',
    text: 'Connect with others who genuinely understand what you are going through.',
  },
  {
    Icon: MessageCircle,
    title: 'Counselling',
    text: 'A confidential, safe space to talk things through at your own pace.',
  },
  {
    Icon: Brain,
    title: 'Psychology',
    text: 'Evidence-based, specialist psychological support when you need it.',
  },
  {
    Icon: Target,
    title: 'Mentoring',
    text: 'Build confidence, set goals, and develop practical life skills.',
  },
]
