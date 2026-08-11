import { type SchemaTypeDefinition } from "sanity";

import { artwork } from "./artwork";
import { artSettings } from "./artSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [artSettings, artwork],
};
