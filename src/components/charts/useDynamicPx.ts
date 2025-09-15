/*
 * @Author: liuyue
 * @Date: 2022-06-16 14:29:33
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-16 14:53:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { useCallback, useEffect, useState } from 'react'
export function useDynamicPx(px: number) {
  const [dynamicPx, setDynamicPx] = useState<number>((window.innerWidth / 1920) * px)

  const onResize = useCallback(() => {
    setDynamicPx((window.innerWidth / 1920) * px)
  }, [px])

  useEffect(() => {
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [onResize])

  return dynamicPx
}
