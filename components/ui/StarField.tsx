// Bintang statis via CSS: tanpa canvas, tanpa loop animasi
const stars = Array.from({ length: 70 }, (_, i) => {
  const x = (i * 61.8) % 100;
  const y = (i * 37 + i * i * 1.7) % 100;
  return `${x.toFixed(1)}vw ${y.toFixed(1)}vh 0 ${i % 7 ? 0 : 0.5}px rgba(220,235,255,${(0.25 + (i % 5) * 0.12).toFixed(2)})`;
}).join(",");

export default function StarField() {
  return (
    <div
      aria-hidden="true"
      className="absolute left-0 top-0 h-[2px] w-[2px] rounded-full"
      style={{ boxShadow: stars }}
    />
  );
}
