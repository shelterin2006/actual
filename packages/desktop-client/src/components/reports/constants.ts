import type { CSSProperties } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { radius, spacing, tokens } from '@actual-app/components/tokens';

export const NON_DRAGGABLE_AREA_CLASS_NAME = 'non-draggable-area';

export const reportSurfaceStyle = {
  backgroundColor: theme.tableBackground,
  border: `1px solid ${theme.tableBorder}`,
  borderRadius: radius.sheet,
};

export const reportPageInset: CSSProperties = {
  marginInline: spacing.md,
  [`@media (min-width: ${tokens.breakpoint_small})`]: {
    marginInline: spacing.xl,
  },
};

export const reportPanelStyle: CSSProperties = {
  ...reportSurfaceStyle,
  ...reportPageInset,
  marginBottom: spacing.lg,
};
