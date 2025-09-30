import { z } from 'zod';
import { BaseZodDictionary, DocumentBlocksDictionary } from '../utils';

/**
 * @param dictionary Object mapping block names to schema and component
 * @returns DocumentBlocksDictionary with proper typing
 */
export default function buildBlockConfigurationDictionary<T extends BaseZodDictionary>(
  dictionary: DocumentBlocksDictionary<T>
): DocumentBlocksDictionary<T> {
  return dictionary;
}
