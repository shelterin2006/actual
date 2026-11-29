import type { ReactNode } from 'react';

import { styles } from '@actual-app/components/styles';
import { Text } from '@actual-app/components/text';
import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';

type SettingsGroupProps = {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
};

export function SettingsGroup({
  title,
  description,
  children,
}: SettingsGroupProps) {
  return (
    <View
      style={{
        flexShrink: 0,
        color: theme.settingsCardText,
        backgroundColor: theme.settingsCardBackground,
        border: `1px solid ${theme.settingsCardBorder}`,
        borderRadius: radius.sheet,
      }}
    >
      <View
        style={{
          gap: spacing.xs,
          padding: `${spacing.lg}px ${spacing.xl}px`,
          borderBottom: `1px solid ${theme.settingsCardBorder}`,
        }}
      >
        <h2 style={{ fontSize: 18, fontWeight: 650, margin: 0 }}>{title}</h2>
        {description && (
          <Text
            style={{
              ...styles.smallText,
              lineHeight: 1.5,
              color: theme.settingsCardTextSubdued,
            }}
          >
            {description}
          </Text>
        )}
      </View>
      <View
        style={{
          '&& > * + *': {
            borderTop: `1px solid ${theme.settingsCardBorder}`,
          },
        }}
      >
        {children}
      </View>
    </View>
  );
}
