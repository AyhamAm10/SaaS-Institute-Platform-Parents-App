export interface LocationPoint {
  latitude: number;
  longitude: number;
  capturedAt: number;
  accuracy: number;
}

export function mapUrl({ latitude: y, longitude: x }: LocationPoint) {
  const box = [x - 0.006, y - 0.004, x + 0.006, y + 0.004].join(',');
  return 'https://www.openstreetmap.org/export/embed.html?layer=mapnik&bbox=' + box + '&marker=' + y + ',' + x;
}
