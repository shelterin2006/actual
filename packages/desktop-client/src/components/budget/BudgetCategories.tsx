import React, { memo, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Trans } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgAdd } from '@actual-app/components/icons/v0';
import { styles } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import type {
  CategoryEntity,
  CategoryGroupEntity,
} from '@actual-app/core/types/models';

import { DropHighlightPosContext } from '#components/sort';
import type { DragState, OnDropCallback } from '#components/sort';
import { Row } from '#components/table';
import { useLocalPref } from '#hooks/useLocalPref';

import {
  budgetBoardFooter,
  budgetBoardGrid,
  budgetBoardGroup,
} from './budgetCategoryBoardStyles';
import { BudgetGroupDropTarget } from './BudgetGroupDropTarget';
import { ExpenseCategory } from './ExpenseCategory';
import { ExpenseGroup } from './ExpenseGroup';
import { IncomeCategory } from './IncomeCategory';
import { IncomeGroup } from './IncomeGroup';
import { IncomeHeader } from './IncomeHeader';
import { SidebarCategory } from './SidebarCategory';
import { SidebarGroup } from './SidebarGroup';
import { separateGroups } from './util';

type BudgetItem =
  | { type: 'new-group' }
  | { type: 'new-category' }
  | { type: 'expense-group'; value: CategoryGroupEntity }
  | {
      type: 'expense-category';
      value: CategoryEntity;
      group: CategoryGroupEntity;
    }
  | { type: 'income-separator' }
  | { type: 'income-group'; value: CategoryGroupEntity }
  | { type: 'income-category'; value: CategoryEntity };

type LocalDragState =
  | DragState<CategoryEntity>
  | DragState<CategoryGroupEntity>
  | null;

type BudgetCategoriesProps = {
  isBoard?: boolean;
  categoryGroups: CategoryGroupEntity[];
  editingCell: { id: string; cell: string } | null;
  onBudgetAction: (month: string, action: string, arg: unknown) => void;
  onShowActivity: (id: CategoryEntity['id'], month?: string) => void;
  onEditName: (id: CategoryEntity['id']) => void;
  onEditMonth: (id: CategoryEntity['id'], month: string) => void;
  onSaveCategory: (category: CategoryEntity) => void;
  onSaveGroup: (group: CategoryGroupEntity) => void;
  onDeleteCategory: (id: CategoryEntity['id']) => void;
  onDeleteGroup: (id: CategoryGroupEntity['id']) => void;
  onApplyBudgetTemplatesInGroup: (categoryIds: CategoryEntity['id'][]) => void;
  onSortCategories?: (
    groupId: CategoryGroupEntity['id'],
    direction: 'asc' | 'desc',
  ) => void;
  onReorderCategory: OnDropCallback;
  onReorderGroup: OnDropCallback;
};

