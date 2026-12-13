import { ActivityIndicator, View } from 'react-native';
import { appBrand } from '@/core/brand/app-brand';
import { ThemeScope, useTheme } from '@/core/theme/ThemeProvider';
import { AmbientBackground } from '../ambient';
import { BrandMark } from '../brand-mark';
import { Stack } from '../layout';
import { Text } from '../text';

function Content({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <View accessibilityLabel={label} style={{ flex: 1, backgroundColor: appBrand.ink }}>
      <AmbientBackground variant="login" />
      <Stack flex={1} align="center" justify="center" gap="lg">
        <BrandMark size="xl" glow />
        <Text variant="title" align="center">{theme.institute?.name ?? appBrand.name}</Text>
        <ActivityIndicator color={theme.brandAccent} />
        <Text variant="caption" tone="muted">{label}</Text>
      </Stack>
    </View>
  );
}

/** Loading splash: ink canvas, orange glow, big logo, institute name. Always dark. */
export function BrandSplash({ label }: { label: string }) {
  return <ThemeScope scheme="dark"><Content label={label} /></ThemeScope>;
}
