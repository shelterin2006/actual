import { useCallback, useMemo } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { useResponsive } from '@actual-app/components/hooks/useResponsive';
import { SvgCheveronRight } from '@actual-app/components/icons/v1';
import { SvgViewShow } from '@actual-app/components/icons/v2';
import { styles } from '@actual-app/components/styles';
import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';
import * as monthUtils from '@actual-app/core/shared/months';
import { q } from '@actual-app/core/shared/query';
import type {
  CategoryEntity,
  CategoryGroupEntity,
} from '@actual-app/core/types/models';
import { AutoTextSize } from 'auto-text-size';

import { MOBILE_NAV_HEIGHT } from '#components/mobile/MobileNavTabs';
import { PullToRefresh } from '#components/mobile/PullToRefresh';
import { PrivacyFilter } from '#components/PrivacyFilter';
import { CellValue } from '#components/spreadsheet/CellValue';
import { SchedulesProvider } from '#hooks/useCachedSchedules';
import { useFormat } from '#hooks/useFormat';
import { useLocalPref } from '#hooks/useLocalPref';
import { useSheetValue } from '#hooks/useSheetValue';
import { useSyncedPref } from '#hooks/useSyncedPref';
import { envelopeBudget, trackingBudget } from '#spreadsheet/bindings';

import { ExpenseGroupList } from './ExpenseGroupList';
import { IncomeGroup } from './IncomeGroup';

export const ROW_HEIGHT = 50;

export const PILL_STYLE: CSSProperties = {
  borderRadius: 16,
  color: theme.pillText,
  backgroundColor: theme.pillBackgroundLight,
};

export function getColumnWidth({ show3Columns = false } = {}) {
  return show3Columns ? '20vw' : '25vw';
}

type BudgetSummaryActionProps = {
  label: string;
  amount: number;
  color: string;
  onPress: () => void;
};

function BudgetSummaryAction({
  label,
  amount,
  color,
  onPress,
}: BudgetSummaryActionProps) {
  const format = useFormat();

  return (
    <Button
      variant="bare"
      onPress={onPress}
      style={{
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: spacing.sm,
        padding: `${spacing.md}px ${spacing.lg}px`,
        color: theme.pageText,
        backgroundColor: theme.accentSubtle,
      }}
    >
      <View style={{ flex: 1, textAlign: 'start', gap: spacing.xs }}>
        <Text style={{ color: theme.accentSubtleText, fontSize: 13 }}>
          {label}
        </Text>
        <PrivacyFilter>
          <AutoTextSize
            as={Text}
            minFontSizePx={14}
            maxFontSizePx={28}
            mode="oneline"
            style={{ ...styles.tnum, fontWeight: 680, color }}
          >
            {format(amount, 'financial')}
          </AutoTextSize>
        </PrivacyFilter>
      </View>
      <SvgCheveronRight
        width={16}
        height={16}
        aria-hidden="true"
        style={{ flexShrink: 0, color: theme.accentSubtleText }}
      />
    </Button>
  );
}

