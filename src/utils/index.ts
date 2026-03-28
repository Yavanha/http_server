import { ConfigurationError } from "../error/index.js"

export const envOrThrow = (key: string) => {
  const value = process.env[key]
  if (!value) {
    throw new ConfigurationError(`Please provide ${key} in the env file`);
  }

  return value;
}
