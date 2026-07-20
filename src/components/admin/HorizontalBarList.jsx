export default function HorizontalBarList({ data, valueSuffix = '' }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="flex flex-col gap-4">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-medium">{d.label}</span>
            <span className="text-gold font-semibold">{d.value.toLocaleString()}{valueSuffix}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gold rounded-full" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}
