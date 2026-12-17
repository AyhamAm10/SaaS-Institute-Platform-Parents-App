import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Text } from '@/components/controllers';
import { LocationMap } from '@/components/controllers/LocationMap';
import { api } from '@/core/api/client';
import type { LocationPoint } from '@/core/tracking/map';
import { tracking as labels } from '@/core/strings/tracking';

interface Props { id: number; onDisabled: () => void }

export function ChildLocation({ id, onDisabled }: Props) {
  const [open, setOpen] = useState(false);
  return <>
    <Button label={open ? labels.hide : labels.show} onPress={() => setOpen(!open)} />
    {open ? <ChildMap id={id} onDisabled={onDisabled} /> : null}
  </>;
}

function ChildMap({ id, onDisabled }: Props) {
  const query = useQuery<{ enabled: boolean; point: LocationPoint | null }>({
    queryKey: ['tracking', 'student', id], gcTime: 0, staleTime: 0, retry: false,
    refetchInterval: q => q.state.data?.enabled && !q.state.error ? 60000 : false,
    queryFn: async ({ signal }) => {
      const { data } = await api.get<{ enabled: boolean; point: LocationPoint | null }>(
        '/tracking/students/' + id, { signal },
      );
      if (!data.enabled && !signal.aborted) onDisabled();
      return data;
    },
  });
  if (query.isError) return <Button label={labels.retry} onPress={() => void query.refetch()} />;
  if (!query.data?.enabled) return null;
  const point = query.data.point;
  if (!point) return <Text tone="muted">{labels.empty}</Text>;
  return <>
    <LocationMap point={point} />
    <Text variant="caption" tone="muted">
      {Date.now() - point.capturedAt > 180000 ? labels.stale : labels.updated} {new Date(point.capturedAt).toLocaleString('ar')} · {labels.accuracy} ±{Math.ceil(point.accuracy)} م
    </Text>
  </>;
}
