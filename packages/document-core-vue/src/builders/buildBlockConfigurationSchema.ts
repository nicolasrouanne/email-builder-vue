import { z } from 'zod';
import { BaseZodDictionary } from '../utils';

/**
 * @param dictionary Object mapping block names to schema
 * @returns Zod schema that validates block configurations
 */
export default function buildBlockConfigurationSchema<T extends BaseZodDictionary>(dictionary: T) {
  const blockTypes = Object.keys(dictionary) as (keyof T)[];
  
  return z.discriminatedUnion('type', [
    ...blockTypes.map(blockType => 
      z.object({
        type: z.literal(blockType),
        data: dictionary[blockType]
      })
    )
  ] as any);
}
