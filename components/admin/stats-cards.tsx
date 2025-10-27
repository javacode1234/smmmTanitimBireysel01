export function StatsCards() {
  const stats = [
    { label: "Toplam Mükellef", value: 0 },
    { label: "Bekleyen Ödeme", value: 0 },
    { label: "Beyanname Hazırlanıyor", value: 0 },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((s) => (
        <div key={s.label} className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">{s.label}</div>
          <div className="text-2xl font-semibold">{s.value}</div>
        </div>
      ))}
    </div>
  )
}