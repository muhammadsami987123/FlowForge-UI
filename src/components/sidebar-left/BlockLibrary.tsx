'use client';

import React from 'react';
import { BlockType, BlockDefinition } from '@/types/block';
import { FileText, Brain, Settings, Upload, Save, Play, Type } from 'lucide-react';
import { Card } from '@/components/ui/card';

const AVAILABLE_BLOCKS: BlockDefinition[] = [
    {
        type: 'textInput',
        label: 'Text Input',
        category: BlockType.INPUT,
        icon: Type,
        defaultData: { label: 'Text Input', type: BlockType.INPUT, config: {} },
    },
    {
        type: 'fileUpload',
        label: 'File Upload',
        category: BlockType.INPUT,
        icon: Upload,
        defaultData: { label: 'File Upload', type: BlockType.INPUT, config: {} },
    },
    {
        type: 'aiPrompt',
        label: 'AI Prompt',
        category: BlockType.AI,
        icon: Brain,
        defaultData: { label: 'AI Prompt', type: BlockType.AI, config: {} },
    },
    {
        type: 'utility',
        label: 'Formatter',
        category: BlockType.UTILITY,
        icon: Settings,
        defaultData: { label: 'Formatter', type: BlockType.UTILITY, config: {} },
    },
    {
        type: 'outputDisplay',
        label: 'Display Output',
        category: BlockType.OUTPUT,
        icon: FileText,
        defaultData: { label: 'Display Output', type: BlockType.OUTPUT, config: {} },
    },
];

export default function BlockLibrary() {
    const onDragStart = (event: React.DragEvent, blockType: string, blockData: any) => {
        event.dataTransfer.setData('application/reactflow', blockType);
        event.dataTransfer.setData('application/blockData', JSON.stringify(blockData));
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <div className="flex flex-col gap-4">
            <h2 className="font-semibold text-lg mb-2">Blocks</h2>
            {Object.values(BlockType).map((category) => (
                <div key={category}>
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">{category}</h3>
                    <div className="grid grid-cols-1 gap-2">
                        {AVAILABLE_BLOCKS.filter((b) => b.category === category).map((block) => (
                            <div
                                key={block.type}
                                onDragStart={(event) => onDragStart(event, block.type, block.defaultData)}
                                draggable
                                className="cursor-grab active:cursor-grabbing"
                            >
                                <Card className="p-3 flex items-center gap-3 hover:bg-slate-100 transition-colors border-slate-200 shadow-sm">
                                    {block.icon && <block.icon className="w-4 h-4 text-slate-600" />}
                                    <span className="text-sm font-medium">{block.label}</span>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
