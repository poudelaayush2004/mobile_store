/* oxlint-disable react/only-export-components -- This module intentionally exports reusable field components. */
export const NEPAL_PROVINCES = [
  'Bagmati', 'Gandaki', 'Karnali', 'Koshi', 'Lumbini', 'Madhesh', 'Sudurpashchim',
]

export const COUNTRIES = [
  'Nepal', 'India', 'United States', 'United Kingdom',
  'Australia', 'Canada', 'Germany', 'France', 'Japan',
]

export function Field({ label, error, children, className = '' }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-navy-950">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

export function inputClass(hasError) {
  return `h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-accent-500 focus:ring-accent-100'
  }`
}

/**
 * Shared address fields used by both account/AddressForm and checkout/AddressForm.
 * Accepts `register` and `errors` from react-hook-form.
 */
function AddressFields({ register, errors }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First Name" error={errors.firstName?.message}>
          <input type="text" placeholder="Jane" autoComplete="given-name" className={inputClass(!!errors.firstName)} {...register('firstName')} />
        </Field>
        <Field label="Last Name" error={errors.lastName?.message}>
          <input type="text" placeholder="Karki" autoComplete="family-name" className={inputClass(!!errors.lastName)} {...register('lastName')} />
        </Field>
      </div>

      <Field label="Address Line 1" error={errors.addressLine1?.message}>
        <input type="text" placeholder="House No, Street, Area" autoComplete="address-line1" className={inputClass(!!errors.addressLine1)} {...register('addressLine1')} />
      </Field>

      <Field label="Address Line 2 (Optional)" error={errors.addressLine2?.message}>
        <input type="text" placeholder="Apartment, Suite, Building" autoComplete="address-line2" className={inputClass(!!errors.addressLine2)} {...register('addressLine2')} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="City" error={errors.city?.message}>
          <input type="text" placeholder="Kathmandu" autoComplete="address-level2" className={inputClass(!!errors.city)} {...register('city')} />
        </Field>
        <Field label="Province" error={errors.state?.message}>
          <select className={inputClass(!!errors.state)} {...register('state')}>
            <option value="">Select province</option>
            {NEPAL_PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="ZIP / Postal Code" error={errors.zipCode?.message}>
          <input type="text" placeholder="44600" autoComplete="postal-code" inputMode="numeric" className={inputClass(!!errors.zipCode)} {...register('zipCode')} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Country" error={errors.country?.message}>
          <select className={inputClass(!!errors.country)} {...register('country')}>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input type="tel" placeholder="+977 98XXXXXXXX" autoComplete="tel" className={inputClass(!!errors.phone)} {...register('phone')} />
        </Field>
      </div>
    </>
  )
}

export default AddressFields
