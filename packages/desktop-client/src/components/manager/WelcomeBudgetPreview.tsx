import React, { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import { Button } from '@actual-app/components/button';
import { SvgLogo } from '@actual-app/components/icons/logo';
import {
  SvgArrowDown,
  SvgArrowUp,
  SvgChartBar,
  SvgCreditCard,
  SvgWallet,
} from '@actual-app/components/icons/v1';

import { FinancialText } from '#components/FinancialText';

import { welcomeStyles } from './welcomeStyles';

type PreviewTab = 'overview' | 'spending';

const CASH_FLOW = [
  { income: 3400, spent: 2400 },
  { income: 3900, spent: 2700 },
  { income: 3700, spent: 2650 },
  { income: 4500, spent: 3250 },
  { income: 4100, spent: 2900 },
  { income: 4800, spent: 3020 },
];
const BUDGET = [
  { name: 'Housing', planned: 1600, spent: 1450 },
  { name: 'Groceries', planned: 700, spent: 620 },
  { name: 'Transport', planned: 550, spent: 480 },
  { name: 'Other', planned: 550, spent: 470 },
] as const;

export function WelcomeBudgetPreview() {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<PreviewTab>('overview');
  const usesVietnameseSample = i18n.resolvedLanguage === 'vi';
  const moneyFormatter = new Intl.NumberFormat(
    usesVietnameseSample ? 'vi-VN' : i18n.resolvedLanguage,
    {
      style: 'currency',
      currency: usesVietnameseSample ? 'VND' : 'USD',
      maximumFractionDigits: 0,
    },
  );
  function formatSampleMoney(amount: number) {
    return moneyFormatter.format(usesVietnameseSample ? amount * 5000 : amount);
  }
  const monthFormatter = new Intl.DateTimeFormat(i18n.resolvedLanguage, {
    month: 'short',
    timeZone: 'UTC',
  });

  const spendingLabels = {
    Housing: t('Housing'),
    Groceries: t('Groceries'),
    Transport: t('Transport'),
    Other: t('Other'),
  };
  const currentMonth = CASH_FLOW[CASH_FLOW.length - 1];
  const spent = currentMonth.spent;
  const income = currentMonth.income;
  const planned = BUDGET.reduce((total, item) => total + item.planned, 0);

  return (
    <section
      className={welcomeStyles.preview}
      id="preview"
      aria-labelledby="preview-title"
    >
      <div className={welcomeStyles.previewCaption}>
        <span>
          <Trans>Sample budget</Trans>
        </span>
      </div>
      <div className={welcomeStyles.previewBody}>
        <aside className={welcomeStyles.previewRail} aria-hidden>
          <span className={welcomeStyles.previewBrand}>
            <SvgLogo width={16} height={16} />
            Actual
          </span>
          <span className={welcomeStyles.activeRailItem}>
            <SvgWallet width={15} height={15} />
            <Trans>Budget</Trans>
          </span>
          <span>
            <SvgCreditCard width={15} height={15} />
            <Trans>Accounts</Trans>
          </span>
          <span>
            <SvgChartBar width={15} height={15} />
            <Trans>Reports</Trans>
          </span>
        </aside>

        <div className={welcomeStyles.previewContent}>
          <div className={welcomeStyles.previewHeading}>
            <div>
              <h2 id="preview-title">
                <Trans>Your budget at a glance</Trans>
              </h2>
              <p>
                <Trans>June budget</Trans>
              </p>
            </div>
            <fieldset
              className={welcomeStyles.previewSwitch}
              aria-label={t('Choose a sample report')}
            >
              <Button
                variant="bare"
                aria-pressed={tab === 'overview'}
                onPress={() => setTab('overview')}
              >
                <Trans>Overview</Trans>
              </Button>
              <Button
                variant="bare"
                aria-pressed={tab === 'spending'}
                onPress={() => setTab('spending')}
              >
                <Trans>Spending</Trans>
              </Button>
            </fieldset>
          </div>

          <dl className={welcomeStyles.metrics}>
            <div>
              <dt>
                <SvgArrowDown width={14} height={14} aria-hidden />
                <Trans>Income</Trans>
              </dt>
              <FinancialText as="dd">{formatSampleMoney(income)}</FinancialText>
            </div>
            <div>
              <dt>
                <SvgArrowUp width={14} height={14} aria-hidden />
                <Trans>Spent</Trans>
              </dt>
              <FinancialText as="dd">{formatSampleMoney(spent)}</FinancialText>
            </div>
            <div>
              <dt>
                <SvgWallet width={14} height={14} aria-hidden />
                <Trans>Available in budget</Trans>
              </dt>
              <FinancialText as="dd">
                {formatSampleMoney(planned - spent)}
              </FinancialText>
            </div>
          </dl>

          <div className={welcomeStyles.previewPanels}>
            <div className={welcomeStyles.previewPanel}>
              {tab === 'overview' ? (
                <>
                  <h3>
                    <Trans>Cash flow</Trans>
                  </h3>
                  <div className={welcomeStyles.chartLegend}>
                    <span>
                      <i />
                      <Trans>Income</Trans>
                    </span>
                    <span>
                      <i />
                      <Trans>Spent</Trans>
                    </span>
                  </div>
                  <ul className={welcomeStyles.cashFlow}>
                    {CASH_FLOW.map((item, index) => {
                      const month = monthFormatter.format(
                        new Date(Date.UTC(2024, index, 1)),
                      );
                      return (
                        <li
                          key={month}
                          aria-label={t(
                            '{{month}}: income {{income}}, spent {{spent}}',
                            {
                              month,
                              income: formatSampleMoney(item.income),
                              spent: formatSampleMoney(item.spent),
                            },
                          )}
                        >
                          <div
                            className={welcomeStyles.columnGroup}
                            aria-hidden
                          >
                            <i style={{ height: `${item.income / 50}%` }} />
                            <i style={{ height: `${item.spent / 50}%` }} />
                          </div>
                          <span aria-hidden>{month}</span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <>
                  <h3>
                    <Trans>Spending by category</Trans>
                  </h3>
                  <ul className={welcomeStyles.plan}>
                    {BUDGET.map(({ name, spent: amount }) => (
                      <li key={name}>
                        <span>{spendingLabels[name]}</span>
                        <FinancialText as="span">
                          {formatSampleMoney(amount)}
                        </FinancialText>
                        <div className={welcomeStyles.track} aria-hidden>
                          <i style={{ width: `${(amount / spent) * 100}%` }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className={welcomeStyles.previewPanel}>
              <h3>
                <Trans>Category balances</Trans>
              </h3>
              <ul className={welcomeStyles.plan}>
                {BUDGET.map(item => (
                  <li key={item.name}>
                    <span>{spendingLabels[item.name]}</span>
                    <FinancialText as="span">
                      {formatSampleMoney(item.planned - item.spent)}
                    </FinancialText>
                    <div className={welcomeStyles.track} aria-hidden>
                      <i
                        style={{
                          width: `${(item.spent / item.planned) * 100}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
