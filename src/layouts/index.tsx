/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:11:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 09:41:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useLocation, useOutlet } from 'react-router-dom'
import { Layout as AntdLayout, theme } from 'antd'
import SubMenu from './subMenu'
import SubHeader from './subHeader'
import Tabs from './tabs'
import { useEffect, useMemo } from 'react'
import { useModuleStore } from '@store/module'
import styles from './index.module.less'
import { useUserResStore } from '@store/user'
import { useSubMenuStore } from '@store/menu'
import { useStyleStore } from '@store/style'
import { useTranslation } from 'react-i18next'
import Cache from '@/utils/cache'
// import i18n from 'i18next'

const { Header, Content, Sider } = AntdLayout

const siderStyle: React.CSSProperties = {
  // color: '#121212',
  // backgroundColor: '#E5F0FF',
  // overflow: 'auto',
  overflowY: 'auto',
  height: 'calc(100vh - 54px)',
  position: 'fixed',
  left: 0,
  top: 54,
  bottom: 0,
  zIndex: 1,
}

const Layout: React.FC = () => {
  const outlet = useOutlet()

  const { setCurModule, hasSub } = useModuleStore()
  const menuMap = useUserResStore((state) => state.menuMap)
  const collapsed = useSubMenuStore((state) => state.collapsed)
  const curTheme = useStyleStore((state) => state.theme)

  const {
    token: { colorBgLayout },
  } = theme.useToken()

  // const hasTab = useMemo(() => hasSub && curTheme === 'light', [curTheme, hasSub])

  const headerStyle = useMemo<React.CSSProperties>(() => {
    return {
      width: '100%',
      height: 54,
      padding: 0,
      background: curTheme === 'light' ? '#fefeff' : '#00124A',
      // background: '#093276'
    }
  }, [curTheme])
  const contentStyle = useMemo<React.CSSProperties>(() => {
    return {
      height: 'calc(100vh - 54px)',
      width: !hasSub ? '100vw' : `calc(100vw - ${collapsed ? 50 : 194}px)`,
      overflow: 'auto',
      // color: '#121212',
      background: colorBgLayout,
      position: 'absolute',
      top: 54,
      left: !hasSub ? '0px' : `${collapsed ? 50 : 194}px`,
      transition: 'width 0.2s, left 0.2s',
    }
  }, [collapsed, colorBgLayout, hasSub])

  const { pathname } = useLocation()

  useEffect(() => {
    if (!menuMap || JSON.stringify(menuMap) === '{}') {
      return
    }
    if (menuMap[pathname]) {
      const res = menuMap[pathname]
      setCurModule({ id: res.resId, url: pathname })
    } else if (/([/][^/]+)/.test(pathname)) {
      const key = RegExp.$1
      const res = menuMap[key]
      if (res) setCurModule({ id: res.resId, url: pathname })
    }
  }, [menuMap, pathname, setCurModule])

  // useEffect(() => {
  //   message.info('操作成功', 0)
  // }, [])
  const { i18n } = useTranslation()

  const onChangeLanguage = () => {
    const language = i18n.language === 'zh_CN' ? 'zh_HK' : 'zh_CN'
    // i18n.changeLanguage(language).then(() => {
    //   Cache.set('language', language)
    //   window.location.reload()
    // })
    Cache.set('language', language, 'i18n_')
    window.location.reload()
  }

  return (
    <AntdLayout hasSider className={styles.layout} style={{ height: '100vh' }}>
      <Header style={headerStyle}>
        <SubHeader onChangeLanguage={onChangeLanguage} />
      </Header>
      <AntdLayout className={styles['main-layout']}>
        {hasSub && (
          <Sider style={siderStyle} width={194} collapsed={collapsed} collapsedWidth={50}>
            <SubMenu />
          </Sider>
        )}
        <Content style={contentStyle}>
          {hasSub && <Tabs />}
          {outlet}
        </Content>
      </AntdLayout>
    </AntdLayout>
  )
}
export default Layout
