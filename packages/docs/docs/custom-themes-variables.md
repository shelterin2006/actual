# Theme Variable Reference

This page lists every CSS variable a [custom theme](./custom-themes.md) can set, with the color each one has in the built-in **Light**, **Dark** and **Midnight** themes.

## Accent and Base Colors

Start with these. Many of the variables further down follow them, so a theme can set a few of these and leave the rest alone.

| Variable                     | Used For                                                                                 | Light     | Dark      | Midnight  |
| ---------------------------- | ---------------------------------------------------------------------------------------- | --------- | --------- | --------- |
| `--color-accent`             | The one color a theme sets to restyle primary buttons, links, focus rings and selection. | `#6655a7` | `#9a8be0` | `#a49ae8` |
| `--color-accentContrast`     | Text and icons on an accent fill.                                                        | `#ffffff` | `#000000` | `#000000` |
| `--color-accentHover`        | Hovered and pressed accent fill.                                                         | `#564494` | `#ac9ef4` | `#b7adfc` |
| `--color-accentText`         | The accent as text or an icon on the page and on tables.                                 | `#6655a7` | `#b0a1f8` | `#a69cea` |
| `--color-accentBorder`       | Selected outlines and focus rings.                                                       | `#6655a7` | `#9a8be0` | `#a49ae8` |
| `--color-accentSubtle`       | Tinted surface for selected rows and pills.                                              | `#ebeaf5` | `#413c5b` | `#3c3953` |
| `--color-accentSubtleText`   | Accent text on the tinted surface.                                                       | `#6655a7` | `#b0a1f8` | `#a69cea` |
| `--color-backgroundPage`     | The page behind cards and tables.                                                        | `#f8f7fb` | `#191822` | `#100f19` |
| `--color-background`         | Tables, cards, inputs and other content surfaces.                                        | `#ffffff` | `#23212e` | `#191822` |
| `--color-backgroundRaised`   | Menus, tooltips, modals and buttons.                                                     | `#ffffff` | `#2b2837` | `#23212e` |
| `--color-backgroundHover`    | A hovered row on a content surface.                                                      | `#f8f7fb` | `#363142` | `#2b2837` |
| `--color-backgroundSelected` | A selected row on a content surface.                                                     | `#ebeaf5` | `#413c5b` | `#3c3953` |
| `--color-border`             | Lines between rows and around inputs, menus and tooltips.                                | `#e5e1eb` | `#4a445a` | `#363142` |
| `--color-borderStrong`       | Stronger lines, such as button outlines and dividers.                                    | `#8b8199` | `#938aa5` | `#777087` |
| `--color-text`               | Primary text.                                                                            | `#232033` | `#e8e2f1` | `#e8e2f1` |
| `--color-textSecondary`      | Supporting text such as descriptions and labels.                                         | `#585166` | `#aaa2b8` | `#c8bed6` |
| `--color-textTertiary`       | The least prominent text, such as hints.                                                 | `#71677f` | `#938aa5` | `#aaa2b8` |
| `--color-success`            | Success and notice messages. Their fills and text are worked out from it.                | `#27ab83` | `#3ebd93` | `#3ebd93` |
| `--color-warning`            | Warning messages. Their fills and text are worked out from it.                           | `#e6bb20` | `#f5e35d` | `#f5e35d` |
| `--color-error`              | Error messages. Their fills and text are worked out from it.                             | `#e12d39` | `#e12d39` | `#e12d39` |
| `--color-info`               | Informational messages. Their fill and text are worked out from it.                      | `#2b8fed` | `#40a5f7` | `#40a5f7` |

## All Other Variables

The **Follows** column names the variable a color is taken from, or worked out from, when a theme does not set it. Setting the variable in that column changes both.

