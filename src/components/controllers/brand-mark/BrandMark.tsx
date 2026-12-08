import { Image, View } from 'react-native';
import { useState } from 'react';
import { BRAND } from '@/core/brand';
import { channel } from 'expo-updates';
import { BRAND_LOGO, INSTITUTES_LOGO } from '@/core/brand/logo';
import { radius } from '@/core/theme/metrics';
import { useTheme } from '@/core/theme/ThemeProvider';

const SIZE = { sm: 40, lg: 96, xl: 128 } as const;

interface Props {
  size?: keyof typeof SIZE;
  /** Orange glow under the mark (login, splash). */
  glow?: boolean;
}

/** The institute logo in a rounded square (radius ~ 35% of its size; 14 at 40px). */
export function BrandMark({ size = 'sm', glow }: Props) {
  const theme = useTheme();
  const [failedLogo, setFailedLogo] = useState<string | null>(null);
  const logo = theme.institute?.logoUrl;
  const remoteLogo = logo?.startsWith('https://') && logo !== failedLogo ? logo : null;
  const source = remoteLogo ? { uri: remoteLogo } : channel === 'institutes' ? INSTITUTES_LOGO : BRAND_LOGO;
  const px = SIZE[size];
  const r = size === 'sm' ? radius.md : Math.round(px * 0.3);
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={theme.institute?.name ?? (channel === 'institutes' ? 'شعار تطبيق الأهل والطلاب' : BRAND.logoLabel)}
      style={{ width: px, height: px, borderRadius: r, boxShadow: glow ? theme.brandGlow : theme.elev1 }}
    >
      <Image source={source} onError={() => setFailedLogo(logo ?? null)} style={{ width: px, height: px, borderRadius: r }} resizeMode={remoteLogo ? 'contain' : 'cover'} />
    </View>
  );
}
