import { Edge, Node } from '@xyflow/react';
import { BlockType } from '@/types/block';

interface ExecutionResult {
    nodeId: string;
    output: any;
    status: 'success' | 'error';
    error?: string;
}

export async function executeWorkflow(nodes: Node[], edges: Edge[]): Promise<ExecutionResult[]> {
    const results: ExecutionResult[] = [];
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const edgeMap = new Map<string, string[]>(); // sourceId -> targetIds

    edges.forEach((edge) => {
        if (!edgeMap.has(edge.source)) {
            edgeMap.set(edge.source, []);
        }
        edgeMap.get(edge.source)?.push(edge.target);
    });

    // Find start nodes (nodes with no incoming edges, or specifically Input nodes)
    // For simplicity, we'll start with nodes that have no incoming edges
    const incomingEdges = new Set(edges.map((e) => e.target));
    const startNodes = nodes.filter((n) => !incomingEdges.has(n.id));

    const queue = [...startNodes];
    const visited = new Set<string>();

    while (queue.length > 0) {
        const currentNode = queue.shift()!;
        if (visited.has(currentNode.id)) continue;

        try {
            const result = await executeNode(currentNode, results);
            results.push(result);
            visited.add(currentNode.id);

            const nextNodeIds = edgeMap.get(currentNode.id) || [];
            nextNodeIds.forEach((id) => {
                const nextNode = nodeMap.get(id);
                if (nextNode) {
                    queue.push(nextNode);
                }
            });
        } catch (error: any) {
            results.push({
                nodeId: currentNode.id,
                output: null,
                status: 'error',
                error: error.message,
            });
            // Stop execution on error? Or continue parallel branches?
            // For now, we'll stop this branch.
        }
    }

    return results;
}

async function executeNode(node: Node, previousResults: ExecutionResult[]): Promise<ExecutionResult> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    let output: any = null;

    switch (node.data.type) {
        case BlockType.INPUT:
            output = node.data.config?.defaultValue || 'Default Input';
            break;

        case BlockType.AI:
            // Simulate AI response
            const prompt = node.data.config?.systemPrompt || 'No prompt';
            output = `[AI Response to: "${prompt}"] This is a simulated AI response.`;
            break;

        case BlockType.UTILITY:
            output = 'Processed Data';
            break;

        case BlockType.OUTPUT:
            // Output block just passes through or logs
            output = 'Workflow Completed';
            break;

        default:
            output = 'Unknown Block';
    }

    return {
        nodeId: node.id,
        output,
        status: 'success',
    };
}
