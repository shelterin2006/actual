// @ts-strict-ignore
import React from 'react';
import type { ComponentProps } from 'react';

import { View } from '@actual-app/components/view';
import type { CategoryEntity } from '@actual-app/core/types/models';

import { DropHighlight, useDraggable, useDroppable } from '#components/sort';
import type { OnDragChangeCallback, OnDropCallback } from '#components/sort';
import { Row } from '#components/table';
import { useDragRef } from '#hooks/useDragRef';

import { BudgetBoardMonth } from './BudgetBoardMonth';
import {
  budgetBoardCategory,
  budgetBoardCategoryBody,
} from './budgetCategoryBoardStyles';
import { RenderMonths } from './RenderMonths';
import { SidebarCategory } from './SidebarCategory';

import { useBudgetComponents } from '.';

type IncomeCategoryProps = {
  isBoard?: boolean;
  cat: CategoryEntity;
  isLast?: boolean;
  editingCell: { id: CategoryEntity['id']; cell: string } | null;
  onEditName: ComponentProps<typeof SidebarCategory>['onEditName'];
  onEditMonth?: (id: CategoryEntity['id'], month: string) => void;
  onSave: ComponentProps<typeof SidebarCategory>['onSave'];
  onDelete: ComponentProps<typeof SidebarCategory>['onDelete'];
  onDragChange: OnDragChangeCallback<CategoryEntity>;
  onBudgetAction: (month: string, action: string, arg: unknown) => void;
  onReorder: OnDropCallback;
  onShowActivity: (id: CategoryEntity['id'], month: string) => void;
};

export function IncomeCategory({
  isBoard = false,
  cat,
  isLast,
  editingCell,
  onEditName,
  onEditMonth,
  onSave,
  onDelete,
  onDragChange,
  onBudgetAction,
  onReorder,
  onShowActivity,
}: IncomeCategoryProps) {
  const { dragRef } = useDraggable({
    type: 'income-category',
    onDragChange,
    item: cat,
    canDrag: editingCell === null,
  });
  const handleDragRef = useDragRef(dragRef);

  const { dropRef, dropPos } = useDroppable({
    types: 'income-category',
    id: cat.id,
    onDrop: onReorder,
  });

  const { IncomeCategoryComponent: MonthComponent } = useBudgetComponents();
  const Months = isBoard ? BudgetBoardMonth : RenderMonths;

  return (
    <Row
      innerRef={dropRef}
      collapsed
      style={{
        opacity: !isBoard && cat.hidden ? 0.5 : undefined,
        ...(isBoard && budgetBoardCategory),
      }}
    >
      <DropHighlight pos={dropPos} offset={{ top: 1 }} />

      <View
        style={
          isBoard ? budgetBoardCategoryBody : { flex: 1, flexDirection: 'row' }
        }
      >
        <SidebarCategory
          isBoard={isBoard}
          innerRef={handleDragRef}
          category={cat}
          isLast={isLast}
          editing={
            editingCell &&
            editingCell.cell === 'name' &&
            editingCell.id === cat.id
          }
          onEditName={onEditName}
          onSave={onSave}
          onDelete={onDelete}
        />
        <Months
          {...(isBoard && { categoryId: cat.id, isIncome: !!cat.is_income })}
        >
          {({ month }) => (
            <MonthComponent
              isBoard={isBoard}
              month={month}
              editing={
                editingCell &&
                editingCell.id === cat.id &&
                editingCell.cell === month
              }
              category={cat}
              isLast={isLast}
              onEdit={onEditMonth}
              onBudgetAction={onBudgetAction}
              onShowActivity={onShowActivity}
            />
          )}
        </Months>
      </View>
    </Row>
  );
}
