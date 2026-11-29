// oxlint-disable actual/no-anchor-tag -- The in-page links scroll the welcome surface natively.
import type { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgLogo } from '@actual-app/components/icons/logo';
import {
  SvgArrowRight,
  SvgChartBar,
  SvgChartPie,
  SvgCloudCheck,
  SvgCreditCard,
  SvgInboxCheck,
  SvgPiggyBank,
  SvgShield,
  SvgWallet,
} from '@actual-app/components/icons/v1';
import { SvgDownloadThickBottom } from '@actual-app/components/icons/v2';

import { createBudget } from '#budgetfiles/budgetfilesSlice';
import { Link } from '#components/common/Link';
import { useServerURL } from '#components/ServerContext';
import { useNavigate } from '#hooks/useNavigate';
import { pushModal } from '#modals/modalsSlice';
import { useDispatch } from '#redux';

import { WelcomeBudgetPreview } from './WelcomeBudgetPreview';
import { welcomeStyles } from './welcomeStyles';

type WelcomeScreenProps = {
  footer: ReactNode;
};

export function WelcomeScreen({ footer }: WelcomeScreenProps) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const serverURL = useServerURL();
  const { t } = useTranslation();

  function startBudget() {
    void dispatch(createBudget({}));
  }

  function importBudget() {
    dispatch(pushModal({ modal: { name: 'import' } }));
  }

  return (
    <div className={welcomeStyles.page}>
      <header className={welcomeStyles.header} id="welcome">
        <a href="#welcome" className={welcomeStyles.brand}>
          <span className={welcomeStyles.brandMark}>
            <SvgLogo width={20} height={20} aria-hidden />
          </span>
          <Trans>Actual Budget</Trans>
        </a>
        <nav
          aria-label={t('About Actual Budget')}
          className={welcomeStyles.nav}
        >
          <a href="#features">
            <Trans>Features</Trans>
          </a>
          <a href="#preview">
            <Trans>Preview</Trans>
          </a>
          <Link
            variant="external"
            to="https://actualbudget.org/docs/tour/"
            linkColor="muted"
          >
            <Trans>Guided tour</Trans>
          </Link>
        </nav>
        <Button className={welcomeStyles.headerAction} onPress={importBudget}>
          <SvgDownloadThickBottom width={15} height={15} aria-hidden />
          <Trans>Import my budget</Trans>
        </Button>
      </header>

      <main>
        <section className={welcomeStyles.hero} aria-labelledby="welcome-title">
          <h1 id="welcome-title">
            <Trans>
              A clearer plan <em>for your money.</em>
            </Trans>
          </h1>
          <p>
            <Trans>
              Give every dollar a purpose, keep track of what you spend, and
              build a budget that's yours to keep.
            </Trans>
          </p>
          <div className={welcomeStyles.actions}>
            <Button
              variant="primary"
              className={welcomeStyles.heroButton}
              onPress={startBudget}
            >
              <Trans>Start budgeting</Trans>
              <SvgArrowRight width={17} height={17} aria-hidden />
            </Button>
            <Button
              className={welcomeStyles.heroButton}
              onPress={() => dispatch(createBudget({ testMode: true }))}
            >
              <Trans>Try the demo</Trans>
            </Button>
          </div>
        </section>

        <WelcomeBudgetPreview />

        <ul className={welcomeStyles.principles}>
          <li>
            <SvgShield width={19} height={19} aria-hidden />
            <Trans>Private by design</Trans>
          </li>
          <li>
            <SvgInboxCheck width={19} height={19} aria-hidden />
            <Trans>Free and open source</Trans>
          </li>
          <li>
            <SvgCloudCheck width={19} height={19} aria-hidden />
            <Trans>Optional sync</Trans>
          </li>
        </ul>

        <section
          className={welcomeStyles.features}
          id="features"
          aria-labelledby="welcome-features"
        >
          <h2 id="welcome-features">
            <Trans>Money in focus.</Trans>
          </h2>
          <div className={welcomeStyles.featureList}>
            <article className={welcomeStyles.feature}>
              <div>
                <h3>
                  <Trans>
                    Give every dollar <em>a job.</em>
                  </Trans>
                </h3>
                <p>
                  <Trans>
                    Set aside what you have for bills, everyday spending, and
                    the things you're saving for. Move money between categories
                    as plans change.
                  </Trans>
                </p>
                <a href="#preview">
                  <Trans>Explore the sample budget</Trans>
                  <SvgArrowRight width={15} height={15} aria-hidden />
                </a>
              </div>
              <ul className={welcomeStyles.featureIllustration}>
                <li>
                  <SvgCreditCard aria-hidden />
                  <Trans>Monthly bills</Trans>
                </li>
                <li>
                  <SvgWallet aria-hidden />
                  <Trans>Everyday spending</Trans>
                </li>
                <li>
                  <SvgPiggyBank aria-hidden />
                  <Trans>Savings goals</Trans>
                </li>
              </ul>
            </article>
            <article className={welcomeStyles.feature}>
              <div>
                <h3>
                  <Trans>
                    See how it <em>adds up.</em>
                  </Trans>
                </h3>
                <p>
                  <Trans>
                    Track spending and income over time, see how your net worth
                    changes, and build custom reports to answer your own
                    questions.
                  </Trans>
                </p>
                <Link
                  variant="external"
                  to="https://actualbudget.org/docs/reports/"
                  className={welcomeStyles.featureLink}
                >
                  <Trans>Learn about reports</Trans>
                  <SvgArrowRight width={15} height={15} aria-hidden />
                </Link>
              </div>
              <ul className={welcomeStyles.featureIllustration}>
                <li>
                  <SvgChartBar aria-hidden />
                  <Trans>Cash flow</Trans>
                </li>
                <li>
                  <SvgChartPie aria-hidden />
                  <Trans>Spending</Trans>
                </li>
                <li>
                  <SvgWallet aria-hidden />
                  <Trans>Net worth</Trans>
                </li>
              </ul>
            </article>
            <article className={welcomeStyles.feature}>
              <div>
                <h3>
                  <Trans>
                    Keep your budget <em>close.</em>
                  </Trans>
                </h3>
                <p>
                  <Trans>
                    Budget on this device, even offline. Connect to a sync
                    server whenever you want to use your budget across devices.
                  </Trans>
                </p>
                {!serverURL && (
                  <Button
                    variant="bare"
                    className={welcomeStyles.featureLink}
                    onPress={() => navigate('/config-server')}
                  >
                    <Trans>Connect to a sync server</Trans>
                    <SvgArrowRight width={15} height={15} aria-hidden />
                  </Button>
                )}
              </div>
              <ul className={welcomeStyles.featureIllustration}>
                <li>
                  <SvgShield aria-hidden />
                  <Trans>Local storage</Trans>
                </li>
                <li>
                  <SvgCloudCheck aria-hidden />
                  <Trans>Self-hosted sync</Trans>
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section
          className={welcomeStyles.callout}
          aria-labelledby="welcome-next"
        >
          <div>
            <h2 id="welcome-next">
              <Trans>Make it your budget.</Trans>
            </h2>
            <p>
              <Trans>Start fresh or bring the budget you already use.</Trans>
            </p>
          </div>
          <Button
            variant="primary"
            className={welcomeStyles.heroButton}
            onPress={startBudget}
          >
            <Trans>Create a budget</Trans>
            <SvgArrowRight width={17} height={17} aria-hidden />
          </Button>
        </section>
      </main>
      <footer className={welcomeStyles.footer}>{footer}</footer>
    </div>
  );
}
