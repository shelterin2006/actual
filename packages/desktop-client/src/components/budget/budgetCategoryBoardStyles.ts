import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';
import { css } from '@emotion/css';

const border = `1px solid color-mix(in srgb, ${theme.border} 70%, transparent)`;

export const budgetBoardGrid = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))',
  alignItems: 'start',
  gap: spacing.lg,
  paddingBottom: spacing.xl,
});

export const budgetBoardGroup = css({
  position: 'relative',
  border,
  borderRadius: radius.card,
  color: theme.pageText,
  backgroundColor: `color-mix(in srgb, ${theme.background} 55%, ${theme.pageBackground})`,
  minWidth: 0,
});

export const budgetBoardGroupHeader = {
  height: 'auto',
  flex: 'none',
  padding: spacing.lg,
  margin: 0,
};

export const budgetBoardGroupBody = {
  flexDirection: 'column',
  gap: spacing.xs,
} as const;

export const budgetBoardCategory = {
  height: 'auto',
  flex: 'none',
  margin: 0,
  marginInline: spacing.lg,
  padding: `${spacing.md}px 0`,
  borderTop: border,
};

export const budgetBoardCategoryBody = {
  flex: 1,
  flexDirection: 'column',
  gap: spacing.xs,
} as const;

export const budgetBoardFooter = css({
  gridColumn: '1 / -1',
  justifySelf: 'start',
});
