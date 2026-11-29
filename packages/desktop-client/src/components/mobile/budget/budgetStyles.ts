import type { CSSProperties } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';

export const groupPanelStyle = {
  margin: 0,
  overflow: 'hidden',
  border: `1px solid ${theme.border}`,
  borderRadius: radius.card,
  backgroundColor: theme.cardBackground,
} satisfies CSSProperties;

export const metricLayoutStyle = {
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(0, 1fr)',
  gap: spacing.sm,
} satisfies CSSProperties;

export const metricLabelStyle = {
  color: theme.pageTextLight,
  fontSize: 12,
  fontWeight: 500,
  overflowWrap: 'anywhere',
} satisfies CSSProperties;
