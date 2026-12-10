const FLAKES = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  x: `${(index * 41 + 4) % 100}%`,
  delay: `${(index * 0.41) % 8}s`,
  duration: `${7.5 + (index % 6) * 0.8}s`,
  size: `${3 + (index % 4)}px`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 9) * 3)}px`,
}))

export function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="flake"
          style={{
            ['--x' as string]: flake.x,
            ['--delay' as string]: flake.delay,
            ['--dur' as string]: flake.duration,
            ['--s' as string]: flake.size,
            ['--drift' as string]: flake.drift,
          }}
        />
      ))}
    </div>
  )
}
