import type { ReactNode } from 'react';

import { pageTitleStyle } from '#components/Page';

type SettingsPageTitleProps = {
  children: ReactNode;
};

export function SettingsPageTitle({ children }: SettingsPageTitleProps) {
  return (
    <h2
      style={{
        ...pageTitleStyle,
        fontSize: 'clamp(22px, 2.6vw, 28px)',
        margin: 0,
        overflowWrap: 'anywhere',
      }}
    >
      {children}
    </h2>
  );
}