function ToBudget({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();
  const amount =
    useSheetValue<'envelope-budget', typeof envelopeBudget.toBudget>(
      envelopeBudget.toBudget,
    ) ?? 0;

  return (
    <BudgetSummaryAction
      amount={amount}
      label={amount < 0 ? t('Overbudgeted') : t('To Budget')}
      color={
        amount < 0
          ? theme.toBudgetNegative
          : amount > 0
            ? theme.toBudgetPositive
            : theme.pageText
      }
      onPress={onPress}
    />
  );
}

function Saved({
  projected,
  onPress,
}: {
  projected: boolean;
  onPress: () => void;
}) {
  const { t } = useTranslation();
  const binding = projected
    ? trackingBudget.totalBudgetedSaved
    : trackingBudget.totalSaved;
  const amount = useSheetValue<'tracking-budget', typeof binding>(binding) ?? 0;

  return (
    <BudgetSummaryAction
      amount={amount}
      label={
        projected
          ? t('Projected savings')
          : amount < 0
            ? t('Overspent')
            : t('Saved')
      }
      color={
        projected
          ? theme.warningText
          : amount < 0
            ? theme.errorTextDark
            : theme.pageText
      }
      onPress={onPress}
    />
  );
}

type BudgetGroupsProps = {
  categoryGroups: CategoryGroupEntity[];
  onEditCategoryGroup: (id: CategoryGroupEntity['id']) => void;
  onEditCategory: (id: CategoryEntity['id']) => void;
  month: string;
  onBudgetAction: (month: string, action: string, args: unknown) => void;
  showBudgetedColumn: boolean;
  show3Columns: boolean;
  showHiddenCategories: boolean;
};

function BudgetGroups({
  categoryGroups,
  onEditCategoryGroup,
  onEditCategory,
  month,
  onBudgetAction,
  showBudgetedColumn,
  show3Columns,
  showHiddenCategories,
}: BudgetGroupsProps) {
  const { incomeGroup, expenseGroups } = useMemo(() => {
    const categoryGroupsToDisplay = categoryGroups.filter(
      group => !group.hidden || showHiddenCategories,
    );
    return {
      incomeGroup: categoryGroupsToDisplay.find(group => group.is_income),
      expenseGroups: categoryGroupsToDisplay.filter(group => !group.is_income),
    };
  }, [categoryGroups, showHiddenCategories]);

  const [collapsedGroupIds = [], setCollapsedGroupIdsPref] =
    useLocalPref('budget.collapsed');

  const onToggleCollapse = useCallback(
    (id: CategoryGroupEntity['id']) => {
      setCollapsedGroupIdsPref(
        collapsedGroupIds.includes(id)
          ? collapsedGroupIds.filter(collapsedId => collapsedId !== id)
          : [...collapsedGroupIds, id],
      );
    },
    [collapsedGroupIds, setCollapsedGroupIdsPref],
  );

  const isCollapsed = useCallback(
    (id: CategoryGroupEntity['id']) => {
      return collapsedGroupIds.includes(id);
    },
    [collapsedGroupIds],
  );

  return (
    <View
      data-testid="budget-groups"
      style={{
        flex: '1 0 auto',
        overflowY: 'auto',
        padding: `0 ${spacing.md}px ${spacing.lg}px`,
      }}
    >
      <ExpenseGroupList
        categoryGroups={expenseGroups}
        showBudgetedColumn={showBudgetedColumn}
        month={month}
        onEditCategoryGroup={onEditCategoryGroup}
        onEditCategory={onEditCategory}
        onBudgetAction={onBudgetAction}
        show3Columns={show3Columns}
        showHiddenCategories={showHiddenCategories}
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
      />

      {incomeGroup && (
        <IncomeGroup
          categoryGroup={incomeGroup}
          month={month}
          showHiddenCategories={showHiddenCategories}
          onEditCategoryGroup={onEditCategoryGroup}
          onEditCategory={onEditCategory}
          onBudgetAction={onBudgetAction}
          isCollapsed={isCollapsed}
          onToggleCollapse={onToggleCollapse}
        />
      )}
    </View>
  );
}

type BudgetTableProps = {
  categoryGroups: CategoryGroupEntity[];
  month: string;
  onShowBudgetSummary: () => void;
  onBudgetAction: (month: string, action: string, args: unknown) => void;
  onRefresh: () => Promise<void>;
  onEditCategoryGroup: (id: CategoryGroupEntity['id']) => void;
  onEditCategory: (id: CategoryEntity['id']) => void;
};

export function BudgetTable({
  categoryGroups,
  month,
  onShowBudgetSummary,
  onBudgetAction,
  onRefresh,
  onEditCategoryGroup,
  onEditCategory,
}: BudgetTableProps) {
  const { width } = useResponsive();
  const show3Columns = width >= 300;

  // let editMode = false; // neuter editMode -- sorry, not rewriting drag-n-drop right now

  const [showSpentColumn = false, setShowSpentColumnPref] = useLocalPref(
    'mobile.showSpentColumn',
  );

  function toggleSpentColumn() {
    setShowSpentColumnPref(!showSpentColumn);
  }

  const [showHiddenCategories = false] = useLocalPref(
    'budget.showHiddenCategories',
  );

  const schedulesQuery = useMemo(() => q('schedules').select('*'), []);

  return (
    <>
      <BudgetTableHeader
        month={month}
        show3Columns={show3Columns}
        showSpentColumn={showSpentColumn}
        toggleSpentColumn={toggleSpentColumn}
        onShowBudgetSummary={onShowBudgetSummary}
      />
      <PullToRefresh onRefresh={onRefresh}>
        <View
          data-testid="budget-table"
          style={{
            backgroundColor: theme.pageBackground,
            minHeight: '100dvh',
            paddingBottom: MOBILE_NAV_HEIGHT,
          }}
        >
          <SchedulesProvider query={schedulesQuery}>
            <BudgetGroups
              categoryGroups={categoryGroups}
              showBudgetedColumn={!showSpentColumn}
              show3Columns={show3Columns}
              showHiddenCategories={showHiddenCategories}
              month={month}
              onEditCategoryGroup={onEditCategoryGroup}
              onEditCategory={onEditCategory}
              onBudgetAction={onBudgetAction}
            />
          </SchedulesProvider>
        </View>
      </PullToRefresh>
    </>
  );
}

type BudgetTableHeaderProps = {
  show3Columns: boolean;
  month: string;
  onShowBudgetSummary: () => void;
  showSpentColumn: boolean;
  toggleSpentColumn: () => void;
};

function BudgetTableHeader({
  show3Columns,
  month,
  onShowBudgetSummary,
  showSpentColumn,
  toggleSpentColumn,
}: BudgetTableHeaderProps) {
  const { t } = useTranslation();
  const format = useFormat();
  const [budgetType = 'envelope'] = useSyncedPref('budgetType');
  return (
    <View
      data-testid="budget-table-header"
      style={{
        gap: spacing.md,
        flexShrink: 0,
        margin: `${spacing.md}px ${spacing.md}px ${spacing.lg}px`,
        padding: spacing.md,
        border: `1px solid ${theme.border}`,
        borderRadius: radius.card,
        backgroundColor: theme.cardBackground,
      }}
    >
      {budgetType === 'tracking' ? (
        <Saved
          projected={month >= monthUtils.currentMonth()}
          onPress={onShowBudgetSummary}
        />
      ) : (
        <ToBudget onPress={onShowBudgetSummary} />
      )}
      <View
        style={{
          display: 'grid',
          gridAutoFlow: 'column',
          gridAutoColumns: 'minmax(0, 1fr)',
          gap: spacing.sm,
        }}
      >
        {(show3Columns || !showSpentColumn) && (
          <CellValue<'envelope-budget' | 'tracking-budget', 'total-budgeted'>
            binding={
              budgetType === 'tracking'
                ? trackingBudget.totalBudgetedExpense
                : envelopeBudget.totalBudgeted
            }
            type="financial"
          >
            {({ type, value }) => (
              <MonthStat
                label={t('Budgeted')}
                value={format(budgetType === 'tracking' ? value : -value, type)}
                onPress={show3Columns ? undefined : toggleSpentColumn}
              />
            )}
          </CellValue>
        )}
        {(show3Columns || showSpentColumn) && (
          <CellValue<'envelope-budget' | 'tracking-budget', 'total-spent'>
            binding={
              budgetType === 'tracking'
                ? trackingBudget.totalSpent
                : envelopeBudget.totalSpent
            }
            type="financial"
          >
            {({ type, value }) => (
              <MonthStat
                label={t('Spent')}
                value={format(value, type)}
                onPress={show3Columns ? undefined : toggleSpentColumn}
              />
            )}
          </CellValue>
        )}
        <CellValue<'envelope-budget' | 'tracking-budget', 'total-leftover'>
          binding={
            budgetType === 'tracking'
              ? trackingBudget.totalLeftover
              : envelopeBudget.totalBalance
          }
          type="financial"
        >
          {({ type, value }) => (
            <MonthStat label={t('Balance')} value={format(value, type)} />
          )}
        </CellValue>
      </View>
    </View>
  );
}

function MonthStat({
  label,
  value,
  onPress,
}: {
  label: string;
  value: string;
  onPress?: () => void;
}) {
  const content = (
    <View style={{ minWidth: 0, textAlign: 'start', gap: spacing.xs }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.xs,
          color: theme.pageTextLight,
        }}
      >
        <Text style={{ fontSize: 12 }}>{label}</Text>
        {onPress && <SvgViewShow width={12} height={12} aria-hidden="true" />}
      </View>
      <PrivacyFilter>
        <AutoTextSize
          as={Text}
          minFontSizePx={10}
          maxFontSizePx={15}
          mode="oneline"
          style={{ ...styles.tnum, fontWeight: 620, color: theme.pageText }}
        >
          {value}
        </AutoTextSize>
      </PrivacyFilter>
    </View>
  );

  if (onPress) {
    return (
      <Button
        variant="bare"
        onPress={onPress}
        size="extra-large"
        style={{
          justifyContent: 'flex-start',
          minWidth: 0,
          paddingInline: spacing.xs,
        }}
      >
        {content}
      </Button>
    );
  }

  return <View style={{ paddingInline: spacing.xs }}>{content}</View>;
}
