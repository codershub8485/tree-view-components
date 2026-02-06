import React from 'react';
import TreeNode from './TreeNode';
import { TreeViewProps, TreeNodeData } from '../types/tree';

const TreeView: React.FC<TreeViewProps> = ({
  data,
  onNodeToggle,
  onNodeAdd,
  onNodeRemove,
  onNodeEdit,
  onNodeDrop,
  onLoadChildren,
}) => {
  return (
    <div className="tree-view">
      {data.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          level={0}
          onToggle={onNodeToggle}
          onAdd={onNodeAdd}
          onRemove={onNodeRemove}
          onEdit={onNodeEdit}
          onDrop={onNodeDrop}
          onLoadChildren={onLoadChildren}
        />
      ))}
    </div>
  );
};

export default TreeView;
