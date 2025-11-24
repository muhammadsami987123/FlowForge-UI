import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-white">
      <h1 className="text-6xl font-bold mb-4 animate-in fade-in zoom-in duration-1000">FlowForge UI</h1>
      <p className="text-xl text-slate-400 mb-8 animate-in slide-in-from-bottom-4 duration-1000 delay-200">Visual Workflow Builder for AI Pipelines</p>
      <Link href="/dashboard">
        <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white animate-in fade-in duration-1000 delay-500">
          Get Started
        </Button>
      </Link>
    </div>
  );
}
