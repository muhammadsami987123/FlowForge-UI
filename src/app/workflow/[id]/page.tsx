import { UserButton } from "@clerk/nextjs";
import FlowCanvas from "@/components/canvas/FlowCanvas";
import BlockLibrary from "@/components/sidebar-left/BlockLibrary";
import SettingsPanel from "@/components/sidebar-right/SettingsPanel";
import RunButton from "@/components/topbar/RunButton";

export default async function WorkflowEditor({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <div className="h-screen flex flex-col">
            <header className="flex items-center justify-between px-4 py-2 border-b bg-white">
                <h1 className="font-bold">Workflow: {id}</h1>
                <div className="flex items-center gap-4">
                    <RunButton />
                    <UserButton />
                </div>
            </header>
            <div className="flex-1 flex">
                <aside className="w-64 border-r bg-slate-50 p-4 overflow-y-auto">
                    <BlockLibrary />
                </aside>
                <main className="flex-1 bg-slate-100 relative">
                    <FlowCanvas />
                </main>
                <aside className="w-80 border-l bg-slate-50 p-4 overflow-y-auto bg-white">
                    <SettingsPanel />
                </aside>
            </div>
        </div>
    );
}
