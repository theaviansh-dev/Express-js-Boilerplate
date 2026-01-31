import * as z from 'zod';

export const dummy = z.object({
    title: z.string().min(1).max(30),
    tag: z.string().max(20),
    from: z.string().min(1),
    content: z.string().min(1).max(250),
});