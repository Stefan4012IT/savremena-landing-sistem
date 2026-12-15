const snowflakes = Array.from({ length: 58 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 101}%`,
  size: `${4 + ((index * 11) % 9)}px`,
  duration: `${8 + ((index * 7) % 11)}s`,
  delay: `${-((index * 13) % 18)}s`,
  drift: `${((index * 19) % 56) - 28}px`,
  swayRight: `${10 + ((index * 5) % 24)}px`,
  swayLeft: `${-(10 + ((index * 5) % 24))}px`,
  opacity: 0.34 + ((index * 17) % 48) / 100,
}))

export function SnowOverlay() {
  return (
    <div className="novogodisnja-akcija-sos-sg-snow" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="novogodisnja-akcija-sos-sg-snow__flake"
          style={{
            '--snow-left': flake.left,
            '--snow-size': flake.size,
            '--snow-duration': flake.duration,
            '--snow-delay': flake.delay,
            '--snow-drift': flake.drift,
            '--snow-sway-right': flake.swayRight,
            '--snow-sway-left': flake.swayLeft,
            '--snow-opacity': flake.opacity,
          }}
        />
      ))}
    </div>
  )
}
