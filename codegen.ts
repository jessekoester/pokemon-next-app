import 'dotenv/config';
import type { CodegenConfig } from '@graphql-codegen/cli';

const schemaUrl = process.env.NEXT_PUBLIC_POKEAPI_GRAPHQL_URL || 'http://localhost:4000/graphql';

const config: CodegenConfig = {
  schema: schemaUrl,
  documents: 'src/app/**/*.{graphql,gql,ts,tsx}',        
  generates: {
    'src/__generated__/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typed-document-node',
      ],
      config: {
        avoidOptionals: true,
        enumsAsTypes: true,
        scalars: {
          jsonb: 'unknown', 
          uuid: 'string',
          timestamptz: 'string',
          date: 'string',
          numeric: 'string',
        },
      },
    },
  }
};

export default config;