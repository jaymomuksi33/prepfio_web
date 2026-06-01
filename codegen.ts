import type { CodegenConfig } from '@graphql-codegen/cli';
import { config as loadEnv } from 'dotenv';

loadEnv({ path: '.env.local' });

const endpoint = process.env.STATAMIC_BASE?.replace(/\/$/, '') + '/graphql';
const token = process.env.STATAMIC_API_TOKEN ?? '';

const introspection: CodegenConfig = {
  // Hits the live CMS. Runs only via npm run codegen:introspect.
  schema: [
    {
      [endpoint]: {
        headers: { Authorization: `Bearer ${token}` },
      },
    },
  ],
  generates: {
    './schema.graphql': {
      plugins: ['schema-ast'],
      config: { includeDirectives: true },
    },
  },
};

const generate: CodegenConfig = {
  // Day-to-day: read the checked-in schema. No network calls.
  schema: './schema.graphql',
  documents: ['src/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/generated/**'],
  generates: {
    'src/generated/': {
      preset: 'client',
      presetConfig: {
        gqlTagName: 'graphql',
        fragmentMasking: false,
      },
      config: {
        enumsAsTypes: true,
        immutableTypes: true,
        useTypeImports: true,
        scalars: {
          Date: 'string',
          DateTime: 'string',
          JSON: 'unknown',
          Mixed: 'unknown',
          Array: 'ReadonlyArray<unknown>',
        },
        avoidOptionals: { field: true, inputValue: false, object: false, defaultValue: true },
        skipTypename: false,
      },
    },
  },
  ignoreNoDocuments: true,
};

const config: CodegenConfig = process.env.CODEGEN_INTROSPECT === '1' ? introspection : generate;
export default config;
