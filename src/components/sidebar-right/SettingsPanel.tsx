'use client';

import React from 'react';
import useStore from '@/store/useStore';
import { BlockType } from '@/types/block';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const selector = (state: any) => ({
    selectedNode: state.selectedNode,
    updateNodeData: state.updateNodeData,
});

export default function SettingsPanel() {
    const { selectedNode, updateNodeData } = useStore(selector);

    if (!selectedNode) {
        return (
            <div className="p-4 text-slate-500 text-sm text-center mt-10">
                Select a block to configure settings.
            </div>
        );
    }

    const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateNodeData(selectedNode.id, { label: e.target.value });
    };

    const handleConfigChange = (key: string, value: any) => {
        const currentConfig = selectedNode.data.config || {};
        updateNodeData(selectedNode.id, {
            config: { ...currentConfig, [key]: value },
        });
    };

    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="border-b pb-4 mb-2">
                <h2 className="font-semibold text-lg">Settings</h2>
                <p className="text-xs text-slate-500">ID: {selectedNode.id}</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="label">Label</Label>
                    <Input
                        id="label"
                        value={selectedNode.data.label}
                        onChange={handleLabelChange}
                    />
                </div>

                {/* Dynamic Settings based on Block Type */}
                {selectedNode.data.type === BlockType.AI && (
                    <div className="space-y-2">
                        <Label htmlFor="prompt">System Prompt</Label>
                        <Textarea
                            id="prompt"
                            placeholder="Enter system prompt..."
                            value={selectedNode.data.config?.systemPrompt || ''}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleConfigChange('systemPrompt', e.target.value)}
                            className="min-h-[100px]"
                        />
                        <Label htmlFor="model">Model</Label>
                        <Input
                            id="model"
                            placeholder="gpt-4o-mini"
                            value={selectedNode.data.config?.model || 'gpt-4o-mini'}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleConfigChange('model', e.target.value)}
                        />
                    </div>
                )}

                {selectedNode.data.type === BlockType.INPUT && (
                    <div className="space-y-2">
                        <Label htmlFor="defaultValue">Default Value</Label>
                        <Input
                            id="defaultValue"
                            placeholder="Enter default value..."
                            value={selectedNode.data.config?.defaultValue || ''}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleConfigChange('defaultValue', e.target.value)}
                        />
                    </div>
                )}
            </div>

            <div className="mt-auto pt-4 border-t">
                <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50">
                    Delete Block
                </Button>
            </div>
        </div>
    );
}
