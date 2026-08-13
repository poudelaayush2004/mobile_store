import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import EmployeeForm from '../../../components/admin/EmployeeForm'
import useAdminEmployeeStore from '../../../store/adminEmployeeStore'
export default function AddEmployee() { const navigate = useNavigate(); const addEmployee = useAdminEmployeeStore((state) => state.addEmployee); return <section className="mx-auto max-w-3xl space-y-6"><div><Link to="/admin/employees" className="inline-flex items-center gap-1 text-sm font-medium text-[#064BD4]"><ArrowLeft className="size-4" />Back to employees</Link><h1 className="mt-3 text-2xl font-bold text-[#021234]">Add Employee</h1></div><EmployeeForm submitLabel="Create Employee" onSubmit={(data) => { addEmployee(data); navigate('/admin/employees') }} /></section> }
