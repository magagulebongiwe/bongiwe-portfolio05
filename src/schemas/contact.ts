import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(2000),
  website: z.string().max(0).optional(), // honeypot: people leave this empty
});
export type ContactInput = z.infer<typeof contactSchema>;
