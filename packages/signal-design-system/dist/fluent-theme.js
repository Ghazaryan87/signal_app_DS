import { createDarkTheme, createLightTheme, } from '@fluentui/react-components';
/** 16-step brand ramp generated from Signal Teal (YourCompass Foundations spec). */
export const signalBrandVariants = {
    10: '#04201C',
    20: '#052B26',
    30: '#073A33',
    40: '#0A463E',
    50: '#0B524A',
    60: '#0C5A4F',
    70: '#0C7565',
    80: '#0E927C',
    90: '#11B095',
    100: '#1ABFA3',
    110: '#25CBB2',
    120: '#43D6BF',
    130: '#57DDC8',
    140: '#92EBDB',
    150: '#C3F4EB',
    160: '#E6FBF7',
};
const lightBase = createLightTheme(signalBrandVariants);
const darkBase = createDarkTheme(signalBrandVariants);
/** Fluent theme aligned to --signal-* semantic tokens (light). */
export const signalLightTheme = {
    ...lightBase,
    colorNeutralBackground1: '#FFFFFF',
    colorNeutralBackground2: '#F5F8FA',
    colorNeutralBackground3: '#EBF0F4',
    colorNeutralForeground1: '#121A21',
    colorNeutralForeground2: '#495562',
    colorNeutralForeground3: '#63717F',
    colorNeutralStroke1: '#D2DBE3',
    colorNeutralStroke2: '#E0E7ED',
    borderRadiusSmall: '4px',
    borderRadiusMedium: '6px',
    borderRadiusLarge: '12px',
    borderRadiusXLarge: '16px',
    fontFamilyBase: '"Hanken Grotesk", ui-sans-serif, system-ui, sans-serif',
    fontFamilyMonospace: '"JetBrains Mono", ui-monospace, monospace',
};
/** Fluent theme aligned to --signal-* semantic tokens (dark). */
export const signalDarkTheme = {
    ...darkBase,
    colorNeutralBackground1: '#121A21',
    colorNeutralBackground2: '#0B1116',
    colorNeutralBackground3: '#060A0D',
    colorNeutralForeground1: '#F5F8FA',
    colorNeutralForeground2: '#B4C0CB',
    colorNeutralForeground3: '#8A97A5',
    colorNeutralStroke1: '#353F4A',
    colorNeutralStroke2: '#232C35',
    borderRadiusSmall: '4px',
    borderRadiusMedium: '6px',
    borderRadiusLarge: '12px',
    borderRadiusXLarge: '16px',
    fontFamilyBase: '"Hanken Grotesk", ui-sans-serif, system-ui, sans-serif',
    fontFamilyMonospace: '"JetBrains Mono", ui-monospace, monospace',
};
export function resolveSignalFluentTheme(isDark) {
    return isDark ? signalDarkTheme : signalLightTheme;
}
