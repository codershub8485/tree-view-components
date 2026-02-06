import { TreeNodeData } from '../types/tree';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const findNode = (nodes: TreeNodeData[], nodeId: string): TreeNodeData | null => {
  for (const node of nodes) {
    if (node.id === nodeId) {
      return node;
    }
    if (node.children) {
      const found = findNode(node.children, nodeId);
      if (found) return found;
    }
  }
  return null;
};

export const findParentNode = (nodes: TreeNodeData[], nodeId: string): TreeNodeData | null => {
  for (const node of nodes) {
    if (node.children) {
      if (node.children.some(child => child.id === nodeId)) {
        return node;
      }
      const found = findParentNode(node.children, nodeId);
      if (found) return found;
    }
  }
  return null;
};

export const updateNode = (nodes: TreeNodeData[], nodeId: string, updates: Partial<TreeNodeData>): TreeNodeData[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, ...updates };
    }
    if (node.children) {
      return {
        ...node,
        children: updateNode(node.children, nodeId, updates),
      };
    }
    return node;
  });
};

export const addNode = (nodes: TreeNodeData[], parentId: string, newNode: TreeNodeData): TreeNodeData[] => {
  return nodes.map((node) => {
    if (node.id === parentId) {
      return {
        ...node,
        children: [...(node.children || []), newNode],
        hasChildren: true,
        isExpanded: true,
      };
    }
    if (node.children) {
      return {
        ...node,
        children: addNode(node.children, parentId, newNode),
      };
    }
    return node;
  });
};

export const removeNode = (nodes: TreeNodeData[], nodeId: string): TreeNodeData[] => {
  return nodes
    .filter((node) => node.id !== nodeId)
    .map((node) => {
      if (node.children) {
        return {
          ...node,
          children: removeNode(node.children, nodeId),
          hasChildren: node.children.length > 1 || (node.children.length === 1 && node.children[0].id !== nodeId),
        };
      }
      return node;
    });
};

export const moveNode = (
  nodes: TreeNodeData[],
  draggedNodeId: string,
  targetNodeId: string,
  position: 'before' | 'after' | 'inside'
): TreeNodeData[] => {
  const draggedNode = findNode(nodes, draggedNodeId);
  if (!draggedNode) return nodes;

  let newNodes = removeNode(nodes, draggedNodeId);

  if (position === 'inside') {
    newNodes = addNode(newNodes, targetNodeId, { ...draggedNode, id: generateId() });
  } else {
    const insertNode = (nodes: TreeNodeData[]): TreeNodeData[] => {
      return nodes.reduce((acc: TreeNodeData[], node, index) => {
        if (node.id === targetNodeId) {
          if (position === 'before') {
            acc.push({ ...draggedNode, id: generateId() });
            acc.push(node);
          } else {
            acc.push(node);
            acc.push({ ...draggedNode, id: generateId() });
          }
        } else if (node.children) {
          acc.push({
            ...node,
            children: insertNode(node.children),
          });
        } else {
          acc.push(node);
        }
        return acc;
      }, []);
    };
    newNodes = insertNode(newNodes);
  }

  return newNodes;
};
