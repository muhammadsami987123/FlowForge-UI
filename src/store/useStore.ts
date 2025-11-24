import { create } from 'zustand';
import {
    Connection,
    Edge,
    EdgeChange,
    Node,
    NodeChange,
    OnNodesChange,
    OnEdgesChange,
    OnConnect,
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
} from '@xyflow/react';

type RFState = {
    nodes: Node[];
    edges: Edge[];
    onNodesChange: OnNodesChange;
    onEdgesChange: OnEdgesChange;
    onConnect: OnConnect;
    addNode: (node: Node) => void;
    onNodeClick: (event: React.MouseEvent, node: Node) => void;
    updateNodeData: (id: string, data: any) => void;
    selectedNode: Node | null;
};

const useStore = create<RFState>((set, get) => ({
    nodes: [
        {
            id: '1',
            type: 'input',
            data: { label: 'Start Node' },
            position: { x: 250, y: 25 },
        },
    ],
    edges: [],
    selectedNode: null,
    onNodesChange: (changes: NodeChange[]) => {
        set({
            nodes: applyNodeChanges(changes, get().nodes),
        });
    },
    onEdgesChange: (changes: EdgeChange[]) => {
        set({
            edges: applyEdgeChanges(changes, get().edges),
        });
    },
    onConnect: (connection: Connection) => {
        set({
            edges: addEdge(connection, get().edges),
        });
    },
    addNode: (node: Node) => {
        set({
            nodes: [...get().nodes, node],
        });
    },
    onNodeClick: (_: React.MouseEvent, node: Node) => {
        set({ selectedNode: node });
    },
    updateNodeData: (id: string, data: any) => {
        set({
            nodes: get().nodes.map((node) => {
                if (node.id === id) {
                    return { ...node, data: { ...node.data, ...data } };
                }
                return node;
            }),
            selectedNode: get().selectedNode && get().selectedNode!.id === id
                ? { ...get().selectedNode!, data: { ...get().selectedNode!.data, ...data } }
                : get().selectedNode,
        });
    },
}));

export default useStore;
