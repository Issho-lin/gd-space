/*
 * @Author: linqibin
 * @Date: 2024-03-01 10:05:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 14:28:51
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { useStyleStore } from '@store/style'
import { useMemo } from 'react'

export function useColor() {
    const theme = useStyleStore(state => state.theme)
    const color = useMemo(() => {
        if (theme === 'dark') {
            return {
                xAxisLabel: '#ffffffcc',
                xAxisLine: 'rgba(103, 160, 255, 0.48)',
                nameText: '#ffffffcc',
                yAxisLabel: '#ffffffcc',
                yAxisLine: 'rgba(103, 160, 255, 0.48)',
                ySplitLine: 'rgba(103, 160, 255, 0.48)',
                legend: '#ffffffcc'
            }
        }
        return {
            xAxisLabel: '#A2A2A2',
            xAxisLine: 'rgba(103, 160, 255, 0.48)',
            nameText: '#666666',
            yAxisLabel: '#A2A2A2',
            yAxisLine: 'rgba(103, 160, 255, 0.48)',
            ySplitLine: 'rgba(103, 160, 255, 0.48)',
            legend: '#303030'
        }
    }, [theme])
    return color
}