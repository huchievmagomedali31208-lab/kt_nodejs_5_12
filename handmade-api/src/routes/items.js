import { z } from 'zod';
import { textField } from '../middleware/validate.js';
import { resourceRouter } from './resourceRouter.js';

const number = z.union([z.number(), z.string().trim().regex(/^\d+(?:\.\d+)?$/).transform(Number)]).pipe(z.number());
const schema = z.strictObject({
  name: textField(240),
  material: textField(160),
  quantity: number.pipe(z.number().int().min(0).max(2147483647)).optional(),
  price: number.pipe(z.number().nonnegative()),
  description: textField(12000),
  image: z.null().optional(),
});

export default resourceRouter({
  model: 'item',
  ownerKey: 'userId',
  schema,
  present: item => ({ ...item, _id: item.id }),
});
