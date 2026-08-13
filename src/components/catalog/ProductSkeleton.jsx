function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-100 bg-white" aria-hidden="true">
      <div className="aspect-square bg-slate-100" />
      <div className="space-y-2.5 p-4">
        <div className="h-3 w-1/3 rounded bg-slate-100" />
        <div className="h-4 w-3/4 rounded bg-slate-100" />
        <div className="h-3 w-1/2 rounded bg-slate-100" />
        <div className="mt-3 h-9 w-full rounded-xl bg-slate-100" />
      </div>
    </div>
  )
}

export default ProductSkeleton