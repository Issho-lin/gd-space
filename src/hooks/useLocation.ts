/*
 * @Author: linqibin
 * @Date: 2024-01-26 14:22:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:35:58
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'

export default function useMyLocation<T = any>() {
    const location = useLocation()
    const [searchParams] = useSearchParams()

    const query = useMemo<T>(() => {
        const params: any = {}
        for (const [key, value] of searchParams.entries()) {
            params[key] = value
        }
        return params
    }, [searchParams])

    return {
        ...location,
        state: location.state ?? {},
        query
    }
}