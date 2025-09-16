import type { CodegenConfig } from "@graphql-codegen/cli";

const ENDPOINT = "https://asktask-api.stagelab.co.uk/graphql";

const config: CodegenConfig = {
  overwrite: true,

  generates: {
    "src/gql/": {
      schema: ENDPOINT,
      documents: "src/features/tasks/**/*.ts?(x)",
      preset: "client",
      plugins: [],
      config: {
        documentMode: "string",
        extractAllFieldsToTypes: true,
        printFieldsOnNewLines: true,
        enumsAsTypes: true,
      },
      presetConfig: {
        fragmentMasking: { unmaskFunctionName: "getFragmentData" },
      },
    },
  },
};

export default config;
