import { defineQuery } from 'next-sanity'

// Fetch all blog posts for blog index & archive
export const POSTS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  author->{
    name,
    role,
    image
  },
  categories[]->{
    _id,
    title
  }
}`)

// Fetch a single blog post by slug
export const POST_BY_SLUG_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  author->{
    name,
    role,
    bio,
    image
  },
  categories[]->{
    _id,
    title
  },
  body
}`)

// Universal document lookup by slug across all page-bearing types
export const SANITY_DOCUMENT_BY_SLUG_QUERY = defineQuery(`*[
  _type in ["solution", "specialty", "integration", "comparison", "post", "career", "legalPage"]
  && (
    slug.current == $fullSlug
    || ($expectedType == null && slug.current == $leafSlug)
    || ($expectedType != null && _type == $expectedType && slug.current == $leafSlug)
  )
] | order(select(slug.current == $fullSlug => 0, 1) asc)[0] {
  _id,
  _type,
  title,
  name,
  "slug": slug.current,
  // Post fields
  publishedAt,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  body,
  author->{ name, role, bio },
  categories[]->{ _id, title },
  // Solution fields
  badge,
  heroHeadline,
  heroSubheadline,
  metrics,
  features,
  ctaText,
  // Specialty fields
  headline,
  subheadline,
  keyBenefits,
  commonProcedures,
  // Integration fields
  category,
  syncCapabilities,
  status,
  // Comparison fields
  targetEntity,
  summary,
  keyAdvantages,
  featureMatrix,
  // Career fields
  department,
  location,
  employmentType,
  description,
  requirements,
  applyUrl,
  isActive,
  // Legal fields
  lastUpdated,
  content
}`)

// Collection listing queries for hub pages
export const SOLUTIONS_QUERY = defineQuery(`*[_type == "solution" && defined(slug.current)] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  badge,
  heroHeadline,
  heroSubheadline,
  ctaText
}`)

export const SPECIALTIES_QUERY = defineQuery(`*[_type == "specialty" && defined(slug.current)] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  badge,
  headline,
  subheadline
}`)

export const INTEGRATIONS_QUERY = defineQuery(`*[_type == "integration" && defined(slug.current)] | order(_createdAt desc) {
  _id,
  name,
  "slug": slug.current,
  category,
  summary,
  status
}`)

export const COMPARISONS_QUERY = defineQuery(`*[_type == "comparison" && defined(slug.current)] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  targetEntity,
  summary
}`)

export const CAREERS_QUERY = defineQuery(`*[_type == "career" && isActive != false && defined(slug.current)] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  department,
  location,
  employmentType,
  description
}`)

// Fetch global site settings
export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0] {
  companyName,
  supportEmail,
  contactPhone,
  address,
  socialLinks,
  announcement
}`)

// Fetch all testimonials
export const TESTIMONIALS_QUERY = defineQuery(`*[_type == "testimonial"] | order(_createdAt desc) {
  _id,
  authorName,
  roleOrPractice,
  quote,
  avatar,
  rating
}`)

// Fetch FAQs by category or all
export const FAQS_QUERY = defineQuery(`*[_type == "faq"] | order(_createdAt asc) {
  _id,
  question,
  answer,
  category
}`)
