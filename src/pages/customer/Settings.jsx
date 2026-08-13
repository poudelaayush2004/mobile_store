import AccountSidebar from '../../components/account/AccountSidebar'
import SettingsPanel from '../../components/account/SettingsPanel'

function Settings() {
  return (
    <section className="bg-slate-50 py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-navy-950 sm:text-3xl">Account Settings</h1>
          <p className="mt-1 text-sm text-slate-500">Manage your preferences, security and notifications.</p>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <AccountSidebar />
          <div className="min-w-0 flex-1">
            <SettingsPanel />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Settings