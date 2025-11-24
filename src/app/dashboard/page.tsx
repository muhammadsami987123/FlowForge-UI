import { UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                <UserButton afterSignOutUrl="/" />
            </header>

            <main className="p-8 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Recent Workflows</h2>
                    <Link href="/workflow/new">
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Create New
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Placeholder for recent workflows */}
                    <Link href="/workflow/new">
                        <Card className="border-dashed border-2 border-slate-300 dark:border-slate-700 bg-transparent shadow-none hover:border-slate-400 transition-colors cursor-pointer flex items-center justify-center h-48">
                            <CardContent className="flex flex-col items-center justify-center text-slate-500 pt-6">
                                <Plus className="w-8 h-8 mb-2" />
                                <p>Create New Workflow</p>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </main>
        </div>
    );
}
