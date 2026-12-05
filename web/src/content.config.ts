import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      // Giữ các trường frontmatter sẵn có của ghi chú Obsidian
      extend: z.object({
        date: z.coerce.date().optional(),
        tags: z.array(z.string()).optional(),
        aliases: z.array(z.string()).optional(),
      }),
    }),
  }),
};
