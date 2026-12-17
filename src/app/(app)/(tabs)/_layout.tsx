import { useSharingPrompt } from '@/features/tracking/useSharingPrompt';
import { TabsNavigator } from '@/features/shell/ui/TabsNavigator';

export default function TabsLayout() {
  useSharingPrompt();
  return <TabsNavigator />;
}
