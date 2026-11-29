import { useCallback, useMemo } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { GridListItem } from 'react-aria-components';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgExpandArrow } from '@actual-app/components/icons/v0';
import { SvgCheveronRight } from '@actual-app/components/icons/v1';
import { styles } from '@actual-app/components/styles';
import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { spacing } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';
import type {
  CategoryEntity,
  CategoryGroupEntity,
} from '@actual-app/core/types/models';
import { AutoTextSize } from 'auto-text-size';

import { PrivacyFilter } from '#components/PrivacyFilter';
import { CellValue } from '#components/spreadsheet/CellValue';
import { useFormat } from '#hooks/useFormat';
import { useSyncedPref } from '#hooks/useSyncedPref';
import type { Binding } from '#spreadsheet';
import { envelopeBudget, trackingBudget } from '#spreadsheet/bindings';

import {
  groupPanelStyle,
  metricLabelStyle,
  metricLayoutStyle,
} from './budgetStyles';
import { ExpenseCategoryList } from './ExpenseCategoryList';

type ExpenseGroupListItemProps = ComponentPropsWithoutRef<
  typeof GridListItem<CategoryGroupEntity>
> & {
  month: string;
  showHiddenCategories: boolean;
  onEditCategoryGroup: (id: CategoryGroupEntity['id']) => void;
  onEditCategory: (id: string) => void;
  onBudgetAction: (month: string, action: string, args: unknown) => void;
  isCollapsed: (id: CategoryGroupEntity['id']) => boolean;
  onToggleCollapse: (id: CategoryGroupEntity['id']) => void;
  showBudgetedColumn: boolean;
  show3Columns: boolean;
  isHidden: boolean;
};

export function ExpenseGroupListItem({
  onEditCategoryGroup,
  onEditCategory,
  month,
  onBudgetAction,
  showBudgetedColumn,
  show3Columns,
  showHiddenCategories,
  isCollapsed,
  onToggleCollapse,
  isHidden,
  ...props
}: ExpenseGroupListItemProps) {
  const { value: categoryGroup } = props;

  const categories = useMemo(
    () =>
      !categoryGroup || isCollapsed(categoryGroup.id)
        ? []
        : (categoryGroup.categories?.filter(
            category => !category.hidden || showHiddenCategories,
          ) ?? []),
    [categoryGroup, isCollapsed, showHiddenCategories],
  );

  const shouldHideCategory = useCallback(
    (category: CategoryEntity) => {
      return !!(category.hidden || categoryGroup?.hidden);
    },
    [categoryGroup?.hidden],
  );

  if (!categoryGroup) {
    return null;
  }

  return (
    <GridListItem textValue={categoryGroup.name} {...props}>
      <View style={groupPanelStyle}>
        <ExpenseGroupHeader
          categoryGroup={categoryGroup}
          showBudgetedColumn={showBudgetedColumn}
          show3Columns={show3Columns}
          onEditCategoryGroup={onEditCategoryGroup}
          isCollapsed={isCollapsed}
          onToggleCollapse={onToggleCollapse}
          isHidden={isHidden}
        />

        <ExpenseCategoryList
          categoryGroup={categoryGroup}
          categories={categories}
          month={month}
          onEditCategory={onEditCategory}
          onBudgetAction={onBudgetAction}
          shouldHideCategory={shouldHideCategory}
          show3Columns={show3Columns}
          showBudgetedColumn={showBudgetedColumn}
        />
      </View>
    </GridListItem>
  );
}

type ExpenseGroupHeaderProps = {
  categoryGroup: CategoryGroupEntity;
  onEditCategoryGroup: (id: CategoryGroupEntity['id']) => void;
  isCollapsed: (id: CategoryGroupEntity['id']) => boolean;
  onToggleCollapse: (id: CategoryGroupEntity['id']) => void;
  show3Columns: boolean;
  showBudgetedColumn: boolean;
  isHidden: boolean;
};

export function ExpenseGroupHeader({
  categoryGroup,
  onEditCategoryGroup,
  show3Columns,
  showBudgetedColumn,
  isCollapsed,
  onToggleCollapse,
  isHidden,
}: ExpenseGroupHeaderProps) {
  return (
    <View
      data-testid="category-group-row"
      onClick={() => onToggleCollapse(categoryGroup.id)}
      style={{
        cursor: 'pointer',
        gap: spacing.xs,
        padding: `${spacing.xs}px ${spacing.md}px ${spacing.md}px`,
        opacity: isHidden ? 0.6 : undefined,
        backgroundColor: theme.budgetHeaderCurrentMonth,
      }}
    >
      <ExpenseGroupName
        group={categoryGroup}
        onEditCategoryGroup={onEditCategoryGroup}
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
      />
      <ExpenseGroupCells
        group={categoryGroup}
        show3Columns={show3Columns}
        showBudgetedColumn={showBudgetedColumn}
      />
    </View>
  );
}

