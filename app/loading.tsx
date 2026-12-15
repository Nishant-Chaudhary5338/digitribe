export default function Loading() {
  return (
    <div role="status" className="grid min-h-[70vh] place-items-center">
      <span
        aria-hidden="true"
        className="border-aqua border-t-aqua-text size-10 animate-spin rounded-full border-2 border-t-transparent"
      />
      <span className="sr-only">Loading</span>
    </div>
  )
}
