export const URLS = {
  palette: {
    home:   (puri: string) => `/palette/${puri}`,
    range:  (puri: string, ruri: string) => `/palette/${puri}/range/${ruri}`,
  }
}
