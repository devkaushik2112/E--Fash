// Theme utility styles for consistent theming across components

export const buttonStyles = {
  primary: {
    backgroundColor: 'var(--primary-600)',
    color: 'white',
  },
  secondary: {
    backgroundColor: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-primary)',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--primary-600)',
    border: '1px solid var(--primary-600)',
  },
  danger: {
    backgroundColor: 'var(--error)',
    color: 'white',
  },
};

export const cardStyles = {
  backgroundColor: 'var(--card-bg)',
  boxShadow: 'var(--shadow-md)',
};

export const inputStyles = {
  backgroundColor: 'var(--input-bg)',
  border: '1px solid var(--input-border)',
  color: 'var(--text-primary)',
};

export const textStyles = {
  primary: { color: 'var(--text-primary)' },
  secondary: { color: 'var(--text-secondary)' },
  tertiary: { color: 'var(--text-tertiary)' },
  muted: { color: 'var(--text-muted)' },
};

export const bgStyles = {
  primary: { backgroundColor: 'var(--bg-primary)' },
  secondary: { backgroundColor: 'var(--bg-secondary)' },
  tertiary: { backgroundColor: 'var(--bg-tertiary)' },
};

export const borderStyles = {
  primary: { borderColor: 'var(--border-primary)' },
  secondary: { borderColor: 'var(--border-secondary)' },
};

// Made with Bob
