import { WebView } from 'react-native-webview';
import { mapUrl, type LocationPoint } from '@/core/tracking/map';

export function LocationMap({ point }: { point: LocationPoint }) {
  return <WebView source={{ uri: mapUrl(point) }} incognito
    containerStyle={{ height: 260, flex: 0, borderRadius: 16, overflow: 'hidden' }}
    onShouldStartLoadWithRequest={({ url }) => url.startsWith('https://www.openstreetmap.org/export/embed.html?')}
  />;
}
