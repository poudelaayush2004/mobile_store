import { useRef, useState } from 'react'
import { BatteryCharging, Boxes, CheckCircle2, Edit3, Headphones, PlusCircle, Search, Smartphone, Tablet, Trash2, X, Zap } from 'lucide-react'
import useFocusTrap from '../../../hooks/useFocusTrap'
import useAdminStore from '../../../store/adminStore'

const iconMap = {
  BatteryCharging,
  Smartphone,
  Headphones,
  Tablet,
  Zap,
  Boxes,
}

const inputClass = 'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

function CategoryForm({ category, onCancel, onSave }) {
  const [name, setName] = useState(category?.name ?? '')
  const [icon, setIcon] = useState(category?.icon ?? 'Boxes')
  const [status, setStatus] = useState(category?.status ?? 'active')

  const submit = (event) => {
    event.preventDefault()
    if (!name.trim()) return
    onSave({ name: name.trim(), icon, status })
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-800" htmlFor="category-name">Category name</label>
        <input id="category-name" autoFocus value={name} onChange={(event) => setName(event.target.value)} className={inputClass} placeholder="e.g. Wearables" />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-800" htmlFor="category-icon">Icon</label>
        <select id="category-icon" value={icon} onChange={(event) => setIcon(event.target.value)} className={inputClass}>
          {Object.keys(iconMap).map((iconName) => <option key={iconName} value={iconName}>{iconName}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-800" htmlFor="category-status">Status</label>
        <select id="category-status" value={status} onChange={(event) => setStatus(event.target.value)} className={inputClass}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="submit" className="h-10 rounded-xl bg-[#064BD4] px-4 text-sm font-semibold text-white hover:bg-[#053ba8]">Save category</button>
      </div>
    </form>
  )
}

function Categories() {
  const categories = useAdminStore((state) => state.categories)
  const setCategories = useAdminStore((state) => state.setCategories)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const modalRef = useRef(null)
  useFocusTrap(modalRef, Boolean(editing || deleting))

  const filtered = categories.filter((category) => category.name.toLowerCase().includes(search.toLowerCase()))
  const closeModal = () => { setEditing(null); setDeleting(null) }
  const saveCategory = (values) => {
    if (editing === 'new') {
      setCategories([...categories, { id: `category-${Date.now()}`, products: 0, ...values }])
    } else {
      setCategories(categories.map((item) => item.id === editing.id ? { ...item, ...values } : item))
    }
    closeModal()
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#021234' }}>Categories</h1>
          <p className="mt-1 text-sm" style={{ color: '#9FAEC1' }}>Organize your store catalogue with product categories.</p>
        </div>
        <button type="button" onClick={() => setEditing('new')} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#064BD4] px-4 text-sm font-semibold text-white transition hover:bg-[#053ba8]">
          <PlusCircle className="size-4" aria-hidden="true" />Add Category
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input value={search} onChange={(event) => setSearch(event.target.value)} className={`${inputClass} pl-9`} placeholder="Search categories" aria-label="Search categories" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px]">
            <thead className="bg-[#F5F7FA] text-left text-xs font-semibold uppercase tracking-wider text-[#9FAEC1]">
              <tr>{['Category', 'Products', 'Status', 'Actions'].map((heading) => <th key={heading} className="px-6 py-3">{heading}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-400">No categories found.</td></tr> : filtered.map((category) => {
                const Icon = iconMap[category.icon] || Boxes
                return <tr key={category.id} className="border-t border-[#DDE5F0] hover:bg-slate-50">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-[#EDF3FC] text-[#064BD4]"><Icon className="size-5" /></span><span className="font-semibold text-[#021234]">{category.name}</span></div></td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">{category.products}</td>
                  <td className="px-6 py-4"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${category.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}><CheckCircle2 className="size-3.5" />{category.status === 'active' ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-6 py-4"><div className="flex gap-1"><button type="button" onClick={() => setEditing(category)} className="flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700" aria-label={`Edit ${category.name}`}><Edit3 className="size-4" /></button><button type="button" onClick={() => setDeleting(category)} className="flex size-9 items-center justify-center rounded-lg text-red-500 hover:bg-red-50" aria-label={`Delete ${category.name}`}><Trash2 className="size-4" /></button></div></td>
                </tr>
              })}
            </tbody>
          </table>
        </div>
      </div>

      {(editing || deleting) && <div role="dialog" aria-modal="true" aria-labelledby="category-modal-title" onClick={closeModal} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
        <div ref={modalRef} onClick={(event) => event.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
          <div className="mb-5 flex items-start justify-between"><div><h2 id="category-modal-title" className="text-lg font-bold text-[#021234]">{deleting ? 'Delete category?' : editing === 'new' ? 'Add category' : 'Edit category'}</h2>{deleting && <p className="mt-1 text-sm text-slate-500">Remove <strong>{deleting.name}</strong> from the catalogue? This cannot be undone.</p>}</div><button type="button" onClick={closeModal} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label="Close"><X className="size-5" /></button></div>
          {deleting ? <div className="flex justify-end gap-3"><button type="button" onClick={closeModal} className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600">Cancel</button><button type="button" onClick={() => { setCategories(categories.filter((item) => item.id !== deleting.id)); closeModal() }} className="h-10 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700">Delete</button></div> : <CategoryForm category={editing === 'new' ? null : editing} onCancel={closeModal} onSave={saveCategory} />}
        </div>
      </div>}
    </section>
  )
}

export default Categories
