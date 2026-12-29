'use client';
import LightBloom from "./LightBloom";

export default function PageBackground() {
  return (
    <div className="fixed inset-0 w-screen h-screen -z-10">
      <LightBloom
        variant="shafts"
        direction="bottom"
        background="#0c0c0b"
        baseColor="#2c2b29"
        accentColor="#e6e1d8"
        style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
      />
    </div>
  );
}