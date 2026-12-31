export const isWebURL = (url: string) =>
  /^https?:\/\//i.test(url)
