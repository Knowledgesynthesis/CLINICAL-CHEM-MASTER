import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 py-12">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p>Choose a module from the curriculum to continue.</p>
      <Link to="/" className="font-semibold text-primary underline">Back to curriculum</Link>
    </div>
  )
}
