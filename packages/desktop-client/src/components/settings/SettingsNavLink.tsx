import type { ComponentType, SVGProps } from 'react';
import { NavLink } from 'react-router';

import { useResponsive } from '@actual-app/components/hooks/useResponsive';
import { SvgCheveronRight } from '@actual-app/components/icons/v1';
import { styles } from '@actual-app/components/styles';
import { theme } from '@actual-app/components/theme';
import { radius, spacing } from '@actual-app/components/tokens';
import { css } from '@emotion/css';

type SettingsNavLinkProps = {
  title: string;
  Icon:
    | ComponentType<SVGProps<SVGElement>>
    | ComponentType<SVGProps<SVGSVGElement>>;
  to: string;
};

export function SettingsNavLink({ title, Icon, to }: SettingsNavLinkProps) {
  const { isNarrowWidth } = useResponsive();

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        css({
          ...(isNarrowWidth ? styles.mediumText : styles.smallText),
          display: 'flex',
          alignItems: 'center',
          gap: spacing.md,
          minHeight: isNarrowWidth ? styles.mobileMinHeight : 38,
          padding: `${spacing.xs}px ${spacing.md}px`,
          borderRadius: radius.sheet / 2,
          textDecoration: 'none',
          fontWeight: isActive ? 600 : 500,
          color: isActive
            ? theme.settingsNavItemTextSelected
            : theme.settingsNavItemText,
          backgroundColor: isActive
            ? theme.settingsNavItemBackgroundSelected
            : 'transparent',
          ':hover': {
            backgroundColor: isActive
              ? theme.settingsNavItemBackgroundSelected
              : theme.settingsNavItemBackgroundHover,
          },
          ':focus-visible': {
            outline: `2px solid ${theme.accentBorder}`,
            outlineOffset: 2,
          },
        })
      }
    >
      <Icon aria-hidden width={16} height={16} style={{ flexShrink: 0 }} />
      <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
        {title}
      </span>
      {isNarrowWidth && (
        <SvgCheveronRight
          aria-hidden
          width={18}
          height={18}
          style={{ flexShrink: 0, opacity: 0.5 }}
        />
      )}
    </NavLink>
  );
}
