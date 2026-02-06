import { TreeNodeData } from '../types/tree';
import { generateId } from './treeUtils';

export const mockInitialData: TreeNodeData[] = [
  {
    id: '1',
    name: 'Root Folder',
    isExpanded: false,
    hasChildren: true,
    children: [
      {
        id: '2',
        name: 'Documents',
        isExpanded: false,
        hasChildren: true,
        children: [
          {
            id: '3',
            name: 'Report.pdf',
            hasChildren: false,
          },
          {
            id: '4',
            name: 'Presentation.pptx',
            hasChildren: false,
          },
        ],
      },
      {
        id: '5',
        name: 'Images',
        isExpanded: false,
        hasChildren: true,
        children: [
          {
            id: '6',
            name: 'vacation.jpg',
            hasChildren: false,
          },
        ],
      },
      {
        id: '7',
        name: 'Projects',
        isExpanded: false,
        hasChildren: true,
        children: [],
      },
    ],
  },
  {
    id: '8',
    name: 'Archive',
    isExpanded: false,
    hasChildren: true,
    children: [],
  },
];

export const simulateLazyLoad = async (nodeId: string): Promise<TreeNodeData[]> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockChildren: { [key: string]: TreeNodeData[] } = {
    '7': [
      { id: generateId(), name: 'Project Alpha', hasChildren: false },
      { id: generateId(), name: 'Project Beta', hasChildren: false },
      { id: generateId(), name: 'Project Gamma', hasChildren: true, children: [] },
    ],
    '8': [
      { id: generateId(), name: '2023 Backup', hasChildren: false },
      { id: generateId(), name: '2022 Backup', hasChildren: false },
    ],
  };

  return mockChildren[nodeId] || [
    { id: generateId(), name: `Lazy Loaded Child ${Math.random()}`, hasChildren: false },
  ];
};
