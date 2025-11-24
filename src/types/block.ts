export enum BlockType {
    INPUT = 'input',
    AI = 'ai',
    UTILITY = 'utility',
    OUTPUT = 'output',
}

export interface BlockData {
    label: string;
    type: BlockType;
    config: Record<string, any>;
    inputType?: string;
    outputType?: string;
}

export interface BlockDefinition {
    type: string;
    label: string;
    category: BlockType;
    icon?: React.ComponentType<any>;
    defaultData: BlockData;
}
