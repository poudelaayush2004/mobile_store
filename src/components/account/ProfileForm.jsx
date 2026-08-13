import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Camera, Save, CheckCircle2, User } from 'lucide-react'
import { profileSchema } from '../../utils/accountSchemas'
import useAccountStore from '../../store/accountStore'

const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
]

function ProfileForm() {
  const profile = useAccountStore((state) => state.profile)
  const updateProfile = useAccountStore((state) => state.updateProfile)

  const [avatar, setAvatar] = useState(profile.avatar)
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      phone: profile.phone,
      gender: profile.gender,
    },
  })

  const onSubmit = (data) => {
    updateProfile({ ...data, avatar })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setAvatar(reader.result)
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-navy-950">Personal Information</h2>
      <p className="mt-1 text-sm text-slate-500">
        Update your personal details and how we reach you.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="relative">
            {avatar ? (
              <img
                src={avatar}
                alt="Profile"
                className="size-20 rounded-full object-cover ring-2 ring-accent-100"
              />
            ) : (
              <div className="flex size-20 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                <User className="size-9" aria-hidden="true" />
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-navy-950 text-white shadow-sm transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
              aria-label="Upload profile picture"
            >
              <Camera className="size-3.5" aria-hidden="true" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-navy-950">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-xs text-slate-500">Profile picture</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-1 rounded text-xs font-medium text-accent-600 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
            >
              Upload new photo
            </button>
          </div>
        </div>

        {/* Name */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First Name" error={errors.firstName?.message}>
            <input
              type="text"
              placeholder="Jane"
              autoComplete="given-name"
              className={inputClass(!!errors.firstName)}
              {...register('firstName')}
            />
          </Field>
          <Field label="Last Name" error={errors.lastName?.message}>
            <input
              type="text"
              placeholder="Karki"
              autoComplete="family-name"
              className={inputClass(!!errors.lastName)}
              {...register('lastName')}
            />
          </Field>
        </div>

        {/* Contact */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email" error={errors.email?.message}>
            <input
              type="email"
              placeholder="jane@example.com"
              autoComplete="email"
              className={inputClass(!!errors.email)}
              {...register('email')}
            />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input
              type="tel"
              placeholder="+977 98XXXXXXXX"
              autoComplete="tel"
              className={inputClass(!!errors.phone)}
              {...register('phone')}
            />
          </Field>
        </div>

        {/* Gender */}
        <Field label="Gender" error={errors.gender?.message}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GENDERS.map((g) => (
              <label
                key={g.value}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                  profile.gender === g.value
                    ? 'border-accent-500 bg-accent-50 text-navy-950'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  value={g.value}
                  className="size-4 accent-accent-600"
                  {...register('gender')}
                />
                {g.label}
              </label>
            ))}
          </div>
        </Field>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {saved && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Saved
            </span>
          )}
          <button
            type="submit"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            <Save className="size-4" aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-950">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

function inputClass(hasError) {
  return `h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-accent-500 focus:ring-accent-100'
  }`
}

export default ProfileForm