export const BudgetCategories = memo<BudgetCategoriesProps>(
  ({
    isBoard = false,
    categoryGroups,
    editingCell,
    onBudgetAction,
    onShowActivity,
    onEditName,
    onEditMonth,
    onSaveCategory,
    onSaveGroup,
    onDeleteCategory,
    onDeleteGroup,
    onApplyBudgetTemplatesInGroup,
    onSortCategories,
    onReorderCategory,
    onReorderGroup,
  }) => {
    const [collapsedGroupIds = [], setCollapsedGroupIdsPref] =
      useLocalPref('budget.collapsed');
    const [showHiddenCategories] = useLocalPref('budget.showHiddenCategories');
    function onCollapse(value: Array<CategoryGroupEntity['id']>) {
      setCollapsedGroupIdsPref(value);
    }

    const [isAddingGroup, setIsAddingGroup] = useState(false);
    const [newCategoryForGroup, setNewCategoryForGroup] = useState<
      string | null
    >(null);
    const items: BudgetItem[] = useMemo(() => {
      const [expenseGroups, incomeGroup] = separateGroups(categoryGroups);

      let items: BudgetItem[] = Array.prototype.concat.apply(
        [],
        expenseGroups.map(group => {
          if (group.hidden && !showHiddenCategories) {
            return [];
          }

          const groupCategories = group.categories?.filter(
            cat => showHiddenCategories || !cat.hidden,
          );

          const items: BudgetItem[] = [
            { type: 'expense-group', value: { ...group } },
          ];

          if (newCategoryForGroup === group.id) {
            items.push({ type: 'new-category' });
          }

          return [
            ...items,
            ...(collapsedGroupIds.includes(group.id)
              ? []
              : groupCategories || []
            ).map((cat): BudgetItem => ({
              type: 'expense-category',
              value: cat,
              group,
            })),
          ];
        }),
      );

      if (isAddingGroup) {
        items.push({ type: 'new-group' });
      }

      if (incomeGroup) {
        const incomeCategoryItems: BudgetItem[] = [
          { type: 'income-separator' },
          { type: 'income-group', value: incomeGroup },
        ];

        if (newCategoryForGroup === incomeGroup.id) {
          incomeCategoryItems.push({ type: 'new-category' });
        }

        incomeCategoryItems.push(
          ...(collapsedGroupIds.includes(incomeGroup.id)
            ? []
            : incomeGroup.categories?.filter(
                cat => showHiddenCategories || !cat.hidden,
              ) || []
          ).map((cat): BudgetItem => ({
            type: 'income-category',
            value: cat,
          })),
        );

        items = items.concat(incomeCategoryItems);
      }

      return items;
    }, [
      categoryGroups,
      collapsedGroupIds,
      newCategoryForGroup,
      isAddingGroup,
      showHiddenCategories,
    ]);

    const [dragState, setDragState] = useState<LocalDragState>(null);
    const [savedCollapsed, setSavedCollapsed] = useState<Array<
      CategoryGroupEntity['id']
    > | null>(null);

    // TODO: If we turn this into a reducer, we could probably memoize
    // each item in the list for better perf
    function onDragChange(
      newDragState: DragState<CategoryEntity> | DragState<CategoryGroupEntity>,
    ) {
      const { state } = newDragState;

      if (state === 'start-preview') {
        // @ts-expect-error fix me
        setDragState({
          type: newDragState.type,
          item: newDragState.item,
          preview: true,
        });
      } else if (state === 'start') {
        if (dragState) {
          setDragState({
            ...dragState,
            preview: false,
          });
          setSavedCollapsed(collapsedGroupIds);
        }
      } else if (state === 'end') {
        setDragState(null);
        onCollapse(savedCollapsed || []);
      }
    }

    function onToggleCollapse(id: CategoryGroupEntity['id']) {
      if (collapsedGroupIds.includes(id)) {
        onCollapse(collapsedGroupIds.filter(id_ => id_ !== id));
      } else {
        onCollapse([...collapsedGroupIds, id]);
      }
    }

    function onShowNewGroup() {
      setIsAddingGroup(true);
    }

    function onHideNewGroup() {
      setIsAddingGroup(false);
    }

    function _onSaveGroup(group: CategoryGroupEntity) {
      onSaveGroup?.(group);
      if (group.id === 'new') {
        onHideNewGroup();
      }
    }

    function onShowNewCategory(groupId: CategoryGroupEntity['id']) {
      onCollapse(collapsedGroupIds.filter(c => c !== groupId));
      setNewCategoryForGroup(groupId);
    }

    function onHideNewCategory() {
      setNewCategoryForGroup(null);
    }

    function _onSaveCategory(category: CategoryEntity) {
      onSaveCategory?.(category);
      if (category.id === 'new') {
        onHideNewCategory();
      }
    }

    function renderItem(item: BudgetItem, idx: number) {
      let content;
      switch (item.type) {
        case 'new-group':
          content = (
            <Row
              style={
                isBoard
                  ? { paddingInline: 15 }
                  : { backgroundColor: theme.budgetHeaderCurrentMonth }
              }
            >
              <SidebarGroup
                isBoard={isBoard}
                group={{ id: 'new', name: '' }}
                collapsed={false}
                editing
                onSave={_onSaveGroup}
                onHideNewGroup={onHideNewGroup}
                onEdit={onEditName}
              />
            </Row>
          );
          break;
        case 'new-category':
          content = (
            <Row style={isBoard ? { paddingInline: 15 } : undefined}>
              <SidebarCategory
                isBoard={isBoard}
                innerRef={null}
                category={{
                  name: '',
                  group: newCategoryForGroup!,
                  is_income:
                    newCategoryForGroup ===
                    categoryGroups.find(g => g.is_income)?.id,
                  id: 'new',
                }}
                editing
                onSave={_onSaveCategory}
                onHideNewCategory={onHideNewCategory}
                onEditName={onEditName!}
              />
            </Row>
          );
          break;

        case 'expense-group':
          content = (
            <ExpenseGroup
              isBoard={isBoard}
              group={item.value}
              editingCell={editingCell}
              collapsed={collapsedGroupIds.includes(item.value.id)}
              dragState={dragState}
              onEditName={onEditName}
              onSave={_onSaveGroup}
              onDelete={onDeleteGroup}
              onDragChange={onDragChange}
              onReorderGroup={onReorderGroup}
              onReorderCategory={onReorderCategory}
              onToggleCollapse={onToggleCollapse}
              onShowNewCategory={onShowNewCategory}
              onApplyBudgetTemplatesInGroup={onApplyBudgetTemplatesInGroup}
              onSortCategories={onSortCategories}
            />
          );
          break;
        case 'expense-category':
          content = (
            <ExpenseCategory
              isBoard={isBoard}
              cat={item.value}
              categoryGroup={item.group}
              editingCell={editingCell}
              dragState={dragState}
              onEditName={onEditName}
              onEditMonth={onEditMonth}
              onSave={_onSaveCategory}
              onDelete={onDeleteCategory}
              onDragChange={onDragChange}
              onReorder={onReorderCategory}
              onBudgetAction={onBudgetAction}
              onShowActivity={onShowActivity}
            />
          );
          break;
        case 'income-separator':
          content = (
            <View
              style={{
                height: styles.incomeHeaderHeight,
                backgroundColor: theme.budgetCurrentMonth,
              }}
            >
              <IncomeHeader onShowNewGroup={onShowNewGroup} />
            </View>
          );
          break;
        case 'income-group':
          content = (
            <IncomeGroup
              isBoard={isBoard}
              group={item.value}
              editingCell={editingCell}
              collapsed={collapsedGroupIds.includes(item.value.id)}
              onEditName={onEditName!}
              onSave={_onSaveGroup}
              onSortCategories={onSortCategories}
              onToggleCollapse={onToggleCollapse}
              onShowNewCategory={onShowNewCategory!}
            />
          );
          break;
        case 'income-category':
          content = (
            <IncomeCategory
              isBoard={isBoard}
              cat={item.value}
              editingCell={editingCell}
              isLast={idx === items.length - 1}
              onEditName={onEditName}
              onEditMonth={onEditMonth}
              onSave={_onSaveCategory}
              onDelete={onDeleteCategory}
              onDragChange={onDragChange}
              onReorder={onReorderCategory}
              onBudgetAction={onBudgetAction}
              onShowActivity={onShowActivity}
            />
          );
          break;
        default:
          // @ts-expect-error Error is expected here because "item.type" is "never"
          throw new Error('Unknown item type: ' + item.type);
      }

      const pos =
        idx === 0 ? 'first' : idx === items.length - 1 ? 'last' : null;

      return (
        <DropHighlightPosContext.Provider
          key={
            'value' in item
              ? item.value.id
              : item.type === 'income-separator'
                ? 'separator'
                : idx
          }
          value={pos}
        >
          <View
            style={
              dragState || isBoard
                ? {}
                : {
                    ':hover': { backgroundColor: theme.budgetCurrentMonth },
                  }
            }
          >
            {content}
          </View>
        </DropHighlightPosContext.Provider>
      );
    }

    if (isBoard) {
      const sections: Array<{
        key: string;
        label?: string;
        contents: ReactNode[];
        canDropGroup?: boolean;
      }> = [];
      for (const [index, item] of items.entries()) {
        if (item.type === 'income-separator') {
          continue;
        }
        if (item.type === 'expense-group' || item.type === 'income-group') {
          sections.push({
            key: item.value.id,
            label: item.value.name,
            contents: [],
            canDropGroup: item.type === 'expense-group',
          });
        } else if (item.type === 'new-group') {
          sections.push({ key: 'new-group', contents: [] });
        }
        sections.at(-1)?.contents.push(renderItem(item, index));
      }

      return (
        <div className={budgetBoardGrid} data-testid="budget-category-board">
          {sections.map(({ key, label, contents, canDropGroup }) => (
            <section key={key} aria-label={label} className={budgetBoardGroup}>
              {contents}
              {canDropGroup &&
                dragState &&
                !dragState.preview &&
                dragState.type === 'group' && (
                  <BudgetGroupDropTarget
                    groupId={key}
                    onReorderGroup={onReorderGroup}
                  />
                )}
            </section>
          ))}
          {!isAddingGroup && (
            <div className={budgetBoardFooter}>
              <Button onPress={onShowNewGroup}>
                <SvgAdd width={14} height={14} aria-hidden />
                <Trans>Add group</Trans>
              </Button>
            </div>
          )}
        </div>
      );
    }

    return (
      <View
        style={{
          marginBottom: 10,
          backgroundColor: theme.budgetCurrentMonth, // match budget colors, not generic table colors.
          overflow: 'hidden',
          boxShadow: `inset 0 0 0 1px ${theme.tableBorder}`,
          borderRadius: '0 0 12px 12px',
          flex: 1,
        }}
      >
        {items.map(renderItem)}
      </View>
    );
  },
);

BudgetCategories.displayName = 'BudgetCategories';
