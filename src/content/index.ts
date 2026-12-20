import type { Article } from './types';
import { buyout } from './articles/buyout';
import { capm } from './articles/capm';
import { qtheory } from './articles/qtheory';
import { jv } from './articles/jv';
import { venture } from './articles/venture';
import { clearance } from './articles/clearance';
import { diligence } from './articles/diligence';
import { control } from './articles/control';

/** Newest first. Order is the research index order. */
export const ARTICLES: Article[] = [
  buyout,
  capm,
  qtheory,
  venture,
  jv,
  diligence,
  clearance,
  control,
];

export type { Article };
