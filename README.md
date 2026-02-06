# Tree View Component

A fully functional, modern Tree View component built with React and TypeScript.

## Features

### Core Functionality
- ✅ **Expand/Collapse Nodes** - Click arrow icons to toggle node expansion
- ✅ **Add New Node** - Add child nodes with inline input
- ✅ **Remove Node** - Delete nodes with custom confirmation dialog
- ✅ **Edit Node Name** - Double-click or edit icon for inline editing
- ✅ **Drag & Drop** - Reorder nodes with visual feedback
- ✅ **Lazy Loading** - Async loading with loading indicators

### Modern UI Features
- 🎨 **Modern Design** - Glassmorphism effects with gradient backgrounds
- 🎯 **Custom Icons** - Professional SVG icons instead of emoji
- 🎭 **Smooth Animations** - Cubic-bezier transitions and micro-interactions
- 📱 **Responsive Design** - Mobile-friendly layout
- 🎪 **Custom Dialog** - Beautiful confirmation modal instead of browser alerts

### Technical Implementation
- ⚛️ **React + TypeScript** - Type-safe component development
- 🏗️ **Component Architecture** - Clean separation of concerns
- 🔄 **State Management** - Immutable updates with utility functions
- 🎨 **CSS-in-JS Ready** - Modern styling approach
- 📦 **Minimal Dependencies** - Only React and TypeScript required

## Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Serve Production Build
```bash
npm install -g serve
serve -s build
```

## Project Structure

```
src/
├── components/
│   ├── TreeNode.tsx      # Individual tree node component
│   ├── TreeView.tsx      # Main tree view container
│   ├── ConfirmDialog.tsx  # Custom confirmation modal
│   └── Icons.tsx         # SVG icon components
├── types/
│   └── tree.ts          # TypeScript interfaces
├── utils/
│   ├── treeUtils.ts      # Tree manipulation utilities
│   └── mockData.ts      # Mock data and lazy loading
├── App.tsx              # Main application component
└── App.css              # Modern styling with animations
```

## Usage

```tsx
import TreeView from './components/TreeView';
import { TreeNodeData } from './types/tree';

const App = () => {
  const [treeData, setTreeData] = useState<TreeNodeData[]>(initialData);

  return (
    <TreeView
      data={treeData}
      onNodeToggle={handleToggle}
      onNodeAdd={handleAdd}
      onNodeRemove={handleRemove}
      onNodeEdit={handleEdit}
      onNodeDrop={handleDrop}
      onLoadChildren={handleLoadChildren}
    />
  );
};
```

## Props

### TreeViewProps
- `data: TreeNodeData[]` - Tree data structure
- `onNodeToggle: (nodeId: string) => void` - Handle expand/collapse
- `onNodeAdd: (parentId: string, name: string) => void` - Handle node addition
- `onNodeRemove: (nodeId: string) => void` - Handle node deletion
- `onNodeEdit: (nodeId: string, newName: string) => void` - Handle node editing
- `onNodeDrop: (draggedNodeId: string, targetNodeId: string, position: 'before' | 'after' | 'inside') => void` - Handle drag & drop
- `onLoadChildren: (nodeId: string) => Promise<TreeNodeData[]>` - Handle lazy loading

### TreeNodeData Interface
```typescript
interface TreeNodeData {
  id: string;
  name: string;
  children?: TreeNodeData[];
  isExpanded?: boolean;
  hasChildren?: boolean;
  isLoading?: boolean;
  level?: number;
  parentId?: string;
}
```

## Deployment

The build folder contains a production-ready build that can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your repository and set the build directory to `build`
- **GitHub Pages**: Use `gh-pages` branch deployment
- **AWS S3**: Upload the `build` folder contents

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this component in your projects!
