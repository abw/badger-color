import pkg from './package.json' with { type: 'json' }

const PACKAGE_VERSION = JSON.stringify(pkg.version)
const BUILD_DATE      = JSON.stringify(new Date().toISOString().split('T')[0])

export default {
  PACKAGE_VERSION,
  BUILD_DATE,
}
