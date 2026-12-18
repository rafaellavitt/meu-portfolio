'use client';
import LightBloom from "./LightBloom";

export default function PageBackground() {
  return (
    <div className="fixed inset-0 w-screen h-screen -z-10">
      <LightBloom
        variant="shafts"
        direction="bottom"
        background="#000000"
        baseColor="#1a3a3e"
        accentColor="#f1f1f1"
        style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
      />
    </div>
  );
}