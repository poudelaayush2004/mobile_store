import { useState } from 'react'
import {
  Bell,
  Shield,
  Mail,
  Phone,
  Smile,
  CreditCard,
  Trash2,
  Check,
  KeyRound,
  Lock,
} from 'lucide-react'
import useAccountStore from '../../store/accountStore'

function SettingsPanel() {
  const updateProfile = useAccountStore((state) => state.updateProfile)

  const [preferences, setPreferences] = useState({
    marketingEmails: true,
    orderUpdates: true,
    smsNotifications: true,
    pushNotifications: false,
  })

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  })

  const [passwordMessage, setPasswordMessage] = useState(null)
  const [preferenceSaved, setPreferenceSaved] = useState(false)

  const togglePreference = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }))
    setPreferenceSaved(false)
  }

  const handleSavePreferences = () => {
    updateProfile({ preferences })
    setPreferenceSaved(true)
    setTimeout(() => setPreferenceSaved(false), 2000)
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault()
    if (!passwordForm.current || !passwordForm.new) {
      setPasswordMessage({ type: 'error', text: 'Please fill in all password fields.' })
      return
    }
    if (passwordForm.new.length < 8) {
      setPasswordMessage({ type: 'error', text: 'New password must be at least 8 characters.' })
      return
    }
    if (passwordForm.new !== passwordForm.confirm) {
      setPasswordMessage({ type: 'error', text: 'Passwords do not match.' })
      return
    }
    setPasswordForm({ current: '', new: '', confirm: '' })
    setPasswordMessage({ type: 'success', text: 'Password updated successfully.' })
  }

  const handleDeleteAccount = () => {
    // eslint-disable-next-line no-alert
    window.alert('This is a demo — account deletion is not actually performed.')
  }

  return (
    <div className="space-y-6">
      {/* Preferences */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Smile className="size-5 text-accent-500" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy-950">Preferences</h3>
        </div>
        <p className="mt-1 text-sm text-slate-500">Choose how you interact with AP Store.</p>

        <div className="mt-5 space-y-4">
          <ToggleRow
            icon={Mail}
            title="Marketing emails"
            description="Receive promotions, discounts and product news"
            checked={preferences.marketingEmails}
            onChange={() => togglePreference('marketingEmails')}
          />
          <ToggleRow
            icon={Bell}
            title="Order updates"
            description="Email notifications about your order status"
            checked={preferences.orderUpdates}
            onChange={() => togglePreference('orderUpdates')}
          />
          <ToggleRow
            icon={Phone}
            title="SMS notifications"
            description="Text message updates for deliveries"
            checked={preferences.smsNotifications}
            onChange={() => togglePreference('smsNotifications')}
          />
          <ToggleRow
            icon={Bell}
            title="Push notifications"
            description="Real-time updates in your browser"
            checked={preferences.pushNotifications}
            onChange={() => togglePreference('pushNotifications')}
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {preferenceSaved && (
            <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
              <Check className="size-4" aria-hidden="true" />
              Preferences saved
            </span>
          )}
          <button
            type="button"
            onClick={handleSavePreferences}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            Save Preferences
          </button>
        </div>
      </section>

      {/* Change password */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <KeyRound className="size-5 text-accent-500" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy-950">Change Password</h3>
        </div>
        <p className="mt-1 text-sm text-slate-500">Keep your account secure by updating your password regularly.</p>

        <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <PasswordField
              label="Current Password"
              value={passwordForm.current}
              onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            />
            <PasswordField
              label="New Password"
              value={passwordForm.new}
              onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
            />
            <PasswordField
              label="Confirm New Password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
            />
          </div>

          {passwordMessage && (
            <p
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                passwordMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-red-50 text-red-600'
              }`}
              role="alert"
            >
              {passwordMessage.text}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-navy-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
            >
              <Lock className="size-4" aria-hidden="true" />
              Update Password
            </button>
          </div>
        </form>
      </section>

      {/* Payment methods */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <CreditCard className="size-5 text-accent-500" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy-950">Payment Methods</h3>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Payment methods are handled securely during checkout. Demo only — no cards are stored.
        </p>
      </section>

      {/* Danger zone */}
      <section className="rounded-2xl border border-red-100 bg-red-50/50 p-6">
        <div className="flex items-center gap-2">
          <Shield className="size-5 text-red-500" aria-hidden="true" />
          <h3 className="text-lg font-bold text-navy-950">Danger Zone</h3>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Once you delete your account, you will permanently lose your profile, orders and saved addresses.
        </p>
        <button
          type="button"
          onClick={handleDeleteAccount}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-6 text-sm font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2"
        >
          <Trash2 className="size-4" aria-hidden="true" />
          Delete Account
        </button>
      </section>
    </div>
  )
}

function ToggleRow({ icon: Icon, title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-navy-950">{title}</p>
          <p className="text-xs text-slate-500">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 ${
          checked ? 'bg-accent-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}

function PasswordField({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-navy-950">{label}</label>
      <input
        type="password"
        value={value}
        onChange={onChange}
        autoComplete="off"
        className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:border-accent-500 focus:ring-accent-100"
      />
    </div>
  )
}

export default SettingsPanel