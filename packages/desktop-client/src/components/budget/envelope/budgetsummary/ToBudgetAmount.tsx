import React from 'react';
import type { CSSProperties, MouseEventHandler } from 'react';
import { useTranslation } from 'react-i18next';

import { Block } from '@actual-app/components/block';
import { Button } from '@actual-app/components/button';
import { SvgArrowButtonDown1 } from '@actual-app/components/icons/v2';
import { styles } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { Tooltip } from '@actual-app/components/tooltip';
import { View } from '@actual-app/components/view';
import { css } from '@emotion/css';

import {
  useEnvelopeSheetName,
  useEnvelopeSheetValue,
} from '#components/budget/envelope/EnvelopeBudgetComponents';
import { FinancialText } from '#components/FinancialText';
import { PrivacyFilter } from '#components/PrivacyFilter';
import { useFormat } from '#hooks/useFormat';
import { envelopeBudget } from '#spreadsheet/bindings';

import { TotalsList } from './TotalsList';

type ToBudgetAmountProps = {
  prevMonthName: string;
  style?: CSSProperties;
  amountStyle?: CSSProperties;
  onClick?: () => void;
  onContextMenu?: MouseEventHandler;
  isTotalsListTooltipDisabled?: boolean;
};

export function ToBudgetAmount({
  prevMonthName,
  style,
  amountStyle,
  onClick,
  isTotalsListTooltipDisabled = false,
  onContextMenu,
}: ToBudgetAmountProps) {
  const { t } = useTranslation();
  const sheetName = useEnvelopeSheetName(envelopeBudget.toBudget);
  const sheetValue = useEnvelopeSheetValue({
    name: envelopeBudget.toBudget,
    value: 0,
  });
  const format = useFormat();
  const availableValue = sheetValue;
  if (typeof availableValue !== 'number' && availableValue !== null) {
    throw new Error(
      'Expected availableValue to be a number but got ' + availableValue,
    );
  }
  const num = availableValue ?? 0;
  const isNegative = num < 0;
  const isPositive = num > 0;
  const amountColor = isPositive
    ? theme.toBudgetPositive
    : isNegative
      ? theme.toBudgetNegative
      : theme.toBudgetZero;
  const amount = <FinancialText>{format(num, 'financial')}</FinancialText>;
  const valueStyle = {
    ...styles.veryLargeText,
    fontWeight: 400,
    color: amountColor,
    userSelect: 'none',
    marginBottom: -1,
    ...amountStyle,
  };

  return (
    <View style={{ alignItems: 'center', ...style }}>
      <Block>{isNegative ? t('Overbudgeted:') : t('To Budget:')}</Block>
      <View onContextMenu={onContextMenu}>
        <Tooltip
          content={
            <TotalsList
              prevMonthName={prevMonthName}
              style={{
                padding: 7,
              }}
            />
          }
          placement="bottom"
          offset={3}
          triggerProps={{ isDisabled: isTotalsListTooltipDisabled }}
        >
          <PrivacyFilter
            style={{
              textAlign: 'center',
            }}
          >
            {onClick ? (
              <Button
                variant="bare"
                data-cellname={sheetName}
                onPress={onClick}
                className={css({
                  ...valueStyle,
                  gap: 8,
                  padding: '2px 4px',
                  marginInline: -4,
                  cursor: 'pointer',
                })}
              >
                {amount}
                <SvgArrowButtonDown1 width={12} height={12} aria-hidden />
              </Button>
            ) : (
              <Block data-cellname={sheetName} className={css(valueStyle)}>
                {amount}
              </Block>
            )}
          </PrivacyFilter>
        </Tooltip>
      </View>
    </View>
  );
}
