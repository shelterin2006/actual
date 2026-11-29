import { useContext } from 'react';
import type { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { theme } from '@actual-app/components/theme';
import { css } from '@emotion/css';

import { usePrivacyMode } from '#hooks/usePrivacyMode';
import { useSheetValue } from '#hooks/useSheetValue';
import { envelopeBudget, trackingBudget } from '#spreadsheet/bindings';

import { MonthsContext } from './MonthsContext';
import { RenderMonths } from './RenderMonths';

type BudgetBoardMonthProps = {
  isIncome?: boolean;
  isGroup?: boolean;
  categoryId?: string;
  children: (period: { month: string }) => ReactNode;
};

export function BudgetBoardMonth({
  isIncome = false,
  isGroup = false,
  categoryId,
  children,
}: BudgetBoardMonthProps) {
  const { type } = useContext(MonthsContext);
  const isTracking = type === 'tracking';

  return (
    <div className={amountsStyle}>
      <div className={labelsStyle}>
        {(!isIncome || isTracking) && (
          <span>
            <Trans>Budgeted</Trans>
          </span>
        )}
        <span>{isIncome ? <Trans>Received</Trans> : <Trans>Spent</Trans>}</span>
        {!isIncome && (
          <span>
            {isGroup ? <Trans>Group balance</Trans> : <Trans>Left</Trans>}
          </span>
        )}
      </div>
      <RenderMonths style={{ border: 0 }}>
        {period => (
          <>
            {children(period)}
            {categoryId &&
              !isIncome &&
              (isTracking ? (
                <TrackingSpendingBar id={categoryId} />
              ) : (
                <EnvelopeSpendingBar id={categoryId} />
              ))}
          </>
        )}
      </RenderMonths>
    </div>
  );
}

function EnvelopeSpendingBar({ id }: { id: string }) {
  const spent = useSheetValue<'envelope-budget', 'sum-amount'>(
    envelopeBudget.catSumAmount(id),
  );
  const balance = useSheetValue<'envelope-budget', 'leftover'>(
    envelopeBudget.catBalance(id),
  );
  return <SpendingBar spent={spent} balance={balance} />;
}

function TrackingSpendingBar({ id }: { id: string }) {
  const spent = useSheetValue<'tracking-budget', 'sum-amount'>(
    trackingBudget.catSumAmount(id),
  );
  const balance = useSheetValue<'tracking-budget', 'leftover'>(
    trackingBudget.catBalance(id),
  );
  return <SpendingBar spent={spent} balance={balance} />;
}

function SpendingBar({
  spent,
  balance,
}: {
  spent: number | null;
  balance: number | null;
}) {
  const { t } = useTranslation();
  const isPrivacyMode = usePrivacyMode();

  // The balance includes carryover as well as the current month's allocation.
  const used = Math.max(0, -(spent ?? 0));
  const available = (balance ?? 0) + used;
  const visible =
    !isPrivacyMode &&
    spent !== null &&
    balance !== null &&
    (available > 0 || used > 0);
  const fraction = available <= 0 ? 1 : Math.min(used / available, 1);

  // Keep each card's height stable as its sheet values load, so the budget
  // can restore its previous scroll position when returning from activity.
  return (
    <progress
      className={progressStyle}
      data-overspent={visible && balance < 0 ? '' : undefined}
      data-empty={visible ? undefined : ''}
      value={visible ? fraction : 0}
      aria-hidden={!visible || undefined}
      aria-label={t('Share of available funds spent')}
    />
  );
}

const labelsStyle = css({
  display: 'flex',
  color: theme.pageTextLight,
  fontSize: 11,
  lineHeight: 1.35,
  textAlign: 'right',
  '& > span': {
    flex: '1 1 0',
    minWidth: 0,
    paddingInline: 5,
    overflowWrap: 'anywhere',
  },
  '& > span:last-child': { paddingInlineEnd: 10 },
});

const amountsStyle = css({
  minWidth: 0,
  '& > div:nth-child(2) > div:first-child': {
    backgroundColor: 'transparent',
    minHeight: 26,
  },
  '& [data-testid="budget"], & [data-testid="budget"] > div, & [data-testid="spent"], & [data-testid="budgeted"], & [data-testid="received"], & [data-testid="balance"]':
    {
      border: 0,
      backgroundColor: 'transparent',
    },
  '& [data-testid="budget"]': {
    minWidth: 0,
  },
  '& [data-testid="budget"][role="button"]': { cursor: 'pointer' },
  '& [data-testid="category-month-spent"]': {
    cursor: 'pointer',
    '&:hover': { color: theme.pageTextLink },
  },
});

const progressStyle = css({
  appearance: 'none',
  width: '100%',
  height: 4,
  marginTop: 5,
  border: 0,
  borderRadius: 4,
  overflow: 'hidden',
  backgroundColor: theme.accentSubtle,
  color: theme.accent,
  '::-webkit-progress-bar': { backgroundColor: theme.accentSubtle },
  '::-webkit-progress-value': { backgroundColor: 'currentColor' },
  '::-moz-progress-bar': { backgroundColor: 'currentColor' },
  '&[data-empty]': { visibility: 'hidden' },
  '&[data-overspent]': { color: theme.budgetNumberNegative },
});
