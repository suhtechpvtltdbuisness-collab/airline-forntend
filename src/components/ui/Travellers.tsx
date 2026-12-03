import Card from './Card'
import Field from './Field'

/** Name, age and gender inputs for each traveller, plus one contact. */
export default function Travellers({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} title={`Traveller ${index + 1}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name={`name${index}`} className="sm:col-span-2" required />
            <Field label="Age" name={`age${index}`} type="number" min={0} max={120} required />
            <Field label="Gender" name={`gender${index}`} options={['Male', 'Female', 'Other']} />
          </div>
        </Card>
      ))}
      <Card title="Contact details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Mobile number" name="mobile" type="tel" pattern="[0-9]{10}" title="10 digits" required />
          <Field label="Email address" name="email" type="email" required />
        </div>
      </Card>
    </>
  )
}
