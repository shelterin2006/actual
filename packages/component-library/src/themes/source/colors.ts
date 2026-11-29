import type { TokenDefinition } from './types';

export const colors = {
  accent: {
    light: 'violet500',
    dark: 'violet300',
    midnight: 'violet250',
    description:
      'The one color a theme sets to restyle primary buttons, links, focus rings and selection.',
  },
  accentContrast: {
    all: { derive: 'accentContrast' },
    description: 'Text and icons on an accent fill.',
  },
  accentHover: {
    all: { derive: 'accentHover' },
    description: 'Hovered and pressed accent fill.',
  },
  accentText: {
    all: { derive: 'accentText' },
    description: 'The accent as text or an icon on the page and on tables.',
  },
  accentBorder: {
    all: { derive: 'accentBorder' },
    description: 'Selected outlines and focus rings.',
  },
  accentSubtle: {
    all: { derive: 'accentSubtle' },
    description: 'Tinted surface for selected rows and pills.',
  },
  accentSubtleText: {
    all: { derive: 'accentSubtleText' },
    description: 'Accent text on the tinted surface.',
  },

  backgroundPage: {
    light: 'lavender50',
    dark: 'graphite900',
    midnight: 'graphite950',
    description: 'The page behind cards and tables.',
  },
  background: {
    light: 'white',
    dark: 'graphite850',
    midnight: 'graphite900',
    description: 'Tables, cards, inputs and other content surfaces.',
  },
  backgroundRaised: {
    light: 'white',
    dark: 'graphite800',
    midnight: 'graphite850',
    description: 'Menus, tooltips, modals and buttons.',
  },
  backgroundHover: {
    light: 'lavender50',
    dark: 'graphite750',
    midnight: 'graphite800',
    description: 'A hovered row on a content surface.',
  },
  backgroundSelected: {
    all: { ref: 'accentSubtle' },
    description: 'A selected row on a content surface.',
  },
  border: {
    light: 'lavender150',
    dark: 'graphite650',
    midnight: 'graphite750',
    description: 'Lines between rows and around inputs, menus and tooltips.',
  },
  borderStrong: {
    light: 'lavender400',
    dark: 'graphite450',
    midnight: 'graphite550',
    description: 'Stronger lines, such as button outlines and dividers.',
  },
  text: {
    light: 'lavender900',
    dark: 'graphite150',
    midnight: 'graphite150',
    description: 'Primary text.',
  },
  textSecondary: {
    light: 'lavender600',
    dark: 'graphite350',
    midnight: 'graphite250',
    description: 'Supporting text such as descriptions and labels.',
  },
  textTertiary: {
    light: 'lavender500',
    dark: 'graphite450',
    midnight: 'graphite350',
    description: 'The least prominent text, such as hints.',
  },
  success: {
    light: 'green500',
    dark: 'green400',
    midnight: 'green400',
    description:
      'Success and notice messages. Their fills and text are worked out from it.',
  },
  warning: {
    light: 'orange500',
    dark: 'orange300',
    midnight: 'orange300',
    description:
      'Warning messages. Their fills and text are worked out from it.',
  },
  error: {
    light: 'red500',
    dark: 'red500',
    midnight: 'red500',
    description: 'Error messages. Their fills and text are worked out from it.',
  },
  info: {
    light: 'blue500',
    dark: 'blue400',
    midnight: 'blue400',
    description:
      'Informational messages. Their fill and text are worked out from it.',
  },

  pageBackground: { all: { ref: 'backgroundPage' } },
  pageBackgroundTopLeft: {
    light: 'lavender50',
    dark: 'graphite850',
    midnight: 'graphite900',
  },
  pageBackgroundBottomRight: {
    light: 'lavender150',
    dark: 'graphite800',
    midnight: 'graphite850',
  },
  pageBackgroundLineTop: {
    light: 'white',
    dark: 'violet300',
    midnight: 'violet300',
  },
  pageBackgroundLineMid: {
    light: 'lavender100',
    dark: 'graphite950',
    midnight: 'graphite950',
  },
  pageBackgroundLineBottom: {
    light: 'lavender250',
    dark: 'graphite150',
    midnight: 'graphite150',
  },
  pageText: { all: { ref: 'text' } },
  pageTextLight: { all: { ref: 'textSecondary' } },
  pageTextSubdued: { all: { ref: 'textTertiary' } },
  pageTextDark: { all: { ref: 'text' } },
  pageTextPositive: { all: { ref: 'accentText' } },
  pageTextLink: { all: { ref: 'accentText' } },
  pageTextLinkLight: { all: { ref: 'accentText' } },

  cardBackground: { all: { ref: 'background' } },
  cardBorder: { all: { ref: 'border' } },
  cardShadow: {
    light: 'lavender900',
    dark: 'graphite750',
    midnight: 'graphite950',
  },

  tableBackground: { all: { ref: 'background' } },
  tableRowBackgroundAlternate: {
    all: { ref: 'tableBackground' },
    fallback: 'tableBackground',
  },
  tableRowBackgroundHover: { all: { ref: 'backgroundHover' } },
  tableText: { all: { ref: 'text' } },
  tableTextItemAdded: { all: { ref: 'tableText' } },
  tableTextLight: {
    light: { ref: 'textSecondary' },
    dark: { ref: 'tableText' },
    midnight: { ref: 'tableText' },
  },
  tableTextSubdued: { all: { ref: 'textSecondary' } },
  tableTextSelected: { all: { ref: 'tableText' } },
  tableTextInactive: {
    light: { ref: 'textTertiary' },
    dark: 'graphite450',
    midnight: 'graphite350',
  },
  tableHeaderText: {
    light: { ref: 'textSecondary' },
    dark: 'graphite250',
    midnight: 'graphite250',
  },
  tableHeaderBackground: {
    light: 'lavender50',
    dark: 'graphite750',
    midnight: 'graphite950',
  },
  tableBorder: { all: { ref: 'border' } },
  tableBorderSelected: { all: { ref: 'accentBorder' } },
  tableBorderHover: { all: { ref: 'accentBorder' } },
  tableBorderSeparator: {
    light: 'lavender250',
    dark: { ref: 'borderStrong' },
    midnight: { ref: 'borderStrong' },
  },
  tableRowBackgroundHighlight: { all: { ref: 'backgroundSelected' } },
  tableRowBackgroundHighlightText: { all: { ref: 'tableText' } },
  tableRowHeaderBackground: {
    light: 'lavender50',
    dark: 'graphite750',
    midnight: 'graphite850',
  },
  tableRowHeaderText: { all: { ref: 'text' } },

  numberPositive: { light: 'green700', dark: 'green300', midnight: 'green300' },
  numberNegative: { light: 'red500', dark: 'red200', midnight: 'red200' },
  numberNeutral: { all: { ref: 'textSecondary' } },
  budgetNumberNegative: { all: { ref: 'numberNegative' } },
  budgetNumberZero: { all: { ref: 'tableTextSubdued' } },
  budgetNumberNeutral: { all: { ref: 'tableText' } },
  budgetNumberPositive: { all: { ref: 'budgetNumberNeutral' } },
  templateNumberFunded: { all: { ref: 'numberPositive' } },
  templateNumberUnderFunded: {
    light: 'orange700',
    dark: 'orange300',
    midnight: 'orange200',
  },
  toBudgetPositive: { all: { ref: 'numberPositive' } },
  toBudgetZero: { all: { ref: 'numberPositive' } },
  toBudgetNegative: { all: { ref: 'budgetNumberNegative' } },

  sidebarBackground: {
    light: 'white',
    dark: 'graphite950',
    midnight: 'graphite950',
  },
  sidebarItemBackgroundPending: {
    light: 'orange700',
    dark: 'orange200',
    midnight: 'orange200',
  },
  sidebarItemBackgroundPositive: {
    light: 'green700',
    dark: 'green500',
    midnight: 'green400',
  },
  sidebarItemBackgroundFailed: {
    light: 'red500',
    dark: 'red300',
    midnight: 'red300',
  },
  sidebarItemBackgroundHover: {
    light: 'lavender100',
    dark: 'graphite750',
    midnight: 'graphite850',
  },
  sidebarItemAccentSelected: {
    all: { accentTextOn: 'sidebarBackground', contrast: 7 },
  },
  sidebarItemBackgroundSelected: {
    light: {
      raw: 'color-mix(in srgb, var(--color-sidebarItemAccentSelected) 12%, transparent)',
    },
    dark: {
      raw: 'color-mix(in srgb, var(--color-sidebarItemAccentSelected) 22%, transparent)',
    },
    midnight: {
      raw: 'color-mix(in srgb, var(--color-sidebarItemAccentSelected) 22%, transparent)',
    },
  },
  sidebarItemText: {
    light: 'lavender800',
    dark: 'graphite150',
    midnight: 'graphite150',
  },
  sidebarItemTextUpdated: { all: { ref: 'sidebarItemText' } },
  sidebarItemTextSelected: { all: { ref: 'sidebarItemAccentSelected' } },
  sidebarBudgetName: {
    light: 'lavender900',
    dark: 'graphite350',
    midnight: 'graphite350',
  },
  sidebarHeaderText: {
    light: 'lavender900',
    dark: 'white',
    midnight: 'graphite150',
  },
  sidebarTextSubdued: {
    light: 'lavender600',
    dark: 'graphite350',
    midnight: 'graphite350',
  },
  sidebarTextMuted: {
    light: 'lavender500',
    dark: 'graphite450',
    midnight: 'graphite450',
  },
  sidebarTextPositive: {
    light: 'green800',
    dark: { ref: 'sidebarItemBackgroundPositive' },
    midnight: { ref: 'sidebarItemBackgroundPositive' },
  },
  sidebarTextFailed: {
    light: 'red700',
    dark: { ref: 'sidebarItemBackgroundFailed' },
    midnight: { ref: 'sidebarItemBackgroundFailed' },
  },
  sidebarBackgroundFailedSubtle: {
    all: {
      raw: 'color-mix(in srgb, var(--color-sidebarItemBackgroundFailed) 16%, transparent)',
    },
  },
  sidebarBorder: {
    light: { ref: 'border' },
    dark: { ref: 'sidebarItemBackgroundHover' },
    midnight: { ref: 'sidebarItemBackgroundHover' },
  },
  sidebarControlBackground: { all: { ref: 'sidebarItemBackgroundHover' } },
  sidebarBrand: { all: { ref: 'sidebarItemAccentSelected' } },

  settingsCardBackground: { all: { ref: 'tableBackground' } },
  settingsCardBorder: { all: { ref: 'tableBorder' } },
  settingsCardText: { all: { ref: 'tableText' } },
  settingsCardTextSubdued: { all: { ref: 'textSecondary' } },
  settingsNavItemText: { all: { ref: 'pageText' } },
  settingsNavItemBackgroundHover: {
    all: {
      raw: 'color-mix(in srgb, var(--color-settingsNavItemText) 8%, transparent)',
    },
  },
  settingsNavItemAccentSelected: { all: { ref: 'accentSubtleText' } },
  settingsNavItemTextSelected: {
    all: { ref: 'settingsNavItemAccentSelected' },
  },
  settingsNavItemBackgroundSelected: { all: { ref: 'accentSubtle' } },

  menuBackground: { all: { ref: 'backgroundRaised' } },
  menuItemBackgroundHover: {
    light: 'lavender100',
    dark: 'graphite650',
    midnight: 'graphite800',
  },
  menuItemText: { all: { ref: 'text' } },
  menuItemTextHover: { all: { ref: 'text' } },
  menuItemTextSelected: { all: { ref: 'accentText' } },
  menuItemTextHeader: { all: { accentTextOn: 'menuBackground' } },
  menuBorder: { all: { ref: 'border' } },
  menuKeybindingText: { all: { accentTextOn: 'menuBackground' } },
  menuAutoCompleteBackground: {
    light: 'lavender900',
    dark: 'graphite950',
    midnight: 'graphite950',
  },
  menuAutoCompleteBackgroundHover: {
    light: 'lavender800',
    dark: 'graphite650',
    midnight: 'graphite800',
  },
  menuAutoCompleteText: {
    light: 'white',
    dark: 'graphite250',
    midnight: 'graphite150',
  },
  menuAutoCompleteTextHover: {
    light: 'green150',
    dark: 'green150',
    midnight: 'green150',
  },
  menuAutoCompleteTextHeader: {
    all: { accentTextOn: 'menuAutoCompleteBackground', contrast: 7 },
  },
  menuAutoCompleteItemTextHover: {
    light: { ref: 'menuAutoCompleteText' },
    dark: 'graphite50',
    midnight: 'graphite50',
  },
  menuAutoCompleteItemText: {
    light: { ref: 'menuAutoCompleteText' },
    dark: { ref: 'menuItemText' },
    midnight: { ref: 'menuItemText' },
  },

  modalBackground: { all: { ref: 'backgroundRaised' } },
  modalBorder: { all: { ref: 'border' } },
  mobileHeaderBackground: { all: { ref: 'backgroundRaised' } },
  mobileHeaderText: { all: { ref: 'text' } },
  mobileHeaderTextSubdued: {
    all: {
      raw: 'color-mix(in srgb, var(--color-mobileHeaderText) 75%, transparent)',
    },
  },
  mobileHeaderTextHover: { all: { ref: 'backgroundSelected' } },
  mobilePageBackground: {
    light: 'lavender50',
    dark: 'graphite900',
    midnight: 'graphite950',
  },
  mobileNavBackground: { all: { ref: 'backgroundRaised' } },
  mobileNavItem: { all: { ref: 'text' } },
  mobileNavItemSelected: { all: { ref: 'accentText' } },
  mobileAccountText: { all: 'blue800' },
  mobileTransactionSelected: { all: { ref: 'accentBorder' } },

  mobileViewTheme: { all: { ref: 'mobileHeaderBackground' } },
  mobileConfigServerViewTheme: { all: { ref: 'mobileHeaderBackground' } },

  markdownNormal: {
    all: {
      raw: 'color-mix(in srgb, var(--color-accent) 30%, transparent)',
    },
  },
  markdownDark: { all: { ref: 'accentBorder' } },
  markdownLight: { all: { ref: 'accentSubtle' } },

  buttonMenuText: {
    light: 'lavender100',
    dark: 'graphite250',
    midnight: 'graphite250',
  },
  buttonMenuTextHover: {
    light: 'lavender50',
    dark: { ref: 'buttonMenuText' },
    midnight: { ref: 'buttonMenuText' },
  },
  buttonMenuBackground: {
    light: { raw: 'transparent' },
    dark: { raw: 'transparent' },
    midnight: 'graphite850',
  },
  buttonMenuBackgroundHover: { all: { raw: 'rgba(200, 200, 200, 0.25)' } },
  buttonMenuBorder: {
    light: 'lavender500',
    dark: 'graphite550',
    midnight: 'graphite800',
  },
  buttonMenuSelectedText: { all: { ref: 'accentContrast' } },
  buttonMenuSelectedTextHover: { all: { ref: 'accentContrast' } },
  buttonMenuSelectedBackground: { all: { ref: 'accent' } },
  buttonMenuSelectedBackgroundHover: { all: { ref: 'accentHover' } },
  buttonMenuSelectedBorder: { all: { ref: 'buttonMenuSelectedBackground' } },

  buttonPrimaryText: { all: { ref: 'accentContrast' } },
  buttonPrimaryTextHover: { all: { ref: 'buttonPrimaryText' } },
  buttonPrimaryBackground: { all: { ref: 'accent' } },
  buttonPrimaryBackgroundHover: { all: { ref: 'accentHover' } },
  buttonPrimaryBorder: { all: { ref: 'buttonPrimaryBackground' } },
  buttonPrimaryShadow: {
    light: { raw: 'rgba(0, 0, 0, 0.3)' },
    dark: { raw: 'rgba(0, 0, 0, 0.6)' },
    midnight: { raw: 'rgba(0, 0, 0, 0.6)' },
  },
  buttonPrimaryDisabledText: {
    light: 'lavender600',
    dark: 'graphite750',
    midnight: 'graphite550',
  },
  buttonPrimaryDisabledBackground: {
    light: 'lavender100',
    dark: 'graphite450',
    midnight: 'graphite850',
  },
  buttonPrimaryDisabledBorder: {
    all: { ref: 'buttonPrimaryDisabledBackground' },
  },

  buttonNormalText: { all: { ref: 'text' } },
  buttonNormalTextHover: { all: { ref: 'text' } },
  buttonNormalBackground: { all: { ref: 'backgroundRaised' } },
  buttonNormalBackgroundHover: { all: { ref: 'backgroundHover' } },
  buttonNormalBorder: { all: { ref: 'borderStrong' } },
  buttonNormalShadow: {
    light: { raw: 'rgba(0, 0, 0, 0.2)' },
    dark: { raw: 'rgba(0, 0, 0, 0.4)' },
    midnight: { raw: 'rgba(0, 0, 0, 0.4)' },
  },
  buttonNormalSelectedText: { all: { ref: 'accentContrast' } },
  buttonNormalSelectedBackground: { all: { ref: 'accent' } },
  buttonNormalDisabledText: {
    light: 'lavender500',
    dark: 'graphite550',
    midnight: 'graphite550',
  },
  buttonNormalDisabledBackground: { all: { ref: 'backgroundRaised' } },
  buttonNormalDisabledBorder: {
    light: 'lavender150',
    dark: 'graphite550',
    midnight: 'graphite800',
  },

  calendarText: {
    light: 'lavender50',
    dark: 'graphite50',
    midnight: 'graphite50',
  },
  calendarBackground: {
    light: 'lavender900',
    dark: 'graphite950',
    midnight: 'graphite850',
  },
  calendarItemText: { all: 'white' },
  calendarItemBackground: {
    light: 'lavender800',
    dark: 'graphite850',
    midnight: 'graphite800',
  },
  calendarSelectedBackground: { all: { ref: 'accent' } },
  calendarSelectedText: {
    all: {
      contrastOn: 'calendarSelectedBackground',
      over: 'calendarBackground',
    },
  },
  datePickerRangeBackground: { all: { ref: 'accentSubtle' } },

  buttonBareText: { all: { ref: 'pageText' } },
  buttonBareTextHover: { all: { ref: 'pageText' } },
  buttonBareDisabledText: {
    light: { ref: 'pageTextSubdued' },
    dark: 'graphite550',
    midnight: 'graphite550',
  },
  buttonBareBackground: { all: { raw: 'transparent' } },
  buttonBareDisabledBackground: { all: { ref: 'buttonBareBackground' } },
  buttonBareBackgroundHover: {
    all: {
      raw: 'color-mix(in srgb, var(--color-accentText) 10%, transparent)',
    },
  },
  buttonBareBackgroundActive: {
    all: {
      raw: 'color-mix(in srgb, var(--color-accentText) 16%, transparent)',
    },
  },

  noticeBackground: { all: { statusOf: 'success', part: 'fill' } },
  noticeBackgroundLight: { all: { statusOf: 'success', part: 'fillSubtle' } },
  noticeText: { all: { statusOf: 'success', part: 'text' } },
  noticeTextLight: { all: { statusOf: 'success', part: 'textOnSubtle' } },
  noticeTextDark: { all: { statusOf: 'success', part: 'textStrong' } },
  noticeTextMenu: { light: 'green200', dark: 'green500', midnight: 'green400' },
  noticeBorder: { all: { ref: 'success' } },
  warningBackground: { all: { statusOf: 'warning', part: 'fill' } },
  warningText: { all: { statusOf: 'warning', part: 'text' } },
  warningTextDark: { all: { statusOf: 'warning', part: 'textStrong' } },
  warningBorder: { all: { ref: 'warning' } },
  errorBackground: { all: { statusOf: 'error', part: 'fill' } },
  errorText: { all: { statusOf: 'error', part: 'text' } },
  errorTextDark: { all: { statusOf: 'error', part: 'textStrong' } },
  errorTextDarker: { all: { ref: 'errorTextDark' } },
  errorTextMenu: { all: 'red200' },
  errorBorder: { all: { ref: 'error' } },
  infoBackground: { all: { statusOf: 'info', part: 'fill' } },
  infoText: { all: { statusOf: 'info', part: 'textStrong' } },
  upcomingBackground: { all: { ref: 'accentSubtle' } },
  upcomingText: { all: { ref: 'accentSubtleText' } },

  formLabelText: { all: { ref: 'accentText' } },
  formLabelBackground: { all: { ref: 'tableBackground' } },
  formInputBackground: { all: { ref: 'background' } },
  formInputBackgroundSelected: {
    light: 'white',
    dark: 'graphite750',
    midnight: 'graphite850',
  },
  formInputBackgroundSelection: { all: { ref: 'accent' } },
  formInputBorder: {
    light: { ref: 'borderStrong' },
    dark: { ref: 'border' },
    midnight: { ref: 'border' },
  },
  formInputTextReadOnlySelection: {
    light: 'lavender50',
    dark: 'graphite850',
    midnight: 'graphite900',
  },
  formInputBorderSelected: { all: { ref: 'accentBorder' } },
  formInputText: { all: { ref: 'text' } },
  formInputTextPlaceholder: { all: { ref: 'textTertiary' } },
  formInputTextPlaceholderSelected: { all: { ref: 'textSecondary' } },
  formInputShadowSelected: { all: { ref: 'accentBorder' } },
  formInputTextHighlight: { all: { ref: 'accentText' } },
  checkboxText: { all: { ref: 'accentContrast' } },
  checkboxBackgroundSelected: { all: { ref: 'accent' } },
  checkboxBorderSelected: { all: { ref: 'accent' } },
  checkboxShadowSelected: { all: { ref: 'accentBorder' } },
  checkboxToggleBackground: {
    light: 'gray400',
    dark: 'graphite800',
    midnight: 'graphite550',
  },
  checkboxToggleBackgroundSelected: { all: { ref: 'accent' } },
  checkboxToggleDisabled: {
    light: 'gray200',
    dark: 'graphite450',
    midnight: 'graphite850',
  },

  pillBackground: {
    light: 'lavender100',
    dark: 'graphite850',
    midnight: 'graphite800',
  },
  pillBackgroundLight: {
    light: 'lavender50',
    dark: 'graphite950',
    midnight: 'graphite950',
  },
  pillText: { all: { ref: 'text' } },
  pillTextHighlighted: {
    all: { accentTextOn: 'pillBackgroundLight', contrast: 7 },
  },
  pillBorder: {
    light: 'lavender150',
    dark: 'graphite750',
    midnight: 'graphite800',
  },
  pillBorderDark: { all: { ref: 'borderStrong' } },
  pillBackgroundSelected: { all: { ref: 'accentSubtle' } },
  pillTextSelected: { all: { ref: 'accentSubtleText' } },
  pillBorderSelected: { all: { ref: 'accentBorder' } },

  reportsRed: { all: 'red300' },
  reportsBlue: { all: 'blue400' },
  reportsGreen: { all: 'green400' },
  reportsGray: { all: 'gray400' },
  reportsLabel: { all: { ref: 'text' } },
  reportsInnerLabel: { all: 'navy800' },
  reportsNumberPositive: { all: { ref: 'numberPositive' } },
  reportsNumberNegative: { all: { ref: 'numberNegative' } },
  reportsNumberNeutral: { all: { ref: 'numberNeutral' } },
  reportsChartFill: { all: { ref: 'reportsNumberPositive' } },

  noteTagBackground: { all: { ref: 'accentSubtle' } },
  noteTagBackgroundHover: {
    all: {
      raw: 'color-mix(in srgb, var(--color-accentSubtle) 50%, var(--color-tableBackground))',
    },
  },
  noteTagText: { all: { ref: 'accentSubtleText' } },

  budgetCurrentMonth: { all: { ref: 'tableBackground' } },
  budgetOtherMonth: {
    light: 'lavender50',
    dark: 'graphite950',
    midnight: 'graphite850',
  },
  budgetHeaderCurrentMonth: {
    light: { ref: 'budgetOtherMonth' },
    dark: { ref: 'tableHeaderBackground' },
    midnight: { ref: 'tableHeaderBackground' },
  },
  budgetHeaderOtherMonth: {
    light: 'lavender100',
    dark: 'graphite850',
    midnight: 'graphite900',
  },

  floatingActionBarBackground: { all: { ref: 'accent' } },
  floatingActionBarBorder: {
    all: { ref: 'floatingActionBarBackground' },
  },
  floatingActionBarText: { all: { ref: 'accentContrast' } },

  tooltipText: { all: { ref: 'text' } },
  tooltipBackground: { all: { ref: 'backgroundRaised' } },
  tooltipBorder: { all: { ref: 'border' } },

  calendarCellBackground: {
    light: 'lavender100',
    dark: 'graphite950',
    midnight: 'graphite950',
  },

  overlayBackground: { all: { raw: 'rgba(0, 0, 0, 0.3)' } },

  chartQual1: { all: 'chartQual1' },
  chartQual2: { all: 'chartQual2' },
  chartQual3: { all: 'chartQual3' },
  chartQual4: { all: 'chartQual4' },
  chartQual5: { all: 'chartQual5' },
  chartQual6: { all: 'chartQual6' },
  chartQual7: { all: 'chartQual7' },
  chartQual8: { all: 'chartQual8' },
  chartQual9: { all: 'chartQual9' },
} satisfies Record<string, TokenDefinition>;
