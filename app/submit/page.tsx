// app/submit/page.tsx
import { SubmitForm } from '@/components/SubmitForm'

export const metadata = {
  title: 'Submit Timings — EidFinder',
  description: 'Submit Eid prayer timings for your mosque or Eidgah ground.',
}

export default function SubmitPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl text-green-800 mb-2">Submit Eid Namaz Timings</h1>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        Fill in the details below. Your submission goes to the area coordinator for review before being published.
        Only verified timings appear on the platform.
      </p>
      <SubmitForm />
    </div>
  )
}