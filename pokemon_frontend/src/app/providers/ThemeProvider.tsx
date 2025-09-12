import { ThemeProvider as TP } from 'next-themes';

import { type ThemeProviderProps } from 'next-themes';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <TP {...props}>{children}</TP>;
}
