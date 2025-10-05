// Police Dashboard Theme Extensions
// Building on the existing tourist safety theme with police-specific enhancements

import { theme } from './theme.js';

export const policeTheme = {
  // Additional colors for police dashboard
  colors: {
    ...theme.colors,
    police: {
      50: '#e5f6ff',
      100: '#ccedff', 
      200: '#99dbff',
      300: '#66c9ff',
      400: '#33b7ff',
      500: '#0096C7', // Sky Blue for police
      600: '#0078a0',
      700: '#005a78',
      800: '#003c50',
      900: '#001e28',
    },
    alert: {
      critical: '#E9732D', // Burnt Orange for critical alerts
      high: '#ba5c24',     // Darker Burnt Orange for high priority  
      medium: '#f7a787',   // Lighter Burnt Orange for medium priority
      low: '#35B5AE',      // Teal for low priority
    },
    status: {
      online: '#35B5AE',   // Teal for online/safe
      offline: '#4A5A6A',  // Slate Gray for offline
      warning: '#E9732D',  // Burnt Orange for warnings
      danger: '#ba5c24',   // Dark Burnt Orange for danger
    }
  },

  // Police dashboard specific gradients
  gradients: {
    ...theme.gradients,
    police: 'linear-gradient(135deg, #0096C7 0%, #003c50 100%)', // Sky Blue to dark
    alert: 'linear-gradient(135deg, #E9732D 0%, #ba5c24 100%)', // Burnt Orange gradient
    status: 'linear-gradient(135deg, #35B5AE 0%, #2a918c 100%)', // Teal gradient
  },

  // Component variants for police dashboard
  components: {
    ...theme.components,
    alertCard: {
      critical: {
        background: 'linear-gradient(135deg, rgba(233, 115, 45, 0.1) 0%, rgba(186, 92, 36, 0.05) 100%)', // Burnt Orange
        border: '1px solid rgba(233, 115, 45, 0.3)',
        borderRadius: '12px',
        padding: '16px',
        backdropFilter: 'blur(10px)',
      },
      high: {
        background: 'linear-gradient(135deg, rgba(247, 167, 135, 0.1) 0%, rgba(233, 115, 45, 0.05) 100%)', // Lighter Burnt Orange
        border: '1px solid rgba(247, 167, 135, 0.3)',
        borderRadius: '12px', 
        padding: '16px',
        backdropFilter: 'blur(10px)',
      }
    },
    statusBadge: {
      safe: {
        background: '#35B5AE', // Teal
        color: '#ffffff',
        borderRadius: '6px',
        padding: '4px 8px',
        fontSize: '12px',
        fontWeight: '600',
      },
      moderate: {
        background: '#E9732D', // Burnt Orange
        color: '#ffffff', 
        borderRadius: '6px',
        padding: '4px 8px',
        fontSize: '12px',
        fontWeight: '600',
      },
      danger: {
        background: '#ba5c24', // Dark Burnt Orange
        color: '#ffffff',
        borderRadius: '6px', 
        padding: '4px 8px',
        fontSize: '12px',
        fontWeight: '600',
      }
    }
  }
};

export default policeTheme;