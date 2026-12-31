import Link from '@/site/Link'

type NotFoundProps = {
  type: string        // e.g. 'palette'
  uri: string
}

const NotFound = ({ type, uri }: NotFoundProps) =>
  <section>
    <h1>Not Found</h1>
    <p>
      There isn&apos;t a {type} called <b>{uri}</b>. It may have been renamed or
      deleted, or it might be saved in a different web browser.
    </p>
    <p>
      <Link to="/" text="Go to the home page"/>
    </p>
  </section>

export default NotFound
