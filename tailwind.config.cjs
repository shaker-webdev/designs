/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    important: true,
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            screens: {
                sm: '550px',
                md: '768px',
                lg: '976px',
                xl: '1250px',
                xxl: '1440px',
                xxxl: '1680px',
            },
            fontSize: {
                'reg-10': [
                    '0.625rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                    },
                ],
                'med-10': [
                    '0.625rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                    },
                ],
                'semi-10': [
                    '0.625rem',
                    {
                        lineHeight: '1.6',
                        fontWeight: '600',
                    },
                ],
                'bold-10': [
                    '0.625rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                    },
                ],
                'reg-12': [
                    '0.8125rem',
                    {
                        lineHeight: '16px',
                        fontWeight: '400',
                    },
                ],
                'med-12': [
                    '0.8125rem',
                    {
                        lineHeight: '16px',
                        fontWeight: '475',
                    },
                ],
                'semi-12': [
                    '0.8125rem',
                    {
                        lineHeight: '16px',
                        fontWeight: '600',
                    },
                ],
                'bold-12': [
                    '0.8125rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                    },
                ],
                'reg-13': [
                    '0.8125rem',
                    {
                        lineHeight: '18px',
                        fontWeight: '400',
                    },
                ],
                'med-13': [
                    '0.8125rem',
                    {
                        lineHeight: '18px',
                        fontWeight: '475',
                    },
                ],
                'semi-13': [
                    '0.8125rem',
                    {
                        lineHeight: '18px',
                        fontWeight: '600',
                        letterSpacing: '-0.02px',
                    },
                ],
                'bold-13': [
                    '0.8125rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                    },
                ],
                'reg-14': [
                    '0.875rem',
                    {
                        lineHeight: '20px',
                        fontWeight: '400',
                        letterSpacing: '-0.05px',
                    },
                ],
                'med-14': [
                    '0.875rem',
                    {
                        lineHeight: '20px',
                        fontWeight: '475',
                        letterSpacing: '-0.05px',
                    },
                ],
                'semi-14': [
                    '0.875rem',
                    {
                        lineHeight: '20px',
                        fontWeight: '550',
                        letterSpacing: '-0.02px',
                    },
                ],
                'bold-14': [
                    '0.875rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.05px',
                    },
                ],
                'reg-16': [
                    '1rem',
                    {
                        lineHeight: '22px',
                        fontWeight: '400',
                        letterSpacing: '-0.18px',
                    },
                ],
                'med-16': [
                    '1rem',
                    {
                        lineHeight: '22px',
                        fontWeight: '475',
                        letterSpacing: '-0.18px',
                    },
                ],
                'semi-16': [
                    '1rem',
                    {
                        lineHeight: '22px',
                        fontWeight: '600',
                        letterSpacing: '-0.18px',
                    },
                ],
                'bold-16': [
                    '1rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.18px',
                    },
                ],
                'reg-18': [
                    '1.125rem',
                    {
                        lineHeight: '24px',
                        fontWeight: '400',
                        letterSpacing: '-0.26px',
                    },
                ],
                'med-18': [
                    '1.125rem',
                    {
                        lineHeight: '24px',
                        fontWeight: '475',
                        letterSpacing: '-0.26px',
                    },
                ],
                'semi-18': [
                    '1.125rem',
                    {
                        lineHeight: '24px',
                        fontWeight: '600',
                        letterSpacing: '-0.26px',
                    },
                ],
                'bold-18': [
                    '1.125rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.26px',
                    },
                ],
                'reg-20': [
                    '1.25rem',
                    {
                        lineHeight: '28px',
                        fontWeight: '400',
                        letterSpacing: '-0.4px',
                    },
                ],
                'med-20': [
                    '1.25rem',
                    {
                        lineHeight: '28px',
                        fontWeight: '475',
                        letterSpacing: '-0.4px',
                    },
                ],
                'semi-20': [
                    '1.25rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-0.4px',
                    },
                ],
                'bold-20': [
                    '1.25rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.4px',
                    },
                ],
                'reg-24': [
                    '1.5rem',
                    {
                        lineHeight: '32px',
                        fontWeight: '400',
                        letterSpacing: '-0.72px',
                    },
                ],
                'med-24': [
                    '1.5rem',
                    {
                        lineHeight: '28px',
                        fontWeight: '475',
                        letterSpacing: '-0.72px',
                    },
                ],
                'semi-24': [
                    '1.5rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-0.72px',
                    },
                ],
                'bold-24': [
                    '1.5rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.48px',
                    },
                ],
                'reg-32': [
                    '2rem',
                    {
                        lineHeight: '40px',
                        fontWeight: '400',
                        letterSpacing: '-0.96px',
                    },
                ],
                'med-32': [
                    '2rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                        letterSpacing: '-0.96px',
                    },
                ],
                'semi-32': [
                    '2rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-0.96px',
                    },
                ],
                'bold-32': [
                    '2rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-0.96px',
                    },
                ],
                'reg-36': [
                    '2.25rem',
                    {
                        lineHeight: '44px',
                        fontWeight: '400',
                        letterSpacing: '-1.08px',
                    },
                ],
                'med-36': [
                    '2.25rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                        letterSpacing: '-1.08px',
                    },
                ],
                'semi-36': [
                    '2.25rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-1.08px',
                    },
                ],
                'bold-36': [
                    '2.25rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-1.08px',
                    },
                ],
                'reg-48': [
                    '3rem',
                    {
                        lineHeight: '72px',
                        fontWeight: '400',
                        letterSpacing: '-1.44px',
                    },
                ],
                'med-48': [
                    '3rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                        letterSpacing: '-1.44px',
                    },
                ],
                'semi-48': [
                    '3rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-1.44px',
                    },
                ],
                'bold-48': [
                    '3rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-1.44px',
                    },
                ],
                'reg-60': [
                    '3.75rem',
                    {
                        lineHeight: '90px',
                        fontWeight: '400',
                        letterSpacing: '-1.8px',
                    },
                ],
                'med-60': [
                    '3.75rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                        letterSpacing: '-1.8px',
                    },
                ],
                'semi-60': [
                    '3.75rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-1.8px',
                    },
                ],
                'bold-60': [
                    '3.75rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-1.8px',
                    },
                ],
                'reg-72': [
                    '4.5rem',
                    {
                        lineHeight: '108px',
                        fontWeight: '400',
                        letterSpacing: '-2.16px',
                    },
                ],
                'med-72': [
                    '4.5rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '475',
                        letterSpacing: '-2.16px',
                    },
                ],
                'semi-72': [
                    '4.5rem',
                    {
                        lineHeight: '1.2',
                        fontWeight: '600',
                        letterSpacing: '-2.16px',
                    },
                ],
                'bold-72': [
                    '4.5rem',
                    {
                        lineHeight: '1.1',
                        fontWeight: '700',
                        letterSpacing: '-2.16px',
                    },
                ],
            },
            boxShadow: {
                custom: '1px 1px 5px 2px rgba(0, 0, 0, 0.25)',
            },
            colors: {
                primary: '#FF7043',
                'primary-light': '#FF8A65',
                'primary-surface': '#FF704320',
                secondary: '#cc5b39',
                tertiary: {
                    light: '#0038FF',
                    dark: '#81D9FF',
                },
                border: {
                    light: '#3F5F6F',
                    dark: '#DBDBDB',
                },
                danger: '#EC221F',
                success: '#00C108',
                warning: '#FFCC00',
                info: '#0038ff',
                blue: '#1fb6ff',
                purple: '#9E00FF',
                pink: '#ff49db',
                orange: '#ff7849',
                green: '#13ce66',
                yellow: '#ffc82c',
                gray: {
                    100: '#EFEFEF',
                    200: '#DBDBDB',
                    300: '#C7C7C7',
                    400: '#ABACAC',
                    500: '#9E9E9E',
                    600: '#898C8E',
                    700: '#686F73',
                    800: '#4C575D',
                    900: '#263238',
                },
                sidebar: {
                    DEFAULT: '#263238',
                    foreground: '#fff',
                    primary: '#263238',
                    'primary-foreground': '#FF7043',
                    accent: '#FF704350',
                    'accent-foreground': '#FF7043',
                    border: '#FF7043',
                    ring: '#FF7043',
                },
            },
            fontFamily: {
                sans: ['Graphik', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
        },
    },
    plugins: [require('tailwindcss-animate')],
};
