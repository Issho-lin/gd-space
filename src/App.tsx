/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 14:39:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import Router from '@/router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import dayjs from 'dayjs'
import localeData from 'dayjs/plugin/localeData'
import weekday from 'dayjs/plugin/weekday'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import 'dayjs/locale/zh-cn'
import { Light, LightComponents, Dark, DarkComponents } from './theme'
import { useStyleStore } from '@store/style'
import { useCallback, useEffect, useMemo } from 'react'
import './style/antd.less'
import './style/antd.light.less'
import './style/antd.dark.less'
import Helmet from './wrappers/helmet'
import Cache from './utils/cache'
import { EventEmitter } from '@/utils/events'

window.easyEmitter = new EventEmitter()
window.ezuikitEmitter = new EventEmitter()

dayjs.locale('zh-cn')
dayjs.extend(localeData)
dayjs.extend(weekday)
dayjs.extend(customParseFormat)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      cacheTime: 0,
    },
  },
})

function App() {
  const curTheme = useStyleStore((state) => state.theme)
  useEffect(() => {
    document.documentElement.setAttribute('theme', curTheme)
  }, [curTheme])

  const themeConfig = useMemo(() => {
    if (curTheme === 'dark') {
      return {
        algorithm: theme.darkAlgorithm,
        token: Dark,
        components: DarkComponents,
      }
    }
    return {
      algorithm: theme.defaultAlgorithm,
      token: Light,
      components: LightComponents,
    }
  }, [curTheme])

  const onVisibilitychange = useCallback(() => {
    console.log(document.hidden)
    Cache.set('document.hidden', '1')
  }, [])

  useEffect(() => {
    document.addEventListener('visibilitychange', onVisibilitychange)

    return () => {
      document.removeEventListener('visibilitychange', onVisibilitychange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Helmet>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider locale={zhCN} theme={themeConfig}>
          <Router />
        </ConfigProvider>
      </QueryClientProvider>
    </Helmet>
  )
}

export default App
