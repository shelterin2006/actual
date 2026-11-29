import { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgChart } from '@actual-app/components/icons/v1';
import { SvgPencil1 } from '@actual-app/components/icons/v2';
import { InitialFocus } from '@actual-app/components/initial-focus';
import { Input } from '@actual-app/components/input';
import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';
import type { DashboardPageEntity } from '@actual-app/core/types/models';

import { useRenameDashboardPageMutation } from '#reports/mutations';

type DashboardHeaderProps = {
  dashboard: DashboardPageEntity;
};

export function DashboardHeader({ dashboard }: DashboardHeaderProps) {
  const { t } = useTranslation();
  const [editingName, setEditingName] = useState(false);

  const renameDashboardPageMutation = useRenameDashboardPageMutation();

  const handleSaveName = async (newName: string) => {
    const trimmedName = newName.trim();
    if (!trimmedName || trimmedName === dashboard.name) {
      setEditingName(false);
      return;
    }

    renameDashboardPageMutation.mutate(
      { id: dashboard.id, name: trimmedName },
      {
        onSuccess: () => {
          setEditingName(false);
        },
      },
    );
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        flex: '1 1 240px',
      }}
    >
      <View
        aria-hidden
        style={{
          width: 44,
          height: 44,
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color: theme.pillTextSelected,
          backgroundColor: theme.pillBackgroundSelected,
          borderRadius: radius.sheet / 2,
        }}
      >
        <SvgChart width={20} height={20} />
      </View>
      <View style={{ minWidth: 0, gap: spacing.xxs }}>
        <span
          style={{
            color: theme.pageTextSubdued,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <Trans>Reports</Trans>
        </span>
        {editingName ? (
          <InitialFocus>
            <Input
              aria-label={t('Rename dashboard')}
              defaultValue={dashboard.name}
              onEnter={handleSaveName}
              onUpdate={handleSaveName}
              onEscape={() => setEditingName(false)}
              style={{ ...dashboardTitleStyle, width: '100%', minWidth: 0 }}
            />
          </InitialFocus>
        ) : (
          <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              gap: spacing.xs,
            }}
          >
            <h1 style={dashboardTitleStyle}>{dashboard.name}</h1>
            <Button
              variant="bare"
              aria-label={t('Rename dashboard')}
              style={{ flexShrink: 0 }}
              onPress={() => setEditingName(true)}
            >
              <SvgPencil1
                aria-hidden
                width={13}
                height={13}
                style={{ color: theme.pageTextSubdued }}
              />
            </Button>
          </View>
        )}
      </View>
    </View>
  );
}

const dashboardTitleStyle = {
  fontSize: 'clamp(24px, 3vw, 36px)',
  fontWeight: 650,
  letterSpacing: '-0.045em',
  lineHeight: 1.1,
  margin: 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
} as const;
