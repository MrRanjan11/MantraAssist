import { defineQuery } from 'next-sanity'

// Fetch all blog posts for a blog index page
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
    bio,
    image
  },
  categories[]->{
    _id,
    title
  },
  body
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
