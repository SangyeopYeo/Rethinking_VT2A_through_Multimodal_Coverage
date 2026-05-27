import { defineCollection, z } from 'astro:content';

const paper = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    short_title: z.string().optional(),
    authors: z.array(z.object({
      name: z.string(),
      affiliations: z.array(z.number()).default([]),
      url: z.string().url().optional(),
      is_corresponding: z.boolean().optional(),
      equal_contribution: z.boolean().optional(),
    })),
    affiliations: z.array(z.string()).default([]),
    venue: z.string().optional(),
    year: z.number().optional(),
    links: z.object({
      paper: z.string().optional(),
      arxiv: z.string().optional(),
      code: z.string().optional(),
      video: z.string().optional(),
    }).default({}),
    teaser_image: z.string().optional(),
    teaser_video: z.string().optional(),
    teaser_pdf: z.string().optional(),
    teaser_title: z.string().optional(),
    architecture_image: z.string().optional(),
    architecture_video: z.string().optional(),
    architecture_pdf: z.string().optional(),
    architecture_title: z.string().optional(),
    bibtex: z.string().optional(),
  }),
});

const abstract = defineCollection({ type: 'content' });

const tasks = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    short_title: z.string().optional(),
    description: z.string(),
  }),
});

const models = defineCollection({
  type: 'data',
  schema: z.object({
    task_id: z.string(),
    model_id: z.string(),
    display_name: z.string(),
    is_ours: z.boolean().default(false),
    order: z.number(),
    paper_url: z.string().url().optional(),
  }),
});

const samples = defineCollection({
  type: 'data',
  schema: z.object({
    task_id: z.string(),
    sample_id: z.string(),
    order: z.number(),
    input_text: z.string().optional(),
    input_video: z.string().optional(),
    caption: z.string().optional(),
  }),
});

const comparisons = defineCollection({
  type: 'data',
  schema: z.object({
    task_id: z.string(),
    sample_id: z.string(),
    model_id: z.string(),
    video_path: z.string(),
    poster_path: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const collections = {
  paper,
  abstract,
  tasks,
  models,
  samples,
  comparisons,
};
