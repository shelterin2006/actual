import { forwardRef } from 'react';
import type { ComponentProps } from 'react';

import { styles } from './styles';
import { theme } from './theme';
import { radius } from './tokens';
import { View } from './View';

type CardProps = ComponentProps<typeof View>;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, ...props }, ref) => {
    return (
      <View
        {...props}
        ref={ref}
        style={{
          marginTop: 15,
          marginLeft: 5,
          marginRight: 5,
          borderRadius: radius.card,
          backgroundColor: theme.cardBackground,
          borderColor: theme.cardBorder,
          boxShadow: `0 0 0 1px ${theme.border}, ${styles.cardShadow}`,
          ...props.style,
        }}
      >
        <View
          style={{
            borderRadius: radius.card,
            overflow: 'hidden',
          }}
        >
          {children}
        </View>
      </View>
    );
  },
);

Card.displayName = 'Card';
