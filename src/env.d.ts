// Types of the modules that Vite resolves by their query.

declare module "*.svg?raw" {
  const markup: string
  export default markup
}
