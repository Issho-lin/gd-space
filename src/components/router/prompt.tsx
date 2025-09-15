/*
 * @Author: linqibin
 * @Date: 2024-01-23 09:24:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 14:37:47
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import React, { useCallback, useEffect, useRef } from 'react'
import { history } from '@/utils/history'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Blocker, Location } from 'history'

type Props = {
  when: boolean
  message?: string | ((location: Location) => boolean) | ((location: Location) => Promise<boolean>)
}

const Prompt: React.FC<Props> = ({ message, when }) => {
  const location = useLocation()
  const navigate = useNavigate()

  // 存储关闭阻止页面切换的方法（调用此方法将关闭阻止页面切换）
  const unblock = useRef<any>(null)

  // 阻止页面卸载
  const beforeUnload = useCallback((event: any) => {
    console.log(event)
    event.preventDefault()
    event.returnValue = ''
  }, [])

  // 关闭阻止页面切换
  const closeBlockPageSwitching = useCallback(() => {
    if (unblock.current) {
      unblock.current()
      unblock.current = null
      window.removeEventListener('beforeunload', beforeUnload)
    }
  }, [beforeUnload])

  // 关闭阻止页面切换，并跳转
  const closeBlockAndNavigate = useCallback(
    (nextLocation: Location) => {
      closeBlockPageSwitching()
      navigate(nextLocation)
    },
    [closeBlockPageSwitching, navigate],
  )

  // 页面切换时的回调
  const handlePageChange: Blocker = useCallback(
    async ({ location: nextLocation }) => {
      // 是否关闭切换限制并跳转
      let toNext: boolean = false

      if (message) {
        if (typeof message === 'string') {
          // toNext = confirm(message)
        } else {
          toNext = await message(nextLocation)
        }
      } else {
        // toNext = confirm('是否放弃更改')
      }
      if (toNext) {
        closeBlockAndNavigate(nextLocation)
      }
    },
    [closeBlockAndNavigate, message],
  )

  // 监听when 和 pathname 变化，当发生变化时判断是否需要开启block navigate.
  useEffect(() => {
    if (when && !unblock.current) {
      // 阻塞页面跳转（history行为）
      unblock.current = history.block(handlePageChange)
      window.addEventListener('beforeunload', beforeUnload)
    }
    return () => {
      if (when) {
        closeBlockPageSwitching()
      }
    }
  }, [location.pathname, handlePageChange, closeBlockPageSwitching, beforeUnload, when])

  return <></>
}

export default Prompt
