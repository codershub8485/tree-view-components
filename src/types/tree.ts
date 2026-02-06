export interface TreeNodeData {
  id: string;
  name: string;
  children?: TreeNodeData[];
  isExpanded?: boolean;
  hasChildren?: boolean;
  isLoading?: boolean;
  level?: number;
  parentId?: string;
}

export interface TreeNodeProps {
  node: TreeNodeData;
  level: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string, name: string) => void;
  onRemove: (nodeId: string) => void;
  onEdit: (nodeId: string, newName: string) => void;
  onDrop: (draggedNodeId: string, targetNodeId: string, position: 'before' | 'after' | 'inside') => void;
  onLoadChildren: (nodeId: string) => Promise<TreeNodeData[]>;
}

export interface TreeViewProps {
  data: TreeNodeData[];
  onNodeToggle: (nodeId: string) => void;
  onNodeAdd: (parentId: string, name: string) => void;
  onNodeRemove: (nodeId: string) => void;
  onNodeEdit: (nodeId: string, newName: string) => void;
  onNodeDrop: (draggedNodeId: string, targetNodeId: string, position: 'before' | 'after' | 'inside') => void;
  onLoadChildren: (nodeId: string) => Promise<TreeNodeData[]>;
}
