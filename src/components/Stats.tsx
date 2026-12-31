const stats = [
  ['10+', 'Hackathons'],
  ['05', 'Projects shown'],
  ['03', 'Live demos'],
]

export default function Stats() {
  return (
    <section className="stats wrap" aria-label="Portfolio in numbers">
      {stats.map(([value, label]) => (
        <div key={label}><em>{value}</em><p>{label}</p></div>
      ))}
    </section>
  )
}
