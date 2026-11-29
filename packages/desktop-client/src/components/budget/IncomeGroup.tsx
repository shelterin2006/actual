// @ts-strict-ignore
import React from 'react';

import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import type { CategoryGroupEntity } from '@actual-app/core/types/models';

import { Row } from '#components/table';

import { BudgetBoardMonth } from './BudgetBoardMonth';
import {
  budgetBoardGroupBody,
  budgetBoardGroupHeader,
} from './budgetCategoryBoardStyles';
import { RenderMonths } from './RenderMonths';
import { SidebarGroup } from './SidebarGroup';

import { useBudgetComponents } from '.';

type IncomeGroupProps = {
  isBoard?: boolean;
  group: CategoryGroupEntity;
  editingCell: { id: CategoryGroupEntity['id']; cell: string } | null;
  collapsed: boolean;
  onEditName: (id: CategoryGroupEntity['id']) => void;
  onSave: (group: CategoryGroupEntity) => void;
  onSortCategories?: (
    groupId: CategoryGroupEntity['id'],
    direction: 'asc' | 'desc',
  ) => void;
  onToggleCollapse: (id: CategoryGroupEntity['id']) => void;
  onShowNewCategory: (groupId: CategoryGroupEntity['id']) => void;
};

export function IncomeGroup({
  isBoard = false,
  group,
  editingCell,
  collapsed,
  onEditName,
  onSave,
  onSortCategories,
  onToggleCollapse,
  onShowNewCategory,
}: IncomeGroupProps) {
  const { IncomeGroupComponent: MonthComponent } = useBudgetComponents();
  const Months = isBoard ? BudgetBoardMonth : RenderMonths;
  return (
    <Row
      collapsed
      style={{
        fontWeight: 600,
        backgroundColor: isBoard ? undefined : theme.budgetHeaderCurrentMonth,
        ...(isBoard && budgetBoardGroupHeader),
      }}
    >
      <View
        style={
          isBoard
            ? { flex: 1, ...budgetBoardGroupBody }
            : { flex: 1, flexDirection: 'row' }
        }
      >
        <SidebarGroup
          isBoard={isBoard}
          group={group}
          collapsed={collapsed}
          editing={
            editingCell &&
            editingCell.cell === 'name' &&
            editingCell.id === group.id
          }
          onEdit={onEditName}
          onSave={onSave}
          onSortCategories={onSortCategories}
          onToggleCollapse={onToggleCollapse}
          onShowNewCategory={onShowNewCategory}
        />
        <Months
          {...(isBoard && { isGroup: true, isIncome: !!group.is_income })}
        >
          {({ month }) => <MonthComponent month={month} group={group} />}
        </Months>
      </View>
    </Row>
  );
}
