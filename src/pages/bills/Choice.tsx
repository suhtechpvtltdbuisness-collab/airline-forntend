/** A row of radio buttons, for the choices Bharat Connect wants shown as radio buttons. */
export default function Choice<T extends string>({ legend, name, options, value, onChange }: {
  legend: string
  name: string
  options: { value: T; label: string }[]
  value: T
  onChange?: (value: T) => void
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-navy">{legend}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((option) => (
          <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-navy">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange?.(option.value)}
              readOnly={!onChange}
              className="size-4 accent-brand"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
