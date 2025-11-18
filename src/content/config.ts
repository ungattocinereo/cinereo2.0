import { defineCollection, z } from 'astro:content';

// Blog Collection - Chronological articles
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Required fields
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),

    // Optional metadata
    author: z.string().default('Gregory Smirnov'),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),

    // Content control
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),

    // SEO and social
    image: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    }).optional(),

    // Advanced options
    canonical: z.string().url().optional(),
    lastModified: z.coerce.date().optional(),
    readingTime: z.number().optional(),
  }),
});

// Posts Collection - Evergreen static content
const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Required fields
    title: z.string(),
    description: z.string(),

    // Layout and presentation
    layout: z.enum(['post', 'page', 'documentation']).default('post'),
    template: z.enum(['default', 'wide', 'minimal']).default('default'),

    // Content control
    draft: z.boolean().default(false),
    showToc: z.boolean().default(false),

    // Metadata
    lastModified: z.coerce.date().optional(),
    version: z.string().optional(),

    // SEO and social
    image: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    }).optional(),

    // Navigation
    sidebar: z.boolean().default(false),
    previous: z.object({
      title: z.string(),
      href: z.string(),
    }).optional(),
    next: z.object({
      title: z.string(),
      href: z.string(),
    }).optional(),
  }),
});

// Portfolio Collection - Project showcases
const portfolioCollection = defineCollection({
  type: 'content',
  schema: z.object({
    // Project basics
    title: z.string(),
    description: z.string(),
    year: z.number(),
    status: z.enum(['completed', 'ongoing', 'archived']).default('completed'),

    // Categorization
    category: z.enum([
      'web-development',
      'photography',
      'graphic-design',
      'hospitality-consulting'
    ]),
    subcategory: z.string().optional(),

    // Technical details
    technologies: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),

    // Client and project info
    client: z.string().optional(),
    clientUrl: z.string().url().optional(),
    location: z.string().optional(),

    // Links
    url: z.string().url().optional(),
    github: z.string().url().optional(),
    behance: z.string().url().optional(),

    // Display options
    featured: z.boolean().default(false),
    showInGrid: z.boolean().default(true),
    sortOrder: z.number().optional(),

    // Media
    coverImage: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    }),
    images: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      category: z.enum(['hero', 'gallery', 'detail', 'process']).optional(),
    })).default([]),

    // Video content
    videos: z.array(z.object({
      src: z.string(),
      poster: z.string().optional(),
      caption: z.string().optional(),
    })).default([]),
  }),
});

export const collections = {
  blog: blogCollection,
  posts: postsCollection,
  portfolio: portfolioCollection,
};
