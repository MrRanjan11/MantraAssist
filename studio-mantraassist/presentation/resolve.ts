import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {
      route: '/blogs/:slug',
      filter: `_type == "post" && slug.current == $slug`,
    },
    {
      route: '/specializations/:slug',
      filter: `_type == "specialty" && slug.current == $slug`,
    },
    {
      route: '/ehr/:slug',
      filter: `_type == "integration" && slug.current == $slug`,
    },
    {
      route: '/competitors/:slug',
      filter: `_type == "comparison" && slug.current == $slug`,
    },
    {
      route: '/careers/:slug',
      filter: `_type == "career" && slug.current == $slug`,
    },
    {
      route: '/:slug',
      filter: `_type in ["solution", "specialty", "post", "legalPage"] && slug.current == $slug`,
    },
  ]),
  locations: {
    post: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled Post',
            href: doc?.slug ? `/blogs/${doc.slug}` : '/blogs',
          },
          { title: 'All Blogs', href: '/blogs' },
        ],
      }),
    }),
    solution: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Solution Page',
            href: doc?.slug ? `/${doc.slug}` : '/solutions',
          },
          { title: 'Solutions Directory', href: '/solutions' },
        ],
      }),
    }),
    specialty: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Specialty Page',
            href: doc?.slug ? `/specializations/${doc.slug}` : '/specializations',
          },
          { title: 'All Specializations', href: '/specializations' },
        ],
      }),
    }),
    integration: defineLocations({
      select: { title: 'name', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'EHR Integration',
            href: doc?.slug ? `/ehr/${doc.slug}` : '/ehr',
          },
          { title: 'All EHR Integrations', href: '/ehr' },
        ],
      }),
    }),
    comparison: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Comparison',
            href: doc?.slug ? `/competitors/${doc.slug}` : '/competitors',
          },
          { title: 'All Comparisons', href: '/competitors' },
        ],
      }),
    }),
    career: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Job Opening',
            href: doc?.slug ? `/careers/${doc.slug}` : '/careers',
          },
          { title: 'All Open Roles', href: '/careers' },
        ],
      }),
    }),
    legalPage: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Legal Policy',
            href: doc?.slug ? `/${doc.slug}` : '/',
          },
        ],
      }),
    }),
  },
}
