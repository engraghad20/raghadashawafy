import { WorkspaceProvider } from '@/workspace/WorkspaceContext';
import WorkspaceLayout from '@/workspace/WorkspaceLayout';

const Index = () => (
  <WorkspaceProvider>
    <WorkspaceLayout />
  </WorkspaceProvider>
);

export default Index;
