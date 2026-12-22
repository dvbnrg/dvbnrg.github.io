import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";

// Connects EmDash content to Astro.
export const collections = {
  _emdash: defineLiveCollection({ loader: emdashLoader() }),
};
