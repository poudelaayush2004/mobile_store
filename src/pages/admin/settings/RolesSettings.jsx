import { useState } from 'react'
import { RotateCcw, Save } from 'lucide-react'
import useLocalStorage from '../../../hooks/useLocalStorage'
import { toast } from '../../../components/ui/Toast'

const STORAGE_KEY = 'ap-store-admin-permissions'
const headings = ['View', 'Add', 'Edit', 'Delete']

const defaultPermissions = {
  Products: [true, true, true, true],
  Orders: [true, false, true, false],
  Customers: [true, false, true, false],
  Employees: [true, true, true, true],
  Reports: [true, false, false, false],
  Settings: [true, false, true, false],
}

function clonePermissions(permissions) {
  return Object.fromEntries(
    Object.entries(permissions).map(([module, values]) => [module, [...values]]),
  )
}

function RolesSettings() {
  const [savedPermissions, setSavedPermissions] = useLocalStorage(STORAGE_KEY, defaultPermissions)
  const [grid, setGrid] = useState(() => clonePermissions(savedPermissions))
  const hasChanges = JSON.stringify(grid) !== JSON.stringify(savedPermissions)

  const togglePermission = (module, index) => {
    setGrid((current) => ({
      ...current,
      [module]: current[module].map((enabled, permissionIndex) => (
        permissionIndex === index ? !enabled : enabled
      )),
    }))
  }

  const handleSave = () => {
    setSavedPermissions(clonePermissions(grid))
    toast.success('Permissions saved.')
  }

  const handleReset = () => {
    const defaults = clonePermissions(defaultPermissions)
    setGrid(defaults)
    setSavedPermissions(defaults)
    toast.info('Permissions reset to defaults.')
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#021234]">Roles &amp; Permissions</h1>
          <p className="mt-1 text-sm text-[#9FAEC1]">
            Configure the default administrator permissions.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064BD4]"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset defaults
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!hasChanges}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#064BD4] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#053fb3] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064BD4] focus-visible:ring-offset-2"
          >
            <Save className="size-4" aria-hidden="true" />
            Save changes
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-neutral-100 bg-white shadow-sm">
        <table className="min-w-[620px] w-full">
          <thead className="bg-[#F5F7FA]">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#9FAEC1]">Module</th>
              {headings.map((heading) => (
                <th key={heading} className="px-5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-[#9FAEC1]">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(grid).map(([module, values]) => (
              <tr key={module} className="border-t border-neutral-100">
                <td className="px-5 py-4 font-semibold text-[#021234]">{module}</td>
                {values.map((enabled, index) => (
                  <td className="px-5 py-4 text-center" key={headings[index]}>
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => togglePermission(module, index)}
                      className="size-4 cursor-pointer accent-[#064BD4]"
                      aria-label={`${headings[index]} ${module}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-400">
        Saved permissions are stored in this browser and apply to this frontend demo only.
      </p>
    </section>
  )
}

export default RolesSettings
