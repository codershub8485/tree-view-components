import React, { useState, useCallback } from 'react';
import TreeView from './components/TreeView';
import { TreeNodeData } from './types/tree';
import { mockInitialData, simulateLazyLoad } from './utils/mockData';
import { generateId, updateNode, addNode, removeNode, moveNode } from './utils/treeUtils';
import './App.css';

const App: React.FC = () => {
  const [treeData, setTreeData] = useState<TreeNodeData[]>(mockInitialData);

  const findNode = useCallback((nodes: TreeNodeData[], nodeId: string): TreeNodeData | null => {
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
  }, []);

  const handleNodeToggle = useCallback((nodeId: string) => {
    setTreeData(prevData =>
      updateNode(prevData, nodeId, {
        isExpanded: !findNode(prevData, nodeId)?.isExpanded,
      })
    );
  }, [findNode]);

  const handleNodeAdd = useCallback((parentId: string, name: string) => {
    const newNode: TreeNodeData = {
      id: generateId(),
      name,
      hasChildren: false,
    };
    setTreeData(prevData => addNode(prevData, parentId, newNode));
  }, []);

  const handleNodeRemove = useCallback((nodeId: string) => {
    setTreeData(prevData => removeNode(prevData, nodeId));
  }, []);

  const handleNodeEdit = useCallback((nodeId: string, newName: string) => {
    setTreeData(prevData =>
      updateNode(prevData, nodeId, { name: newName })
    );
  }, []);

  const handleNodeDrop = useCallback((
    draggedNodeId: string,
    targetNodeId: string,
    position: 'before' | 'after' | 'inside'
  ) => {
    setTreeData(prevData => moveNode(prevData, draggedNodeId, targetNodeId, position));
  }, []);

  const handleLoadChildren = useCallback(async (nodeId: string): Promise<TreeNodeData[]> => {
    setTreeData(prevData =>
      updateNode(prevData, nodeId, { isLoading: true })
    );

    try {
      const children = await simulateLazyLoad(nodeId);
      setTreeData(prevData =>
        updateNode(prevData, nodeId, {
          children,
          hasChildren: children.length > 0,
          isLoading: false,
        })
      );
      return children;
    } catch (error) {
      console.error('Failed to load children:', error);
      setTreeData(prevData =>
        updateNode(prevData, nodeId, { isLoading: false })
      );
      return [];
    }
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tree View Component</h1>
        <p>A fully functional tree view with drag & drop, lazy loading, and CRUD operations</p>
      </header>
      <main className="App-main">
        <div className="tree-container">
          <TreeView
            data={treeData}
            onNodeToggle={handleNodeToggle}
            onNodeAdd={handleNodeAdd}
            onNodeRemove={handleNodeRemove}
            onNodeEdit={handleNodeEdit}
            onNodeDrop={handleNodeDrop}
            onLoadChildren={handleLoadChildren}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
