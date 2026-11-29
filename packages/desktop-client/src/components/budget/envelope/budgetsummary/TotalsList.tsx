import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import { Trans } from 'react-i18next';

import { AlignedText } from '@actual-app/components/aligned-text';
import { Block } from '@actual-app/components/block';
import { styles } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { spacing } from '@actual-app/components/tokens';
import { Tooltip } from '@actual-app/components/tooltip';
import { View } from '@actual-app/components/view';

import { EnvelopeCellValue } from '#components/budget/envelope/EnvelopeBudgetComponents';
import { CellValueText } from '#components/spreadsheet/CellValue';
import { useFormat } from '#hooks/useFormat';
import type { FormatType } from '#hooks/useFormat';
import { envelopeBudget } from '#spreadsheet/bindings';

/**
 * Creates a formatter that displays values with explicit +/- signs.
 * Uses Math.abs to avoid double-negative display (e.g., "--$0.00").
 *
 * @param format - The format function from useFormat hook
 * @param invert - If true, shows '-' for positive and '+' for negative
 */
function makeSignedFormatter(
  format: ReturnType<typeof useFormat>,
  invert = false,
) {
  return (value: number, type?: FormatType) => {
    const v = format(Math.abs(value), type);
    if (value === 0) {
      return v;
    }
    const isPositive = value > 0;
    return invert
      ? isPositive
        ? '-' + v
        : '+' + v
      : isPositive
        ? '+' + v
        : '-' + v;
  };
}

type TotalsListProps = {
  prevMonthName: string;
  isOverview?: boolean;
  isBoard?: boolean;
  style?: CSSProperties;
};

export function TotalsList({
  prevMonthName,
  isOverview = false,
  isBoard = false,
  style,
}: TotalsListProps) {
  const format = useFormat();
  const signedFormatter = makeSignedFormatter(format);
  const invertedSignedFormatter = makeSignedFormatter(format, true);
  const totals = [
    {
      id: 'available',
      label: <Trans>Available funds</Trans>,
      value: (
        <Tooltip
          style={{ ...styles.tooltip, lineHeight: 1.5, padding: '6px 10px' }}
          content={
            <>
              <AlignedText
                left="Income:"
                right={
                  <EnvelopeCellValue
                    binding={envelopeBudget.totalIncome}
                    type="financial"
                  />
                }
              />
              <AlignedText
                left="From Last Month:"
                right={
                  <EnvelopeCellValue
                    binding={envelopeBudget.fromLastMonth}
                    type="financial"
                  />
                }
              />
            </>
          }
          placement="bottom end"
        >
          <EnvelopeCellValue
            binding={envelopeBudget.incomeAvailable}
            type="financial"
          >
            {props => <CellValueText {...props} style={{ fontWeight: 600 }} />}
          </EnvelopeCellValue>
        </Tooltip>
      ),
    },
    {
      id: 'overspent',
      label: <Trans>Overspent in {{ prevMonthName }}</Trans>,
      value: (
        <EnvelopeCellValue
          binding={envelopeBudget.lastMonthOverspent}
          type="financial"
        >
          {props => (
            <CellValueText
              {...props}
              style={{ fontWeight: 600 }}
              formatter={signedFormatter}
            />
          )}
        </EnvelopeCellValue>
      ),
    },
    {
      id: 'budgeted',
      label: <Trans>Budgeted</Trans>,
      value: (
        <EnvelopeCellValue
          binding={envelopeBudget.totalBudgeted}
          type="financial"
        >
          {props => (
            <CellValueText
              {...props}
              style={{ fontWeight: 600 }}
              formatter={signedFormatter}
            />
          )}
        </EnvelopeCellValue>
      ),
    },
    {
      id: 'next-month',
      label: <Trans>For next month</Trans>,
      value: (
        <EnvelopeCellValue
          binding={envelopeBudget.forNextMonth}
          type="financial"
        >
          {props => (
            <CellValueText
              {...props}
              style={{ fontWeight: 600 }}
              formatter={invertedSignedFormatter}
            />
          )}
        </EnvelopeCellValue>
      ),
    },
  ];

  if (isOverview) {
    return (
      <View
        style={{
          display: 'grid',
          gridTemplateColumns: isBoard
            ? 'repeat(2, minmax(0, 1fr))'
            : 'repeat(auto-fit, minmax(min(100%, 110px), 1fr))',
          gap: spacing.sm,
          ...style,
        }}
      >
        {totals.map(({ id, label, value }) => (
          <View
            key={id}
            style={{
              padding: `${spacing.sm}px ${spacing.md}px`,
              backgroundColor: theme.budgetHeaderCurrentMonth,
              border: `1px solid ${theme.tableBorder}`,
              borderRadius: 8,
              gap: spacing.xs,
              minWidth: 0,
              ...(isBoard && {
                backgroundColor: 'transparent',
                border: 0,
                padding: 0,
              }),
            }}
          >
            <Block
              style={{
                fontSize: isBoard ? 12 : 11,
                color: isBoard ? theme.accentSubtleText : theme.pageTextSubdued,
              }}
            >
              {label}
            </Block>
            <Block
              style={{ fontSize: isBoard ? 17 : 15, overflowWrap: 'anywhere' }}
            >
              {value}
            </Block>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        lineHeight: 1.5,
        justifyContent: 'center',
        ...styles.smallText,
        ...style,
      }}
    >
      <View style={{ textAlign: 'right', marginRight: 10, minWidth: 50 }}>
        {totals.map(({ id, value }) => (
          <Fragment key={id}>{value}</Fragment>
        ))}
      </View>
      <View>
        {totals.map(({ id, label }) => (
          <Block key={id}>{label}</Block>
        ))}
      </View>
    </View>
  );
}