type ExpenseGroupNameProps = {
  group: CategoryGroupEntity;
  onEditCategoryGroup: (id: CategoryGroupEntity['id']) => void;
  isCollapsed: (id: CategoryGroupEntity['id']) => boolean;
  onToggleCollapse: (id: CategoryGroupEntity['id']) => void;
};

function ExpenseGroupName({
  group,
  onEditCategoryGroup,
  isCollapsed,
  onToggleCollapse,
}: ExpenseGroupNameProps) {
  const { t } = useTranslation();
  const collapsed = isCollapsed(group.id);

  return (
    <View
      style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xxs }}
    >
      <Button
        slot="drag"
        style={{
          opacity: 0,
          width: 1,
          height: 1,
          position: 'absolute',
          overflow: 'hidden',
        }}
      />
      <Button
        variant="bare"
        size="extra-large"
        style={{ color: theme.pageTextLight, paddingInline: spacing.sm }}
        aria-expanded={!collapsed}
        aria-label={
          collapsed
            ? t('Expand {{groupName}}', { groupName: group.name })
            : t('Collapse {{groupName}}', { groupName: group.name })
        }
        onPress={() => onToggleCollapse(group.id)}
      >
        <SvgExpandArrow
          width={10}
          height={10}
          aria-hidden="true"
          style={{ transform: collapsed ? 'rotate(-90deg)' : undefined }}
        />
      </Button>
      <Button
        variant="bare"
        size="extra-large"
        style={{
          flex: 1,
          justifyContent: 'space-between',
          paddingInline: spacing.xs,
          textAlign: 'start',
        }}
        onPress={() => onEditCategoryGroup(group.id)}
      >
        <Text
          data-testid="category-group-name"
          style={{ ...styles.lineClamp(2), fontSize: 16, fontWeight: 680 }}
        >
          {group.name}
        </Text>
        <SvgCheveronRight
          width={14}
          height={14}
          aria-hidden="true"
          style={{ flexShrink: 0, color: theme.pageTextLight }}
        />
      </Button>
    </View>
  );
}

type ExpenseGroupCellsProps = {
  group: CategoryGroupEntity;
  show3Columns: boolean;
  showBudgetedColumn: boolean;
};

function ExpenseGroupCells({
  group,
  show3Columns,
  showBudgetedColumn,
}: ExpenseGroupCellsProps) {
  const [budgetType = 'envelope'] = useSyncedPref('budgetType');
  const budget = budgetType === 'tracking' ? trackingBudget : envelopeBudget;

  return (
    <View style={metricLayoutStyle}>
      {(show3Columns || showBudgetedColumn) && (
        <View style={{ gap: spacing.xs }}>
          <Text style={metricLabelStyle}>
            <Trans>Budgeted</Trans>
          </Text>
          <GroupAmount binding={budget.groupBudgeted(group.id)} />
        </View>
      )}
      {(show3Columns || !showBudgetedColumn) && (
        <View style={{ gap: spacing.xs }}>
          <Text style={metricLabelStyle}>
            <Trans>Spent</Trans>
          </Text>
          <GroupAmount binding={budget.groupSumAmount(group.id)} />
        </View>
      )}
      <View style={{ gap: spacing.xs }}>
        <Text style={metricLabelStyle}>
          <Trans>Balance</Trans>
        </Text>
        <GroupAmount binding={budget.groupBalance(group.id)} />
      </View>
    </View>
  );
}

type GroupAmountProps = {
  binding: Binding<
    'envelope-budget' | 'tracking-budget',
    'group-budget' | 'group-sum-amount' | 'group-leftover'
  >;
};

function GroupAmount({ binding }: GroupAmountProps) {
  const format = useFormat();

  return (
    <CellValue binding={binding} type="financial">
      {({ type, value }) => (
        <PrivacyFilter>
          <AutoTextSize
            as={Text}
            minFontSizePx={10}
            maxFontSizePx={14}
            mode="oneline"
            style={{ ...styles.tnum, fontWeight: 620 }}
          >
            {format(value, type)}
          </AutoTextSize>
        </PrivacyFilter>
      )}
    </CellValue>
  );
}
