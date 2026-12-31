import { version, date } from './Utils'

const Footer = () =>
  <footer>
    <div className="flex space">
      <div>
        &copy; Copyright 2023 - 2026 Andy Wardley
      </div>
      <div>
        Version {version} {date}
      </div>
    </div>
  </footer>

export default Footer
