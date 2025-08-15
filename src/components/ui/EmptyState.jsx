export default function EmptyState({ title, subtitle }){
  return (
    <div className="text-center py-5">
      <h5 className="mb-2">{title}</h5>
      <p className="muted mb-0">{subtitle}</p>
    </div>
  )
}
