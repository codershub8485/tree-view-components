import React, { useState, useRef, useEffect } from 'react';
import { TreeNodeProps, TreeNodeData } from '../types/tree';
import { ChevronRight, ChevronDown, Plus, Edit, Trash, Loading, Folder, File } from './Icons';
import ConfirmDialog from './ConfirmDialog';

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAdd,
  onRemove,
  onEdit,
  onDrop,
  onLoadChildren,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.name);
  const [isAdding, setIsAdding] = useState(false);
  const [addValue, setAddValue] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOverPosition, setDragOverPosition] = useState<'before' | 'after' | 'inside' | null>(null);
  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'danger' as 'danger' | 'warning' | 'info',
    onConfirm: () => {},
    onCancel: () => {},
  });
  
  const nodeRef = useRef<HTMLDivElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (isAdding && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [isAdding]);

  const handleToggle = async () => {
    if (!node.isExpanded && node.hasChildren && !node.children?.length) {
      await onLoadChildren(node.id);
    }
    onToggle(node.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(node.name);
  };

  const handleEditSave = () => {
    if (editValue.trim() && editValue !== node.name) {
      onEdit(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
    setEditValue(node.name);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setAddValue('');
  };

  const handleAddSave = () => {
    if (addValue.trim()) {
      onAdd(node.id, addValue.trim());
      setAddValue('');
      setIsAdding(false);
    }
  };

  const handleAddCancel = () => {
    setAddValue('');
    setIsAdding(false);
  };

  const handleRemove = () => {
    setDialogState({
      isOpen: true,
      title: 'Delete Node',
      message: `Are you sure you want to delete "${node.name}" and all its children? This action cannot be undone.`,
      type: 'danger',
      onConfirm: () => {
        onRemove(node.id);
        setDialogState(prev => ({ ...prev, isOpen: false }));
      },
      onCancel: () => setDialogState(prev => ({ ...prev, isOpen: false })),
    });
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', node.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDragOverPosition(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    const rect = nodeRef.current?.getBoundingClientRect();
    if (rect) {
      const y = e.clientY - rect.top;
      const height = rect.height;
      
      if (y < height * 0.25) {
        setDragOverPosition('before');
      } else if (y > height * 0.75) {
        setDragOverPosition('after');
      } else {
        setDragOverPosition('inside');
      }
    }
  };

  const handleDragLeave = () => {
    setDragOverPosition(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const draggedNodeId = e.dataTransfer.getData('text/plain');
    if (draggedNodeId !== node.id && dragOverPosition) {
      onDrop(draggedNodeId, node.id, dragOverPosition);
    }
    setDragOverPosition(null);
  };

  const getExpandIcon = () => {
    if (node.isLoading) {
      return <Loading />;
    }
    if (node.hasChildren || (node.children && node.children.length > 0)) {
      return node.isExpanded ? <ChevronDown /> : <ChevronRight />;
    }
    return <div className="w-4 h-4 rounded-full bg-gray-300" />;
  };

  const getNodeIcon = () => {
    if (node.hasChildren || (node.children && node.children.length > 0)) {
      return <Folder className="w-4 h-4 mr-2 text-blue-500" />;
    }
    return <File className="w-4 h-4 mr-2 text-gray-400" />;
  };

  const getDragOverClass = () => {
    switch (dragOverPosition) {
      case 'before':
        return 'drag-over-before';
      case 'after':
        return 'drag-over-after';
      case 'inside':
        return 'drag-over-inside';
      default:
        return '';
    }
  };

  return (
    <div className="tree-node" style={{ paddingLeft: `${level * 20}px` }}>
      <div
        ref={nodeRef}
        className={`tree-node-content ${isDragging ? 'dragging' : ''} ${getDragOverClass()}`}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <span className="expand-icon" onClick={handleToggle}>
          {getExpandIcon()}
        </span>
        
        {getNodeIcon()}
        
        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEditSave();
              if (e.key === 'Escape') handleEditCancel();
            }}
            className="tree-node-input"
          />
        ) : (
          <span className="tree-node-label" onDoubleClick={handleEdit}>
            {node.name}
          </span>
        )}
        
        <div className="tree-node-actions">
          <button onClick={handleAdd} className="action-btn add-btn" title="Add child">
            <Plus />
          </button>
          <button onClick={handleEdit} className="action-btn edit-btn" title="Edit">
            <Edit />
          </button>
          <button onClick={handleRemove} className="action-btn remove-btn" title="Delete">
            <Trash />
          </button>
        </div>
      </div>
      
      {isAdding && (
        <div className="tree-node-add" style={{ paddingLeft: `${(level + 1) * 20}px` }}>
          <input
            ref={addInputRef}
            type="text"
            value={addValue}
            onChange={(e) => setAddValue(e.target.value)}
            onBlur={handleAddSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSave();
              if (e.key === 'Escape') handleAddCancel();
            }}
            placeholder="Enter node name..."
            className="tree-node-input"
          />
        </div>
      )}
      
      {node.isExpanded && node.children && (
        <div className="tree-node-children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onRemove={onRemove}
              onEdit={onEdit}
              onDrop={onDrop}
              onLoadChildren={onLoadChildren}
            />
          ))}
        </div>
      )}
      
      <ConfirmDialog
        isOpen={dialogState.isOpen}
        title={dialogState.title}
        message={dialogState.message}
        type={dialogState.type}
        onConfirm={dialogState.onConfirm}
        onCancel={dialogState.onCancel}
      />
    </div>
  );
};

export default TreeNode;
