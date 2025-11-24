'use client';

import React from 'react';
import { ReactFlow, Background, Controls, MiniMap, Panel } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import useStore from '@/store/useStore';
import CustomNode from './nodes/CustomNode';

const nodeTypes = {
    custom: CustomNode,
};

const selector = (state: any) => ({
    nodes: state.nodes,
    edges: state.edges,
    onNodesChange: state.onNodesChange,
    onEdgesChange: state.onEdgesChange,
    onConnect: state.onConnect,
    addNode: state.addNode,
    onNodeClick: state.onNodeClick,
});

export default function FlowCanvas() {
    const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, onNodeClick } = useStore(selector);

    const onDragOver = React.useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = React.useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            const blockDataString = event.dataTransfer.getData('application/blockData');

            if (typeof type === 'undefined' || !type) {
                return;
            }

            const position = {
                x: event.clientX - 200, // Adjust for sidebar width
                y: event.clientY - 60,  // Adjust for header height
            };

            const newNode = {
                id: `${type}-${Date.now()}`,
                type: 'custom',
                position,
                data: blockDataString ? JSON.parse(blockDataString) : { label: `${type} node` },
            };

            addNode(newNode);
        },
        [addNode]
    );

    return (
        <div className="w-full h-full">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onNodeClick={onNodeClick}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background />
                <Controls />
                <MiniMap />
                <Panel position="top-right">
                    <div className="bg-white p-2 rounded shadow-sm text-xs text-slate-500">
                        FlowForge Canvas
                    </div>
                </Panel>
            </ReactFlow>
        </div>
    );
}
