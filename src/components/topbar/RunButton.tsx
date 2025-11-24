'use client';

import React, { useState } from 'react';
import { Play, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useStore from '@/store/useStore';
import { executeWorkflow } from '@/lib/workflowEngine';

const selector = (state: any) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export default function RunButton() {
    const { nodes, edges } = useStore(selector);
    const [isRunning, setIsRunning] = useState(false);

    const handleRun = async () => {
        setIsRunning(true);
        try {
            console.log('Starting workflow execution...');
            const results = await executeWorkflow(nodes, edges);
            console.log('Workflow execution finished:', results);
            alert(`Execution Complete!\n\nResults:\n${results.map(r => `${r.nodeId}: ${r.output}`).join('\n')}`);
        } catch (error) {
            console.error('Workflow execution failed:', error);
            alert('Execution Failed');
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <Button
            onClick={handleRun}
            disabled={isRunning}
            className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
        >
            {isRunning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Running...' : 'Run Workflow'}
        </Button>
    );
}
