import React, { memo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgDotsHorizontalTriple } from '@actual-app/components/icons/v1';
import {
  SvgArrowButtonDown1,
  SvgArrowButtonUp1,
} from '@actual-app/components/icons/v2';
import { Popover } from '@actual-app/components/popover';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import * as monthUtils from '@actual-app/core/shared/months';
import { css } from '@emotion/css';

import type { BudgetSummaryProps } from '#components/budget';
import {
  budgetBoardAmount,
  budgetBoardSummary,
  budgetBoardSummaryBody,
} from '#components/budget/budgetBoardStyles';
import { useEnvelopeBudget } from '#components/budget/envelope/EnvelopeBudgetContext';
import { NotesButton } from '#components/NotesButton';
import { useLocale } from '#hooks/useLocale';
import { SheetNameProvider } from '#hooks/useSheetName';
import { useUndo } from '#hooks/useUndo';

import { BudgetMonthMenu } from './BudgetMonthMenu';
import { ToBudget } from './ToBudget';
import { TotalsList } from './TotalsList';

export const BudgetSummary = memo(
  ({ month, isBoard = false }: BudgetSummaryProps) => {
    const locale = useLocale();
    const {
      currentMonth,
      summaryCollapsed: collapsed,
      onBudgetAction,
      onToggleSummaryCollapse,
    } = useEnvelopeBudget();

    const [menuOpen, setMenuOpen] = useState(false);
    const triggerRef = useRef(null);
    const { showUndoNotification } = useUndo();

    function onMenuOpen() {
      setMenuOpen(true);
    }

    function onMenuClose() {
      setMenuOpen(false);
    }

    const prevMonthName = monthUtils.format(
      monthUtils.prevMonth(month),
      'MMM',
      locale,
    );

    const ExpandOrCollapseIcon = collapsed
      ? SvgArrowButtonDown1
      : SvgArrowButtonUp1;

    const displayMonth = monthUtils.format(month, "MMMM ''yy", locale);
    const { t } = useTranslation();

    return (
      <View
        data-testid="budget-summary"
        data-month={month}
        style={{
          backgroundColor:
            month === currentMonth
              ? theme.budgetCurrentMonth
              : theme.budgetOtherMonth,
          border: `1px solid ${theme.tableBorder}`,
          borderRadius: 12,
          marginLeft: 0,
          marginRight: 0,
          marginTop: 5,
          flex: 1,
          cursor: 'default',
          marginBottom: 5,
          overflow: 'hidden',
          '& .hover-visible': {
            opacity: 0,
            transition: 'opacity .25s',
          },
          '&:hover .hover-visible, &:focus-within .hover-visible': {
            opacity: 1,
          },
          ...(isBoard && budgetBoardSummary),
        }}
      >
        <SheetNameProvider name={monthUtils.sheetForMonth(month)}>
          <View
            style={{
              padding: '0 13px',
              ...(collapsed ? { margin: '10px 0' } : { marginTop: 16 }),
              ...(isBoard && { padding: '0 88px 0 49px', margin: '16px 0 0' }),
            }}
          >
            <View
              style={{
                position: 'absolute',
                left: isBoard ? 15 : 10,
                top: 0,
              }}
            >
              <Button
                variant="bare"
                aria-label={
                  collapsed
                    ? t('Expand month summary')
                    : t('Collapse month summary')
                }
                className={isBoard ? undefined : 'hover-visible'}
                onPress={onToggleSummaryCollapse}
              >
                <ExpandOrCollapseIcon
                  width={13}
                  height={13}
                  // The margin is to make it the exact same size as the dots button
                  style={{ color: theme.pageTextLight, margin: 1 }}
                />
              </Button>
            </View>

            <div
              className={css([
                {
                  textAlign: isBoard ? 'start' : 'center',
                  marginTop: 3,
                  fontSize: 18,
                  fontWeight: 600,
                  textDecorationSkip: 'ink',
                },
                currentMonth === month && { fontWeight: 'bold' },
              ])}
            >
              {isBoard
                ? t('Monthly overview')
                : monthUtils.format(month, 'MMMM', locale)}
            </div>

            <View
              style={{
                position: 'absolute',
                right: 10,
                top: 0,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View>
                <NotesButton
                  id={`budget-${month}`}
                  width={15}
                  height={15}
                  tooltipPosition="bottom right"
                  defaultColor={theme.pageTextLight}
                />
              </View>
              <View style={{ userSelect: 'none', marginLeft: 2 }}>
                <Button
                  ref={triggerRef}
                  variant="bare"
                  aria-label={t('Menu')}
                  onPress={onMenuOpen}
                >
                  <SvgDotsHorizontalTriple
                    width={15}
                    height={15}
                    style={{ color: theme.pageTextLight }}
                  />
                </Button>

                <Popover
                  triggerRef={triggerRef}
                  isOpen={menuOpen}
                  onOpenChange={onMenuClose}
                >
                  <BudgetMonthMenu
                    onCopyLastMonthBudget={() => {
                      onBudgetAction(month, 'copy-last');
                      onMenuClose();
                      showUndoNotification({
                        message: t(
                          "{{displayMonth}} budgets have all been set to last month's budgeted amounts.",
                          { displayMonth },
                        ),
                      });
                    }}
                    onSetBudgetsToZero={() => {
                      onBudgetAction(month, 'set-zero');
                      onMenuClose();
                      showUndoNotification({
                        message: t(
                          '{{displayMonth}} budgets have all been set to zero.',
                          { displayMonth },
                        ),
                      });
                    }}
                    onSetMonthsAverage={numberOfMonths => {
                      onBudgetAction(month, `set-${numberOfMonths}-avg`);
                      onMenuClose();
                      showUndoNotification({
                        message:
                          numberOfMonths === 12
                            ? t(
                                `${displayMonth} budgets have all been set to yearly average.`,
                              )
                            : t(
                                `${displayMonth} budgets have all been set to ${numberOfMonths} month average.`,
                              ),
                      });
                    }}
                    onCheckTemplates={() => {
                      onBudgetAction(month, 'check-templates');
                      onMenuClose();
                    }}
                    onApplyBudgetTemplates={() => {
                      onBudgetAction(month, 'apply-goal-template');
                      onMenuClose();
                      showUndoNotification({
                        message: t(
                          '{{displayMonth}} budget templates have been applied.',
                          { displayMonth },
                        ),
                      });
                    }}
                    onOverwriteWithBudgetTemplates={() => {
                      onBudgetAction(month, 'overwrite-goal-template');
                      onMenuClose();
                      showUndoNotification({
                        message: t(
                          '{{displayMonth}} budget templates have been overwritten.',
                          { displayMonth },
                        ),
                      });
                    }}
                    onEndOfMonthCleanup={() => {
                      onBudgetAction(month, 'cleanup-goal-template');
                      onMenuClose();
                      showUndoNotification({
                        message: t(
                          '{{displayMonth}} end-of-month cleanup templates have been applied.',
                          { displayMonth },
                        ),
                      });
                    }}
                  />
                </Popover>
              </View>
            </View>
          </View>

          {isBoard ? (
            <View style={budgetBoardSummaryBody}>
              <ToBudget
                prevMonthName={prevMonthName}
                month={month}
                onBudgetAction={onBudgetAction}
                style={{
                  alignItems: 'flex-start',
                  color: theme.accentSubtleText,
                }}
                amountStyle={budgetBoardAmount}
                isCollapsed={collapsed}
              />
              {!collapsed && (
                <TotalsList prevMonthName={prevMonthName} isOverview isBoard />
              )}
            </View>
          ) : collapsed ? (
            <View
              style={{
                alignItems: 'center',
                padding: '10px 20px',
                justifyContent: 'space-between',
                backgroundColor: theme.budgetCurrentMonth,
                borderTop: '1px solid ' + theme.tableBorder,
              }}
            >
              <ToBudget
                prevMonthName={prevMonthName}
                month={month}
                onBudgetAction={onBudgetAction}
                isCollapsed
              />
            </View>
          ) : (
            <>
              <TotalsList
                prevMonthName={prevMonthName}
                isOverview
                style={{
                  margin: '12px 12px 0',
                }}
              />
              <View style={{ margin: '14px 0 16px' }}>
                <ToBudget
                  prevMonthName={prevMonthName}
                  month={month}
                  onBudgetAction={onBudgetAction}
                  amountStyle={{ fontWeight: 650 }}
                />
              </View>
            </>
          )}
        </SheetNameProvider>
      </View>
    );
  },
);

BudgetSummary.displayName = 'EnvelopeBudgetSummary';
