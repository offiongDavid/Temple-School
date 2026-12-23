import { useState } from 'react'
import { CalendarCheck } from 'lucide-react'

export default function VisitBanner() {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    grade: '',
    email: '',
    phone: '',
    reason: 'School Tour',
    other: '',
    date: '',
    time: '',
    source: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const next = () => {
    if (step < 3) setStep(step + 1)
  }

  const prev = () => {
    if (step > 1) setStep(step - 1)
  }

  const submit = () => {
    const body = `
Parent: ${form.parentName}
Child: ${form.childName}
Grade: ${form.grade}
Email: ${form.email}
Phone: ${form.phone}
Reason: ${form.reason}
Other: ${form.other}
Date: ${form.date}
Time: ${form.time}
Source: ${form.source}
    `.trim()

    window.location.href = `mailto:info@templeschoolng.com?subject=Campus Visit Request&body=${encodeURIComponent(body)}`
    setIsOpen(false)
    setStep(1)
  }

  return (
    <>
      {/* Banner */}
      <section className="bg-[#004A7C] py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-white text-xl md:text-2xl font-semibold">
            Schedule a visit at Temple School
          </h2>
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-500 hover:bg-[#D48821] text-white px-6 py-3 rounded-xl flex items-center gap-2 transition"
          >
            <CalendarCheck className="w-5 h-5" />
            Schedule a Visit
            <span className="ml-1">→</span>
          </button>
        </div>
      </section>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl p-6 md:p-8 relative">
            <button
              onClick={() => {
                setIsOpen(false)
                setStep(1)
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl md:text-2xl font-semibold text-[#004A7C] mb-2">
              INVEST IN YOUR CHILD’S FUTURE
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Book a personalized visit to explore our facilities and meet our educators.
            </p>

            {/* Progress */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex items-center flex-1 last:flex-none">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step >= n ? 'bg-[#004A7C] text-white' : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {n}
                  </div>
                  {n < 3 && <div className="flex-1 h-0.5 bg-gray-200 mx-2" />}
                </div>
              ))}
            </div>

            {/* No form onSubmit anymore */}
            <div>
              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Parent/Guardian Name</label>
                    <input name="parentName" value={form.parentName} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Child's Name</label>
                    <input name="childName" value={form.childName} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Grade Level</label>
                    <input name="grade" value={form.grade} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Reason for Visit</label>
                    <select name="reason" value={form.reason} onChange={handleChange} className="w-full border rounded-lg px-4 py-2">
                      <option>School Tour</option>
                      <option>Admission Inquiry</option>
                      <option>General Visit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Other Reasons</label>
                    <textarea name="other" value={form.other} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" rows="3" />
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Preferred Date</label>
                    <input type="date" name="date" value={form.date} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Preferred Time</label>
                    <input type="time" name="time" value={form.time} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">How did you hear about us?</label>
                    <textarea name="source" value={form.source} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" rows="3" />
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex justify-between mt-8">
                {step > 1 ? (
                  <button type="button" onClick={prev} className="text-gray-500 px-4 py-2">
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={next}
                    className="bg-[#004A7C] hover:bg-[#D48821] text-white px-6 py-2 rounded-lg transition"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    className="bg-[#004A7C] hover:bg-[#D48821] text-white px-6 py-2 rounded-lg transition"
                  >
                    Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}