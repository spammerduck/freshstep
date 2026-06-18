import { useScrollProgress } from "../hooks/useReveal";

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />;
}