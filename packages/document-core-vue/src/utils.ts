import { z } from 'zod';

export type BaseZodDictionary = { [name: string]: z.AnyZodObject };

export type DocumentBlocksDictionary<T extends BaseZodDictionary> = {
  [K in keyof T]: {
    schema: T[K];
    Component: any; // Vue component
  };
};

export type BlockConfiguration<T extends BaseZodDictionary> = {
  type: keyof T;
  data: z.infer<T[keyof T]>;
};
