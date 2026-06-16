function Hero() {
  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <Particles
        options={{
          particles: {
            number: { value: 80 },
            move: { enable: true, speed: 2 },
            links: {
              enable: true,
              distance: 150,
            },
          },
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "3rem",
        }}
      >
        Hi, I'm Het
      </div>
    </div>
  );
}

export default Hero;
