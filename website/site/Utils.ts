export const imgUrl = (uri: string) =>
  `${import.meta.env.BASE_URL}/${uri}`.replace(/\/+/, '/')

// These constants are replaced by Vite.  See the vite.defs.js file in the
// root directory where they are defined.  They are included as the define
// options in vite.config.js and vite.docs.js

 
export const version = PACKAGE_VERSION
 
export const date = BUILD_DATE
