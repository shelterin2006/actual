import { useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgChartBar } from '@actual-app/components/icons/v1';
import { SvgArrowButtonDown1, SvgCheck } from '@actual-app/components/icons/v2';
import { Menu } from '@actual-app/components/menu';
import { Popover } from '@actual-app/components/popover';

import { useGlobalPref } from '#hooks/useGlobalPref';

import { useBudgetMonthCount } from './BudgetMonthCountContext';

export function MonthCountSelector() {
  const { t } = useTranslation();
  const { displayMax } = useBudgetMonthCount();
  const [maxMonths, setMaxMonths] = useGlobalPref('maxMonths');
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const displayedMonths = Math.min(displayMax, maxMonths || 1);

  if (displayMax <= 1) {
    return null;
  }

  return (
    <>
      <Button
        ref={triggerRef}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(!isOpen)}
        style={{ minHeight: 38, gap: 8, paddingInline: 10 }}
      >
        <SvgChartBar width={15} height={15} aria-hidden />
        {displayedMonths === 1 ? (
          <Trans>Compare months</Trans>
        ) : (
          <Trans count={displayedMonths}>
            {{ count: displayedMonths }} months
          </Trans>
        )}
        <SvgArrowButtonDown1 width={11} height={11} aria-hidden />
      </Button>
      <Popover triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
        <Menu
          items={Array.from({ length: displayMax }, (_, index) => {
            const monthCount = index + 1;
            return {
              name: String(monthCount),
              text:
                monthCount === 1
                  ? t('Single month')
                  : t('{{count}} months', { count: monthCount }),
              icon: monthCount === displayedMonths ? SvgCheck : undefined,
            };
          })}
          onMenuSelect={value => {
            setMaxMonths(Number(value));
            setIsOpen(false);
          }}
        />
      </Popover>
    </>
  );
}
