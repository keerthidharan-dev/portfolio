import { useEffect, useState } from "react";

const MatrixRain = () => {
  const [columns, setColumns] = useState<number[]>([]);

  useEffect(() => {
    const cols = Math.floor(window.innerWidth / 20);
    setColumns(Array.from({ length: cols }, (_, i) => i));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {columns.map((col) => (
        <div
          key={col}
          className="absolute text-green-500 font-mono text-sm opacity-30 animate-matrix-fall"
          style={{
            left: `${col * 20}px`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          {Array.from({ length: 20 }, () => 
            String.fromCharCode(0x30A0 + Math.random() * 96)
          ).join("")}
        </div>
      ))}
    </div>
  );
};

export default MatrixRain;
