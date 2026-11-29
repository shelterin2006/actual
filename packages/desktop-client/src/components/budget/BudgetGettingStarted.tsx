import { Trans } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgAdd, SvgWallet } from '@actual-app/components/icons/v1';
import { theme } from '@actual-app/components/theme';
import { radius } from '@actual-app/components/tokens';
import { View } from '@actual-app/components/view';

import { useAccounts } from '#hooks/useAccounts';
import { replaceModal } from '#modals/modalsSlice';
import { useDispatch } from '#redux';

export function BudgetGettingStarted() {
  const { data: accounts } = useAccounts();
  const dispatch = useDispatch();

  if (
    !accounts ||
    accounts.some(account => !account.offbudget && !account.closed)
  ) {
    return null;
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
        borderRadius: radius.card,
        border: `1px solid ${theme.border}`,
        backgroundColor: theme.background,
        padding: '12px 16px',
        marginTop: 12,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View
          style={{
            placeItems: 'center',
            display: 'grid',
            width: 34,
            height: 34,
            flexShrink: 0,
            backgroundColor: theme.accentSubtle,
            borderRadius: radius.control,
            color: theme.accentSubtleText,
          }}
        >
          <SvgWallet width={17} height={17} aria-hidden />
        </View>
        <p style={{ margin: 0, color: theme.pageTextLight }}>
          <Trans>Add an on-budget account to start assigning money.</Trans>
        </p>
      </View>
      <Button
        style={{ gap: 6, padding: '7px 10px' }}
        onPress={() =>
          dispatch(
            replaceModal({ modal: { name: 'add-account', options: {} } }),
          )
        }
      >
        <SvgAdd width={13} height={13} aria-hidden />
        <Trans>Add an account</Trans>
      </Button>
    </View>
  );
}
