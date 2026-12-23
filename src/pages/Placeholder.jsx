export default function Placeholder({ title }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-stone-50">
      <div className="text-center">
        <h1 className="text-4xl font-heading text-navy mb-4">{title}</h1>
        <p className="text-gray-600">This page is part of the complete migration and will be fully rebuilt next.</p>
      </div>
    </div>
  )
}
