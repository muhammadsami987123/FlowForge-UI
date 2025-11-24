import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Card } from '@/components/ui/card';
import { BlockType } from '@/types/block';
import { FileText, Brain, Settings, Type, MoreHorizontal } from 'lucide-react';

const ICONS = {
    [BlockType.INPUT]: Type,
    [BlockType.AI]: Brain,
    [BlockType.UTILITY]: Settings,
    [BlockType.OUTPUT]: FileText,
};

const CustomNode = ({ data, selected }: NodeProps) => {
    const Icon = data.type && ICONS[data.type as BlockType] ? ICONS[data.type as BlockType] : Settings;

    return (
        <Card className={`min-w-[200px] border-2 transition-all ${selected ? 'border-blue-500 shadow-md' : 'border-slate-200'}`}>
            <div className="flex items-center justify-between p-2 bg-slate-50 border-b border-slate-100 rounded-t-md">
                <div className="flex items-center gap-2">
                    <div className={`p-1 rounded ${data.type === BlockType.AI ? 'bg-purple-100 text-purple-600' :
                        data.type === BlockType.INPUT ? 'bg-blue-100 text-blue-600' :
                            data.type === BlockType.OUTPUT ? 'bg-green-100 text-green-600' :
                                'bg-slate-100 text-slate-600'
                        }`}>
                        <Icon className="w-3 h-3" />
                    </div>
                    <span className="text-xs font-semibold text-slate-700">{data.label}</span>
                </div>
                <MoreHorizontal className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-600" />
            </div>

            <div className="p-3 bg-white relative min-h-[40px]">
                <p className="text-xs text-slate-500">
                    {data.config && Object.keys(data.config).length > 0 ? 'Configured' : 'No configuration'}
                </p>

                {/* Input Handle */}
                {data.type !== BlockType.INPUT && (
                    <Handle
                        type="target"
                        position={Position.Left}
                        className="w-3 h-3 !bg-slate-400 !border-2 !border-white"
                    />
                )}

                {/* Output Handle */}
                {data.type !== BlockType.OUTPUT && (
                    <Handle
                        type="source"
                        position={Position.Right}
                        className="w-3 h-3 !bg-blue-500 !border-2 !border-white"
                    />
                )}
            </div>
        </Card>
    );
};

export default memo(CustomNode);
