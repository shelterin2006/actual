// @ts-strict-ignore
import React from 'react';
import type { ComponentProps } from 'react';

import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import type {
  CategoryEntity,
  CategoryGroupEntity,
} from '@actual-app/core/types/models';

import { DropHighlight, useDraggable, useDroppable } from '#components/sort';
import type {
  DragState,
  OnDragChangeCallback,
  OnDropCallback,
} from '#components/sort';
import { Row, ROW_HEIGHT } from '#components/table';
import { useDragRef } from '#hooks/useDragRef';

import { BudgetBoardMonth } from './BudgetBoardMonth';
import {
  budgetBoardGroupBody,
  budgetBoardGroupHeader,
} from './budgetCategoryBoardStyles';
import { BudgetGroupDropTarget } from './BudgetGroupDropTarget';
import { RenderMonths } from './RenderMonths';
import { SidebarGroup } from './SidebarGroup';

import { useBudgetComponents } from '.';

type ExpenseGroupProps = {
  isBoard?: boolean;
  group: ComponentProps<typeof SidebarGroup>['group'];
  collapsed: boolean;
  editingCell: { id: string; cell: string } | null;
  dragState: DragState<CategoryEntity> | DragState<CategoryGroupEntity> | null;
  onEditName?: ComponentProps<typeof SidebarGroup>['onEdit'];
  onSave?: ComponentProps<typeof SidebarGroup>['onSave'];
  onDelete?: ComponentProps<typeof SidebarGroup>['onDelete'];
  onApplyBudgetTemplatesInGroup?: ComponentProps<
    typeof SidebarGroup
  >['onApplyBudgetTemplatesInGroup'];
  onSortCategories?: ComponentProps<typeof SidebarGroup>['onSortCategories'];
  onDragChange: OnDragChangeCallback<
    ComponentProps<typeof SidebarGroup>['group']
  >;
  onReorderGroup: OnDropCallback;
  onReorderCategory: OnDropCallback;
  onToggleCollapse?: ComponentProps<typeof SidebarGroup>['onToggleCollapse'];
  onShowNewCategory?: ComponentProps<typeof SidebarGroup>['onShowNewCategory'];
};

export function ExpenseGroup({
  isBoard = false,
  group,
  collapsed,
  editingCell,
  dragState,
  onEditName,
  onSave,
  onDelete,
  onApplyBudgetTemplatesInGroup,
  onSortCategories,
  onDragChange,
  onReorderGroup,
  onReorderCategory,
  onToggleCollapse,
  onShowNewCategory,
}: ExpenseGroupProps) {
  const dragging = dragState && dragState.item === group;

  const { dragRef } = useDraggable({
    type: 'group',
    onDragChange,
    item: group,
    canDrag: editingCell === null,
  });
  const handleDragRef = useDragRef(dragRef);

  const { dropRef: catDropRef, dropPos: catDropPos } = useDroppable({
    types: 'category',
    id: group.id,
    onDrop: onReorderCategory,
    onLongHover: () => {
      if (collapsed) {
        onToggleCollapse(group.id);
      }
    },
  });

  const { ExpenseGroupComponent: MonthComponent } = useBudgetComponents();
  const Months = isBoard ? BudgetBoardMonth : RenderMonths;

  return (
    <Row
      collapsed
      style={{
        fontWeight: 600,
        opacity: !isBoard && group.hidden ? 0.33 : undefined,
        backgroundColor: isBoard ? undefined : theme.budgetHeaderCurrentMonth,
        ...(isBoard && budgetBoardGroupHeader),
      }}
    >
      {!isBoard &&
        dragState &&
        !dragState.preview &&
        dragState.type === 'group' && (
          <BudgetGroupDropTarget
            groupId={group.id}
            height={
              collapsed
                ? ROW_HEIGHT - 1
                : (1 + group.categories.length) * (ROW_HEIGHT - 1) + 1
            }
            onReorderGroup={onReorderGroup}
          />
        )}

      <DropHighlight pos={catDropPos} offset={{ top: 1 }} />

      <View
        innerRef={catDropRef}
        style={{
          flex: 1,
          flexDirection: 'row',
          ...(isBoard && budgetBoardGroupBody),
          opacity: dragging && !dragState.preview ? 0.3 : 1,
        }}
      >
        <SidebarGroup
          isBoard={isBoard}
          innerRef={handleDragRef}
          group={group}
          editing={
            editingCell &&
            editingCell.cell === 'name' &&
            editingCell.id === group.id
          }
          dragPreview={dragging && dragState.preview}
          collapsed={collapsed}
          onToggleCollapse={onToggleCollapse}
          onEdit={onEditName}
          onSave={onSave}
          onDelete={onDelete}
          onApplyBudgetTemplatesInGroup={onApplyBudgetTemplatesInGroup}
          onSortCategories={onSortCategories}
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
