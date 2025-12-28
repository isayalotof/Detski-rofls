const Snowflakes = () => {
  const snowflakes = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 10 + 10}s`,
    animationDelay: `${Math.random() * 5}s`,
    fontSize: `${Math.random() * 1.5 + 0.8}em`,
    opacity: Math.random() * 0.5 + 0.3
  }))

  return (
    <>
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: flake.opacity
          }}
        >
          ❄
        </div>
      ))}
    </>
  )
}

export default Snowflakes
