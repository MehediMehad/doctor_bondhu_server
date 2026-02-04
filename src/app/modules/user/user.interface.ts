import type { z } from 'zod';

import type { createUserSchema } from './user.validation';

export type TCreateUserPayload = z.infer<typeof createUserSchema>;
