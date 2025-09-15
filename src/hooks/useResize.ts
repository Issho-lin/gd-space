/*
 * @Author: linqibin
 * @Date: 2022-02-14 16:02:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 15:08:58
 * @Description: 监听窗口resize事件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
// import { useModel } from 'umi'
import throttle from 'lodash/throttle'
import { useSubMenuStore } from '@store/menu'

export default function useResize(onResize?: () => void, onCollapse?: boolean) {
  // const { collapsed } = useModel('useCollapse')
  const collapsed = useSubMenuStore(state => state.collapsed)
  const [size, setSize] = useState(innerWidth)
  const handleResize = useMemo(() => {
    return throttle(
      () => {
        setSize(innerWidth)
        onResize?.()
      },
      500,
      { trailing: false },
    )
  }, [onResize])

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize])

  useEffect(() => {
    if (!onCollapse) {
      return
    }
    setTimeout(() => {
      onResize?.()
    }, 500)
  }, [onResize, collapsed, onCollapse])

  return [size]
}
