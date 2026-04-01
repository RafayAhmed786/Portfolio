import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export function validateContact(req: Request, res: Response, next: NextFunction) {
  try {
    const validData = contactSchema.parse(req.body);
    (req as any).validatedData = validData;
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}
