import { useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import {
  SvgCheveronLeft,
  SvgCheveronRight,
} from '@actual-app/components/icons/v1';
import { SvgCalendar } from '@actual-app/components/icons/v2';
import { MonthPickerPanel } from '@actual-app/components/month-picker';
import { Popover } from '@actual-app/components/popover';
import { theme } from '@actual-app/components/theme';
import { radius } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';
import * as monthUtils from '@actual-app/core/shared/months';

import { useLanguage, useLocale } from '#hooks/useLocale';

import type { MonthBounds } from './MonthsContext';

type BudgetMonthNavigationProps = {
  month: string;
  monthBounds: MonthBounds;
  onMonthSelect: (month: string) => void;
};

const stepStyle = {
  padding: 7,
  minWidth: 32,
  minHeight: 32,
};

export function BudgetMonthNavigation({
  month,
  monthBounds,
  onMonthSelect,
}: BudgetMonthNavigationProps) {
  const { t } = useTranslation();
  const locale = useLocale();
  const language = useLanguage();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const previous = t('Previous month');
  const next = t('Next month');
  const currentMonth = monthUtils.currentMonth();
  const monthLabel = new Intl.DateTimeFormat(locale.code, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        padding: 3,
        border: `1px solid ${theme.border}`,
        backgroundColor: theme.background,
        borderRadius: radius.control,
      }}
    >
      <Button
        variant="bare"
        aria-label={previous}
        isDisabled={month <= monthBounds.start}
        style={stepStyle}
        onPress={() => onMonthSelect(monthUtils.prevMonth(month))}
      >
        <SvgCheveronLeft width={16} height={16} aria-hidden />
      </Button>
      <Button
        ref={triggerRef}
        variant="bare"
        data-testid="selected-budget-month"
        data-month={month}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(!isOpen)}
        style={{ padding: '7px 8px', gap: 8, fontWeight: 650, minHeight: 32 }}
      >
        <SvgCalendar width={15} height={15} aria-hidden />
        {monthLabel}
      </Button>
      <Button
        variant="bare"
        aria-label={next}
        isDisabled={month >= monthBounds.end}
        style={stepStyle}
        onPress={() => onMonthSelect(monthUtils.nextMonth(month))}
      >
        <SvgCheveronRight width={16} height={16} aria-hidden />
      </Button>
      <Popover triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
        <MonthPickerPanel
          value={month}
          minDate={monthBounds.start}
          maxDate={monthBounds.end}
          locale={language}
          labels={{ previous: t('Previous year'), next: t('Next year') }}
          onSelect={value => {
            onMonthSelect(value);
            setIsOpen(false);
          }}
        />
        {currentMonth >= monthBounds.start &&
          currentMonth <= monthBounds.end && (
            <Button
              variant="bare"
              style={{ margin: '0 8px 8px', alignSelf: 'stretch' }}
              onPress={() => {
                onMonthSelect(currentMonth);
                setIsOpen(false);
              }}
            >
              <Trans>Today</Trans>
            </Button>
          )}
      </Popover>
    </View>
  );
}
