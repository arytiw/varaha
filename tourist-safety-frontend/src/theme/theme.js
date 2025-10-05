// Tourist Safety System Theme Configuration
// Modern 2025 design with glassmorphism and gradient aesthetics

export const theme = {
  // Color Palette - Tourism + Safety Dashboard
  colors: {
    primary: {
      50: '#e6f7f6',
      100: '#ccefed',
      200: '#99dfdb',
      300: '#66cfc9',
      400: '#33bfb7',
      500: '#35B5AE', // Teal Green - Main brand/safety tone
      600: '#2a918c',
      700: '#206d69',
      800: '#154946',
      900: '#0b2423',
    },
    secondary: {
      50: '#f0f4f8',
      100: '#e1e9f1',
      200: '#c3d3e3',
      300: '#a5bdd5',
      400: '#87a7c7',
      500: '#4A5A6A', // Slate Gray - Neutral background
      600: '#3b4855',
      700: '#2c3640',
      800: '#1e242a',
      900: '#0f1215',
    },
    accent: {
      50: '#e5f6ff',
      100: '#ccedff',
      200: '#99dbff',
      300: '#66c9ff',
      400: '#33b7ff',
      500: '#0096C7', // Sky Blue - Travel, openness, trust
      600: '#0078a0',
      700: '#005a78',
      800: '#003c50',
      900: '#001e28',
    },
    danger: {
      50: '#fef4f0',
      100: '#fde9e1',
      200: '#fbd3c3',
      300: '#f9bda5',
      400: '#f7a787',
      500: '#E9732D', // Burnt Orange - Alerts & urgent calls-to-action
      600: '#ba5c24',
      700: '#8c451b',
      800: '#5d2e12',
      900: '#2f1709',
    },
    success: {
      50: '#e6f7f6',
      100: '#ccefed',
      200: '#99dfdb',
      300: '#66cfc9',
      400: '#33bfb7',
      500: '#35B5AE', // Using Teal Green for success
      600: '#2a918c',
      700: '#206d69',
      800: '#154946',
      900: '#0b2423',
    },
    warning: {
      50: '#fef4f0',
      100: '#fde9e1',
      200: '#fbd3c3',
      300: '#f9bda5',
      400: '#f7a787',
      500: '#E9732D', // Burnt Orange for warnings
      600: '#ba5c24',
      700: '#8c451b',
      800: '#5d2e12',
      900: '#2f1709',
    },
    neutral: {
      50: '#fefdfb',
      100: '#fdfbf7',
      200: '#fbf7ef',
      300: '#f9f3e7',
      400: '#f7efdf',
      500: '#F9DBA9', // Sand Beige - Warmth, hospitality
      600: '#c7af87',
      700: '#958365',
      800: '#635743',
      900: '#322c22',
    }
  },

  // Typography
  typography: {
    fontFamily: {
      primary: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      secondary: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      mono: ['JetBrains Mono', 'Monaco', 'Consolas', 'monospace']
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.5rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.75rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '1' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
    },
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    }
  },

  // Spacing
  spacing: {
    px: '1px',
    0: '0',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    11: '2.75rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem',
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '2px',
    DEFAULT: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    '2xl': '16px',
    '3xl': '24px',
    full: '9999px',
  },

  // Shadows
  boxShadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
    glow: '0 0 20px rgba(53, 181, 174, 0.3)', // Teal glow
  },

  // Gradients - Tourism + Safety Theme
  gradients: {
    primary: 'linear-gradient(135deg, #35B5AE 0%, #0096C7 100%)', // Teal to Sky Blue
    secondary: 'linear-gradient(135deg, #4A5A6A 0%, #35B5AE 100%)', // Slate to Teal
    accent: 'linear-gradient(135deg, #0096C7 0%, #F9DBA9 100%)', // Sky Blue to Sand Beige
    danger: 'linear-gradient(135deg, #E9732D 0%, #ba5c24 100%)', // Burnt Orange gradient
    success: 'linear-gradient(135deg, #35B5AE 0%, #2a918c 100%)', // Teal gradient
    warning: 'linear-gradient(135deg, #E9732D 0%, #f7a787 100%)', // Burnt Orange to lighter
    glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
    hero: 'linear-gradient(135deg, rgba(53, 181, 174, 0.1) 0%, rgba(0, 150, 199, 0.1) 50%, rgba(249, 219, 169, 0.1) 100%)', // Teal, Sky Blue, Sand Beige
  },

  // Glassmorphism Effects
  glass: {
    light: {
      background: 'rgba(255, 255, 255, 0.25)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    },
    medium: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(15px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    dark: {
      background: 'rgba(0, 0, 0, 0.25)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.18)',
    }
  },

  // Animation Durations
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
      slower: '750ms',
    },
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    }
  },

  // Component Variants
  components: {
    button: {
      primary: {
        background: 'linear-gradient(135deg, #35B5AE 0%, #0096C7 100%)', // Teal to Sky Blue
        color: '#ffffff',
        border: 'none',
        borderRadius: '12px',
        padding: '12px 24px',
        fontWeight: '600',
        fontSize: '16px',
        boxShadow: '0 4px 15px rgba(53, 181, 174, 0.3)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      secondary: {
        background: 'rgba(74, 90, 106, 0.1)', // Slate Gray background
        color: '#4A5A6A',
        border: '1px solid rgba(74, 90, 106, 0.2)',
        borderRadius: '12px',
        padding: '12px 24px',
        fontWeight: '500',
        fontSize: '16px',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      danger: {
        background: 'linear-gradient(135deg, #E9732D 0%, #ba5c24 100%)', // Burnt Orange
        color: '#ffffff',
        border: 'none',
        borderRadius: '12px',
        padding: '12px 24px',
        fontWeight: '600',
        fontSize: '16px',
        boxShadow: '0 4px 15px rgba(233, 115, 45, 0.3)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }
    },
    card: {
      glass: {
        background: 'rgba(249, 219, 169, 0.25)', // Sand Beige glass effect
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(249, 219, 169, 0.18)',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 32px 0 rgba(74, 90, 106, 0.37)',
      },
      gradient: {
        background: 'linear-gradient(135deg, #35B5AE 0%, #0096C7 100%)', // Teal to Sky Blue
        color: '#ffffff',
        border: 'none',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 10px 25px rgba(53, 181, 174, 0.2)',
      }
    }
  }
};

export default theme;