| Variable                                    | Light       | Dark        | Midnight    | Follows                                                                                   |
| ------------------------------------------- | ----------- | ----------- | ----------- | ----------------------------------------------------------------------------------------- |
| `--color-pageBackground`                    | `#f8f7fb`   | `#191822`   | `#100f19`   | `--color-backgroundPage`                                                                  |
| `--color-pageBackgroundTopLeft`             | `#f8f7fb`   | `#23212e`   | `#191822`   |                                                                                           |
| `--color-pageBackgroundBottomRight`         | `#e5e1eb`   | `#2b2837`   | `#23212e`   |                                                                                           |
| `--color-pageBackgroundLineTop`             | `#ffffff`   | `#9a8be0`   | `#9a8be0`   |                                                                                           |
| `--color-pageBackgroundLineMid`             | `#efedf5`   | `#100f19`   | `#100f19`   |                                                                                           |
| `--color-pageBackgroundLineBottom`          | `#cec8d9`   | `#e8e2f1`   | `#e8e2f1`   |                                                                                           |
| `--color-pageText`                          | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-pageTextLight`                     | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-textSecondary`                                                                   |
| `--color-pageTextSubdued`                   | `#71677f`   | `#938aa5`   | `#aaa2b8`   | `--color-textTertiary`                                                                    |
| `--color-pageTextDark`                      | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-pageTextPositive`                  | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-pageTextLink`                      | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-pageTextLinkLight`                 | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-cardBackground`                    | `#ffffff`   | `#23212e`   | `#191822`   | `--color-background`                                                                      |
| `--color-cardBorder`                        | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-border`                                                                          |
| `--color-cardShadow`                        | `#232033`   | `#363142`   | `#100f19`   |                                                                                           |
| `--color-tableBackground`                   | `#ffffff`   | `#23212e`   | `#191822`   | `--color-background`                                                                      |
| `--color-tableRowBackgroundAlternate`       | `#ffffff`   | `#23212e`   | `#191822`   | `--color-tableBackground`                                                                 |
| `--color-tableRowBackgroundHover`           | `#f8f7fb`   | `#363142`   | `#2b2837`   | `--color-backgroundHover`                                                                 |
| `--color-tableText`                         | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-tableTextItemAdded`                | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-tableText`                                                                       |
| `--color-tableTextLight`                    | `#585166`   | `#e8e2f1`   | `#e8e2f1`   | `--color-textSecondary` in Light, `--color-tableText` in Dark and Midnight                |
| `--color-tableTextSubdued`                  | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-textSecondary`                                                                   |
| `--color-tableTextSelected`                 | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-tableText`                                                                       |
| `--color-tableTextInactive`                 | `#71677f`   | `#938aa5`   | `#aaa2b8`   | `--color-textTertiary` in Light                                                           |
| `--color-tableHeaderText`                   | `#585166`   | `#c8bed6`   | `#c8bed6`   | `--color-textSecondary` in Light                                                          |
| `--color-tableHeaderBackground`             | `#f8f7fb`   | `#363142`   | `#100f19`   |                                                                                           |
| `--color-tableBorder`                       | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-border`                                                                          |
| `--color-tableBorderSelected`               | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-tableBorderHover`                  | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-tableBorderSeparator`              | `#cec8d9`   | `#938aa5`   | `#777087`   | `--color-borderStrong` in Dark and Midnight                                               |
| `--color-tableRowBackgroundHighlight`       | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-backgroundSelected`                                                              |
| `--color-tableRowBackgroundHighlightText`   | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-tableText`                                                                       |
| `--color-tableRowHeaderBackground`          | `#f8f7fb`   | `#363142`   | `#23212e`   |                                                                                           |
| `--color-tableRowHeaderText`                | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-numberPositive`                    | `#147d64`   | `#65d6ad`   | `#65d6ad`   |                                                                                           |
| `--color-numberNegative`                    | `#e12d39`   | `#ff9b9b`   | `#ff9b9b`   |                                                                                           |
| `--color-numberNeutral`                     | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-textSecondary`                                                                   |
| `--color-budgetNumberNegative`              | `#e12d39`   | `#ff9b9b`   | `#ff9b9b`   | `--color-numberNegative`                                                                  |
| `--color-budgetNumberZero`                  | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-tableTextSubdued`                                                                |
| `--color-budgetNumberNeutral`               | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-tableText`                                                                       |
| `--color-budgetNumberPositive`              | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-budgetNumberNeutral`                                                             |
| `--color-templateNumberFunded`              | `#147d64`   | `#65d6ad`   | `#65d6ad`   | `--color-numberPositive`                                                                  |
| `--color-templateNumberUnderFunded`         | `#b88115`   | `#f5e35d`   | `#fcf088`   |                                                                                           |
| `--color-toBudgetPositive`                  | `#147d64`   | `#65d6ad`   | `#65d6ad`   | `--color-numberPositive`                                                                  |
| `--color-toBudgetZero`                      | `#147d64`   | `#65d6ad`   | `#65d6ad`   | `--color-numberPositive`                                                                  |
| `--color-toBudgetNegative`                  | `#e12d39`   | `#ff9b9b`   | `#ff9b9b`   | `--color-budgetNumberNegative`                                                            |
| `--color-sidebarBackground`                 | `#ffffff`   | `#100f19`   | `#100f19`   |                                                                                           |
| `--color-sidebarItemBackgroundPending`      | `#b88115`   | `#fcf088`   | `#fcf088`   |                                                                                           |
| `--color-sidebarItemBackgroundPositive`     | `#147d64`   | `#27ab83`   | `#3ebd93`   |                                                                                           |
| `--color-sidebarItemBackgroundFailed`       | `#e12d39`   | `#f86a6a`   | `#f86a6a`   |                                                                                           |
| `--color-sidebarItemBackgroundHover`        | `#efedf5`   | `#363142`   | `#23212e`   |                                                                                           |
| `--color-sidebarItemAccentSelected`         | `#5e4c9d`   | `#a293e9`   | `#a49ae8`   | `--color-accent`, readable on `--color-sidebarBackground`                                 |
| `--color-sidebarItemBackgroundSelected`     | `#5e4c9d1f` | `#a293e938` | `#a49ae838` | Mixed from `--color-sidebarItemAccentSelected`                                            |
| `--color-sidebarItemText`                   | `#3d364c`   | `#e8e2f1`   | `#e8e2f1`   |                                                                                           |
| `--color-sidebarItemTextUpdated`            | `#3d364c`   | `#e8e2f1`   | `#e8e2f1`   | `--color-sidebarItemText`                                                                 |
| `--color-sidebarItemTextSelected`           | `#5e4c9d`   | `#a293e9`   | `#a49ae8`   | `--color-sidebarItemAccentSelected`                                                       |
| `--color-sidebarBudgetName`                 | `#232033`   | `#aaa2b8`   | `#aaa2b8`   |                                                                                           |
| `--color-sidebarHeaderText`                 | `#232033`   | `#ffffff`   | `#e8e2f1`   |                                                                                           |
| `--color-sidebarTextSubdued`                | `#585166`   | `#aaa2b8`   | `#aaa2b8`   |                                                                                           |
| `--color-sidebarTextMuted`                  | `#71677f`   | `#938aa5`   | `#938aa5`   |                                                                                           |
| `--color-sidebarTextPositive`               | `#0c6b58`   | `#27ab83`   | `#3ebd93`   | `--color-sidebarItemBackgroundPositive` in Dark and Midnight                              |
| `--color-sidebarTextFailed`                 | `#ab091e`   | `#f86a6a`   | `#f86a6a`   | `--color-sidebarItemBackgroundFailed` in Dark and Midnight                                |
| `--color-sidebarBackgroundFailedSubtle`     | `#e12d3929` | `#f86a6a29` | `#f86a6a29` | Mixed from `--color-sidebarItemBackgroundFailed`                                          |
| `--color-sidebarBorder`                     | `#e5e1eb`   | `#363142`   | `#23212e`   | `--color-border` in Light, `--color-sidebarItemBackgroundHover` in Dark and Midnight      |
| `--color-sidebarControlBackground`          | `#efedf5`   | `#363142`   | `#23212e`   | `--color-sidebarItemBackgroundHover`                                                      |
| `--color-sidebarBrand`                      | `#5e4c9d`   | `#a293e9`   | `#a49ae8`   | `--color-sidebarItemAccentSelected`                                                       |
| `--color-settingsCardBackground`            | `#ffffff`   | `#23212e`   | `#191822`   | `--color-tableBackground`                                                                 |
| `--color-settingsCardBorder`                | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-tableBorder`                                                                     |
| `--color-settingsCardText`                  | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-tableText`                                                                       |
| `--color-settingsCardTextSubdued`           | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-textSecondary`                                                                   |
| `--color-settingsNavItemText`               | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-pageText`                                                                        |
| `--color-settingsNavItemBackgroundHover`    | `#23203314` | `#e8e2f114` | `#e8e2f114` | Mixed from `--color-settingsNavItemText`                                                  |
| `--color-settingsNavItemAccentSelected`     | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentSubtleText`                                                                |
| `--color-settingsNavItemTextSelected`       | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-settingsNavItemAccentSelected`                                                   |
| `--color-settingsNavItemBackgroundSelected` | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-menuBackground`                    | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-menuItemBackgroundHover`           | `#efedf5`   | `#4a445a`   | `#2b2837`   |                                                                                           |
| `--color-menuItemText`                      | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-menuItemTextHover`                 | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-menuItemTextSelected`              | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-menuItemTextHeader`                | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`, readable on `--color-menuBackground`                                    |
| `--color-menuBorder`                        | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-border`                                                                          |
| `--color-menuKeybindingText`                | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`, readable on `--color-menuBackground`                                    |
| `--color-menuAutoCompleteBackground`        | `#232033`   | `#100f19`   | `#100f19`   |                                                                                           |
| `--color-menuAutoCompleteBackgroundHover`   | `#3d364c`   | `#4a445a`   | `#2b2837`   |                                                                                           |
| `--color-menuAutoCompleteText`              | `#ffffff`   | `#c8bed6`   | `#e8e2f1`   |                                                                                           |
| `--color-menuAutoCompleteTextHover`         | `#c6f7e2`   | `#c6f7e2`   | `#c6f7e2`   |                                                                                           |
| `--color-menuAutoCompleteTextHeader`        | `#afa1fa`   | `#a293e9`   | `#a49ae8`   | `--color-accent`, readable on `--color-menuAutoCompleteBackground`                        |
| `--color-menuAutoCompleteItemTextHover`     | `#ffffff`   | `#f3eff8`   | `#f3eff8`   | `--color-menuAutoCompleteText` in Light                                                   |
| `--color-menuAutoCompleteItemText`          | `#ffffff`   | `#e8e2f1`   | `#e8e2f1`   | `--color-menuAutoCompleteText` in Light, `--color-menuItemText` in Dark and Midnight      |
| `--color-modalBackground`                   | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-modalBorder`                       | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-border`                                                                          |
| `--color-mobileHeaderBackground`            | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-mobileHeaderText`                  | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-mobileHeaderTextSubdued`           | `#232033bf` | `#e8e2f1bf` | `#e8e2f1bf` | Mixed from `--color-mobileHeaderText`                                                     |
| `--color-mobileHeaderTextHover`             | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-backgroundSelected`                                                              |
| `--color-mobilePageBackground`              | `#f8f7fb`   | `#191822`   | `#100f19`   |                                                                                           |
| `--color-mobileNavBackground`               | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-mobileNavItem`                     | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-mobileNavItemSelected`             | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-mobileAccountText`                 | `#0b5fa3`   | `#0b5fa3`   | `#0b5fa3`   |                                                                                           |
| `--color-mobileTransactionSelected`         | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-mobileViewTheme`                   | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-mobileHeaderBackground`                                                          |
| `--color-mobileConfigServerViewTheme`       | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-mobileHeaderBackground`                                                          |
| `--color-markdownNormal`                    | `#6655a74d` | `#9a8be04d` | `#a49ae84d` | Mixed from `--color-accent`                                                               |
| `--color-markdownDark`                      | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-markdownLight`                     | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-buttonMenuText`                    | `#efedf5`   | `#c8bed6`   | `#c8bed6`   |                                                                                           |
| `--color-buttonMenuTextHover`               | `#f8f7fb`   | `#c8bed6`   | `#c8bed6`   | `--color-buttonMenuText` in Dark and Midnight                                             |
| `--color-buttonMenuBackground`              | `#00000000` | `#00000000` | `#23212e`   |                                                                                           |
| `--color-buttonMenuBackgroundHover`         | `#c8c8c840` | `#c8c8c840` | `#c8c8c840` |                                                                                           |
| `--color-buttonMenuBorder`                  | `#71677f`   | `#777087`   | `#2b2837`   |                                                                                           |
| `--color-buttonMenuSelectedText`            | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-buttonMenuSelectedTextHover`       | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-buttonMenuSelectedBackground`      | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-buttonMenuSelectedBackgroundHover` | `#564494`   | `#ac9ef4`   | `#b7adfc`   | `--color-accentHover`                                                                     |
| `--color-buttonMenuSelectedBorder`          | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-buttonMenuSelectedBackground`                                                    |
| `--color-buttonPrimaryText`                 | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-buttonPrimaryTextHover`            | `#ffffff`   | `#000000`   | `#000000`   | `--color-buttonPrimaryText`                                                               |
| `--color-buttonPrimaryBackground`           | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-buttonPrimaryBackgroundHover`      | `#564494`   | `#ac9ef4`   | `#b7adfc`   | `--color-accentHover`                                                                     |
| `--color-buttonPrimaryBorder`               | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-buttonPrimaryBackground`                                                         |
| `--color-buttonPrimaryShadow`               | `#0000004d` | `#00000099` | `#00000099` |                                                                                           |
| `--color-buttonPrimaryDisabledText`         | `#585166`   | `#363142`   | `#777087`   |                                                                                           |
| `--color-buttonPrimaryDisabledBackground`   | `#efedf5`   | `#938aa5`   | `#23212e`   |                                                                                           |
| `--color-buttonPrimaryDisabledBorder`       | `#efedf5`   | `#938aa5`   | `#23212e`   | `--color-buttonPrimaryDisabledBackground`                                                 |
| `--color-buttonNormalText`                  | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-buttonNormalTextHover`             | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-buttonNormalBackground`            | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-buttonNormalBackgroundHover`       | `#f8f7fb`   | `#363142`   | `#2b2837`   | `--color-backgroundHover`                                                                 |
| `--color-buttonNormalBorder`                | `#8b8199`   | `#938aa5`   | `#777087`   | `--color-borderStrong`                                                                    |
| `--color-buttonNormalShadow`                | `#00000033` | `#00000066` | `#00000066` |                                                                                           |
| `--color-buttonNormalSelectedText`          | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-buttonNormalSelectedBackground`    | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-buttonNormalDisabledText`          | `#71677f`   | `#777087`   | `#777087`   |                                                                                           |
| `--color-buttonNormalDisabledBackground`    | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-buttonNormalDisabledBorder`        | `#e5e1eb`   | `#777087`   | `#2b2837`   |                                                                                           |
| `--color-calendarText`                      | `#f8f7fb`   | `#f3eff8`   | `#f3eff8`   |                                                                                           |
| `--color-calendarBackground`                | `#232033`   | `#100f19`   | `#23212e`   |                                                                                           |
| `--color-calendarItemText`                  | `#ffffff`   | `#ffffff`   | `#ffffff`   |                                                                                           |
| `--color-calendarItemBackground`            | `#3d364c`   | `#23212e`   | `#2b2837`   |                                                                                           |
| `--color-calendarSelectedBackground`        | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-calendarSelectedText`              | `#ffffff`   | `#000000`   | `#000000`   | Black or white on `--color-calendarSelectedBackground` over `--color-calendarBackground`  |
| `--color-datePickerRangeBackground`         | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-buttonBareText`                    | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-pageText`                                                                        |
| `--color-buttonBareTextHover`               | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-pageText`                                                                        |
| `--color-buttonBareDisabledText`            | `#71677f`   | `#777087`   | `#777087`   | `--color-pageTextSubdued` in Light                                                        |
| `--color-buttonBareBackground`              | `#00000000` | `#00000000` | `#00000000` |                                                                                           |
| `--color-buttonBareDisabledBackground`      | `#00000000` | `#00000000` | `#00000000` | `--color-buttonBareBackground`                                                            |
| `--color-buttonBareBackgroundHover`         | `#6655a71a` | `#b0a1f81a` | `#a69cea1a` | Mixed from `--color-accentText`                                                           |
| `--color-buttonBareBackgroundActive`        | `#6655a729` | `#b0a1f829` | `#a69cea29` | Mixed from `--color-accentText`                                                           |
| `--color-noticeBackground`                  | `#b0ffdf`   | `#00684d`   | `#00684d`   | `--color-success`, as a fill                                                              |
| `--color-noticeBackgroundLight`             | `#dbffef`   | `#004c37`   | `#004c37`   | `--color-success`, as a fill                                                              |
| `--color-noticeText`                        | `#007c5c`   | `#6fe8bc`   | `#6fe8bc`   | `--color-success`, readable as text                                                       |
| `--color-noticeTextLight`                   | `#008160`   | `#45c298`   | `#45c298`   | `--color-success`, readable as text                                                       |
| `--color-noticeTextDark`                    | `#00654b`   | `#bfffe4`   | `#bfffe4`   | `--color-success`, readable as text                                                       |
| `--color-noticeTextMenu`                    | `#8eedc7`   | `#27ab83`   | `#3ebd93`   |                                                                                           |
| `--color-noticeBorder`                      | `#27ab83`   | `#3ebd93`   | `#3ebd93`   | `--color-success`                                                                         |
| `--color-warningBackground`                 | `#ffeaae`   | `#635900`   | `#635900`   | `--color-warning`, as a fill                                                              |
| `--color-warningText`                       | `#816700`   | `#f5e35d`   | `#f5e35d`   | `--color-warning`, readable as text                                                       |
| `--color-warningTextDark`                   | `#6b5500`   | `#fff082`   | `#fff082`   | `--color-warning`, readable as text                                                       |
| `--color-warningBorder`                     | `#e6bb20`   | `#f5e35d`   | `#f5e35d`   | `--color-warning`                                                                         |
| `--color-errorBackground`                   | `#ffe4e1`   | `#a7001d`   | `#a7001d`   | `--color-error`, as a fill                                                                |
| `--color-errorText`                         | `#d1162c`   | `#ffb2ac`   | `#ffb2ac`   | `--color-error`, readable as text                                                         |
| `--color-errorTextDark`                     | `#b1001f`   | `#ffd8d5`   | `#ffd8d5`   | `--color-error`, readable as text                                                         |
| `--color-errorTextDarker`                   | `#b1001f`   | `#ffd8d5`   | `#ffd8d5`   | `--color-errorTextDark`                                                                   |
| `--color-errorTextMenu`                     | `#ff9b9b`   | `#ff9b9b`   | `#ff9b9b`   |                                                                                           |
| `--color-errorBorder`                       | `#e12d39`   | `#e12d39`   | `#e12d39`   | `--color-error`                                                                           |
| `--color-infoBackground`                    | `#ddedff`   | `#005c97`   | `#005c97`   | `--color-info`, as a fill                                                                 |
| `--color-infoText`                          | `#0059a0`   | `#dfefff`   | `#dfefff`   | `--color-info`, readable as text                                                          |
| `--color-upcomingBackground`                | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-upcomingText`                      | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentSubtleText`                                                                |
| `--color-formLabelText`                     | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-formLabelBackground`               | `#ffffff`   | `#23212e`   | `#191822`   | `--color-tableBackground`                                                                 |
| `--color-formInputBackground`               | `#ffffff`   | `#23212e`   | `#191822`   | `--color-background`                                                                      |
| `--color-formInputBackgroundSelected`       | `#ffffff`   | `#363142`   | `#23212e`   |                                                                                           |
| `--color-formInputBackgroundSelection`      | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-formInputBorder`                   | `#8b8199`   | `#4a445a`   | `#363142`   | `--color-borderStrong` in Light, `--color-border` in Dark and Midnight                    |
| `--color-formInputTextReadOnlySelection`    | `#f8f7fb`   | `#23212e`   | `#191822`   |                                                                                           |
| `--color-formInputBorderSelected`           | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-formInputText`                     | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-formInputTextPlaceholder`          | `#71677f`   | `#938aa5`   | `#aaa2b8`   | `--color-textTertiary`                                                                    |
| `--color-formInputTextPlaceholderSelected`  | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-textSecondary`                                                                   |
| `--color-formInputShadowSelected`           | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-formInputTextHighlight`            | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentText`                                                                      |
| `--color-checkboxText`                      | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-checkboxBackgroundSelected`        | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-checkboxBorderSelected`            | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-checkboxShadowSelected`            | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-checkboxToggleBackground`          | `#747c8b`   | `#2b2837`   | `#777087`   |                                                                                           |
| `--color-checkboxToggleBackgroundSelected`  | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-checkboxToggleDisabled`            | `#bdc5cf`   | `#938aa5`   | `#23212e`   |                                                                                           |
| `--color-pillBackground`                    | `#efedf5`   | `#23212e`   | `#2b2837`   |                                                                                           |
| `--color-pillBackgroundLight`               | `#f8f7fb`   | `#100f19`   | `#100f19`   |                                                                                           |
| `--color-pillText`                          | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-pillTextHighlighted`               | `#584697`   | `#a293e9`   | `#a49ae8`   | `--color-accent`, readable on `--color-pillBackgroundLight`                               |
| `--color-pillBorder`                        | `#e5e1eb`   | `#363142`   | `#2b2837`   |                                                                                           |
| `--color-pillBorderDark`                    | `#8b8199`   | `#938aa5`   | `#777087`   | `--color-borderStrong`                                                                    |
| `--color-pillBackgroundSelected`            | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-pillTextSelected`                  | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentSubtleText`                                                                |
| `--color-pillBorderSelected`                | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accentBorder`                                                                    |
| `--color-reportsRed`                        | `#f86a6a`   | `#f86a6a`   | `#f86a6a`   |                                                                                           |
| `--color-reportsBlue`                       | `#40a5f7`   | `#40a5f7`   | `#40a5f7`   |                                                                                           |
| `--color-reportsGreen`                      | `#3ebd93`   | `#3ebd93`   | `#3ebd93`   |                                                                                           |
| `--color-reportsGray`                       | `#747c8b`   | `#747c8b`   | `#747c8b`   |                                                                                           |
| `--color-reportsLabel`                      | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-reportsInnerLabel`                 | `#243b53`   | `#243b53`   | `#243b53`   |                                                                                           |
| `--color-reportsNumberPositive`             | `#147d64`   | `#65d6ad`   | `#65d6ad`   | `--color-numberPositive`                                                                  |
| `--color-reportsNumberNegative`             | `#e12d39`   | `#ff9b9b`   | `#ff9b9b`   | `--color-numberNegative`                                                                  |
| `--color-reportsNumberNeutral`              | `#585166`   | `#aaa2b8`   | `#c8bed6`   | `--color-numberNeutral`                                                                   |
| `--color-reportsChartFill`                  | `#147d64`   | `#65d6ad`   | `#65d6ad`   | `--color-reportsNumberPositive`                                                           |
| `--color-noteTagBackground`                 | `#ebeaf5`   | `#413c5b`   | `#3c3953`   | `--color-accentSubtle`                                                                    |
| `--color-noteTagBackgroundHover`            | `#f5f4fa`   | `#322f45`   | `#2b293b`   | Mixed from `--color-accentSubtle` and `--color-tableBackground`                           |
| `--color-noteTagText`                       | `#6655a7`   | `#b0a1f8`   | `#a69cea`   | `--color-accentSubtleText`                                                                |
| `--color-budgetCurrentMonth`                | `#ffffff`   | `#23212e`   | `#191822`   | `--color-tableBackground`                                                                 |
| `--color-budgetOtherMonth`                  | `#f8f7fb`   | `#100f19`   | `#23212e`   |                                                                                           |
| `--color-budgetHeaderCurrentMonth`          | `#f8f7fb`   | `#363142`   | `#100f19`   | `--color-budgetOtherMonth` in Light, `--color-tableHeaderBackground` in Dark and Midnight |
| `--color-budgetHeaderOtherMonth`            | `#efedf5`   | `#23212e`   | `#191822`   |                                                                                           |
| `--color-floatingActionBarBackground`       | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-accent`                                                                          |
| `--color-floatingActionBarBorder`           | `#6655a7`   | `#9a8be0`   | `#a49ae8`   | `--color-floatingActionBarBackground`                                                     |
| `--color-floatingActionBarText`             | `#ffffff`   | `#000000`   | `#000000`   | `--color-accentContrast`                                                                  |
| `--color-tooltipText`                       | `#232033`   | `#e8e2f1`   | `#e8e2f1`   | `--color-text`                                                                            |
| `--color-tooltipBackground`                 | `#ffffff`   | `#2b2837`   | `#23212e`   | `--color-backgroundRaised`                                                                |
| `--color-tooltipBorder`                     | `#e5e1eb`   | `#4a445a`   | `#363142`   | `--color-border`                                                                          |
| `--color-calendarCellBackground`            | `#efedf5`   | `#100f19`   | `#100f19`   |                                                                                           |
| `--color-overlayBackground`                 | `#0000004d` | `#0000004d` | `#0000004d` |                                                                                           |
| `--color-chartQual1`                        | `#45b29d`   | `#45b29d`   | `#45b29d`   |                                                                                           |
| `--color-chartQual2`                        | `#efc94c`   | `#efc94c`   | `#efc94c`   |                                                                                           |
| `--color-chartQual3`                        | `#e27a3f`   | `#e27a3f`   | `#e27a3f`   |                                                                                           |
| `--color-chartQual4`                        | `#df5a49`   | `#df5a49`   | `#df5a49`   |                                                                                           |
| `--color-chartQual5`                        | `#5f91b8`   | `#5f91b8`   | `#5f91b8`   |                                                                                           |
| `--color-chartQual6`                        | `#e2a37f`   | `#e2a37f`   | `#e2a37f`   |                                                                                           |
| `--color-chartQual7`                        | `#55dbc1`   | `#55dbc1`   | `#55dbc1`   |                                                                                           |
| `--color-chartQual8`                        | `#efda97`   | `#efda97`   | `#efda97`   |                                                                                           |
| `--color-chartQual9`                        | `#df948a`   | `#df948a`   | `#df948a`   |                                                                                           |

_This page is generated from the theme source in `packages/component-library/src/themes/source/colors.ts`._
