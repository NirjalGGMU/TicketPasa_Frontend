export default function VerticalBarChart({ data, seriesALabel = 'Current', seriesBLabel = 'Previous', height = 220 }) {
  const max = Math.max(...data.flatMap((d) => [d.a, d.b || 0])) * 1.15

  return (
    <div>
      <div className="flex items-center gap-4 justify-end mb-4 text-xs text-muted">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-gold" /> {seriesALabel}</span>
        {data.some((d) => d.b != null) && (
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#444444]" /> {seriesBLabel}</span>
        )}
      </div>
      <div className="flex items-end justify-between gap-3" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex items-end justify-center gap-1 h-full">
            <div className="flex flex-col items-center justify-end h-full">
              <span className="text-[11px] font-semibold text-gold mb-1">{d.a.toLocaleString()}</span>
              <div className="w-4 sm:w-6 bg-gold rounded-t-sm" style={{ height: `${(d.a / max) * 100}%` }} />
            </div>
            {d.b != null && (
              <div className="flex flex-col items-center justify-end h-full">
                <span className="text-[11px] font-semibold text-muted mb-1">{d.b.toLocaleString()}</span>
                <div className="w-4 sm:w-6 bg-[#444444] rounded-t-sm" style={{ height: `${(d.b / max) * 100}%` }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-2">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center text-[11px] text-muted">{d.label}</span>
        ))}
      </div>
    </div>
  )
}
