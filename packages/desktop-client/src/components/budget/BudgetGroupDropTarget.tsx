import { View } from '@actual-app/components/view';

import { DropHighlight, useDroppable } from '#components/sort';
import type { OnDropCallback } from '#components/sort';

type BudgetGroupDropTargetProps = {
  groupId: string;
  height?: number;
  onReorderGroup: OnDropCallback;
};

export function BudgetGroupDropTarget({
  groupId,
  height,
  onReorderGroup,
}: BudgetGroupDropTargetProps) {
  const { dropRef, dropPos } = useDroppable({
    types: 'group',
    id: groupId,
    onDrop: onReorderGroup,
  });

  return (
    <View
      innerRef={dropRef}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        ...(height === undefined ? { top: 0, bottom: 0 } : { height }),
        zIndex: 10000,
      }}
    >
      <DropHighlight pos={dropPos} offset={{ top: 1 }} />
    </View>
  );
}
