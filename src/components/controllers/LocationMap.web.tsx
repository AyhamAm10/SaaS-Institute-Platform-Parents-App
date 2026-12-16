import { mapUrl, type LocationPoint } from '@/core/tracking/map';
import { tracking } from '@/core/strings/tracking';

export function LocationMap({ point }: { point: LocationPoint }) {
  return <iframe title={tracking.child} src={mapUrl(point)} referrerPolicy="no-referrer"
    width="100%" height={260} style={{ border: 0, borderRadius: 16 }} />;
}
