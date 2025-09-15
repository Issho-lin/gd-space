import { useStyleStore } from '@store/style'
import { useMemo } from 'react'

export enum DirKey {
  LR = 'LR',
  TB = 'TB',
}

export enum ExpressionKey {
  OPERATOR = 'operator',
  SUBITEM = 'subitem',
  CUSTOM = 'custom',
}

export function useColor() {
  const theme = useStyleStore((state) => state.theme)
  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        xAxisLabel: '#ffffffcc',
        xAxisLine: 'rgba(103, 160, 255, 0.48)',
        nameText: '#ffffffcc',
        yAxisLabel: '#ffffffcc',
        yAxisLine: 'rgba(103, 160, 255, 0.48)',
        ySplitLine: 'rgba(103, 160, 255, 0.15)',
        legendText: '#ffffff',
      }
    }
    return {
      xAxisLabel: '#A2A2A2',
      xAxisLine: 'rgba(103, 160, 255, 0.48)',
      nameText: '#666666',
      yAxisLabel: '#A2A2A2',
      yAxisLine: 'rgba(103, 160, 255, 0.48)',
      ySplitLine: 'rgba(103, 160, 255, 0.28)',
      legendText: '#181818',
    }
  }, [theme])
  return color
}
