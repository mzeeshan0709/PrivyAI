import * as sdk from "@terminal3/t3n-sdk";

export const terminal3Sdk = {
  package: "@terminal3/t3n-sdk",
  exports: Object.keys(sdk).sort(),
};
