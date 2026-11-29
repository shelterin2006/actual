import { theme } from '@actual-app/components/theme';

export const budgetBoardSummary = {
  backgroundColor: `color-mix(in srgb, ${theme.accentSubtle} 72%, ${theme.background})`,
  borderColor: `color-mix(in srgb, ${theme.accentBorder} 45%, ${theme.border})`,
  borderRadius: 16,
  margin: 0,
};

export const budgetBoardSummaryBody = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
  alignItems: 'center',
  gap: '16px 28px',
  padding: '10px clamp(20px, 3vw, 34px) 22px',
};

export const budgetBoardAmount = {
  fontSize: 'clamp(32px, 4vw, 48px)',
  lineHeight: 1.1,
  letterSpacing: '-0.035em',
  fontWeight: 700,
};
