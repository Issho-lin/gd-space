/*
 * @Author:liuyue
 * @Date: 2023-05-10 14:26:44
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-23 14:17:15
 * @Description: 侧边菜单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import { Icon } from '@/components'
import type { ResMenuType } from '@/api/common'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSubMenuStore } from '@store/menu'
import { useModuleStore } from '@store/module'
import { reconcileFirstMenu, reconcileMenuWithUrl } from '@/utils/format'
import { useTabsStore } from '@store/tabs'
import { useBreadcrumbStore } from '@store/breadcrumb'
import { useApi } from '@hooks'
import { getURLParameters } from '@/utils/urls'
import { useSystemStore } from '@store/system'

const $Icon: React.FC<{
  code: string
  level: number
}> = ({ code, level }) => {
  const icon = useMemo(() => {
    if (level < 3 && code?.includes('.')) {
      const arr = code.split('.')
      return arr[arr.length - 1]
    }
    return ''
  }, [code, level])
  return <Icon name={icon} size={16} style={{ width: 16 }} className="ant-menu-item-icon" />
}

const SubMenu: React.FC = () => {
  // const [resMenu] = useUserResStore((state) => [state.resMenu])
  const { subMenu, getSubMenu, setOpenKeys, openKeys, collapsed } = useSubMenuStore()
  const curModule = useModuleStore((state) => state.curModule)
  const { addTab, clearTabs } = useTabsStore()
  const setBreadcrumbs = useBreadcrumbStore((state) => state.setBreadcrumbs)

  const { pathname } = useLocation()
  const navigate = useNavigate()

  const onMenuClick = useCallback(
    (item: ResMenuType) => {
      if (item.resUrl) {
        addTab(item)
        setBreadcrumbs(item)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  const { useThirdpartyLogin } = useApi('Login')
  const { thirdpartyLoginAuthorize } = useThirdpartyLogin()

  const [systemInfo] = useSystemStore((state) => [state.systemInfo])

  const { useLincenseApi } = useApi('Login')
  const { validLincense } = useLincenseApi()

  const onValidLincense = useCallback(
    (urls: string) => {
      validLincense((datas: any) => {
        if (!datas?.valid) {
          location.href = '/login'
        }
        if (datas?.valid) {
          navigate(urls)
        }
      })
    },
    [navigate, validLincense],
  )

  const onLinkTo = useCallback(
    async (url: string) => {
      let flag = false
      if (systemInfo?.nodeType === 'EDGE') {
        await validLincense((datas: any) => {
          if (!datas?.valid) {
            location.href = '/login'
            flag = true
            return
          }
        })
      }
      if (!flag) {
        if (!url.includes('response_type=code')) {
          window.open(url)
          return
        }
        const params = getURLParameters(url)
        const redirectUrl = await thirdpartyLoginAuthorize(params)
        if (redirectUrl) {
          window.open(redirectUrl + `&state=${new Date().getTime()}`)
        }
      }
    },
    [systemInfo?.nodeType, thirdpartyLoginAuthorize, validLincense],
  )

  const goToUrl = useCallback(
    (url: string) => {
      if (systemInfo?.nodeType === 'EDGE') {
        onValidLincense(url)
      } else {
        navigate(url)
      }
    },
    [navigate, onValidLincense, systemInfo?.nodeType],
  )

  const renderItems = useCallback(
    (menu: ResMenuType[], level = 1): MenuProps['items'] => {
      return menu.map((item) => {
        // console.log(item.resUrl, item)
        return {
          key: item.resCode?.startsWith('link.') ? item.resId : item.resUrl || item.resId,
          label: !item.children?.length ? (
            item.resCode?.startsWith('link.') ? (
              <a onClick={() => onLinkTo(item.resUrl)}>{item.resName}</a>
            ) : (
              <a onClick={() => goToUrl(item.resUrl)}>{item.resName}</a>
            )
          ) : (
            item.resName
          ),
          icon: <$Icon code={item.resCode} level={level} />,
          children: !!item.children?.length ? renderItems(item.children, level + 1) : null,
          onClick: () => onMenuClick(item),
        }
      })
    },
    [goToUrl, onLinkTo, onMenuClick],
  )

  const [parentId, setParentId] = useState<string>()

  const isCollapsed = useRef<boolean>(false)

  useEffect(() => {
    isCollapsed.current = collapsed
  }, [collapsed])

  useEffect(() => {
    if (curModule) {
      setParentId(curModule.id)
    }
  }, [curModule])

  const updateOpenKeys = useCallback(
    (keyStr: string) => {
      if (!keyStr.includes('/') || isCollapsed.current) {
        return
      }
      const keys = keyStr.split('/')
      setOpenKeys(keys.filter((_, i) => i > 0))
    },
    [setOpenKeys],
  )

  const getSubRes = useCallback(
    async (id: string) => {
      const res = await getSubMenu({ parentId: id })
      // 大模块
      if (/^\/[^\/]*$/.test(location.pathname) && res) {
        clearTabs()
        const link = reconcileFirstMenu(res[0])
        if (link.resUrl) navigate(link.resUrl)
        if (link.grandId) updateOpenKeys(link.grandId)
        if (link.resName) addTab(link)
        if (link.grandName) setBreadcrumbs({ ...link, parentName: link.grandName })
      } else {
        const resItem = reconcileMenuWithUrl(res, location.pathname)
        if (resItem.grandId) updateOpenKeys(resItem.grandId)
        if (resItem.resName) addTab(resItem)
        if (resItem.parentName) setBreadcrumbs(resItem)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [getSubMenu],
  )

  useEffect(() => {
    if (parentId) {
      getSubRes(parentId)
    }
  }, [getSubRes, parentId])

  const selectedKeys = useMemo(() => {
    return [pathname.replace(/\/(\d+)$/g, '')]
  }, [pathname])

  return (
    <Menu
      mode="inline"
      items={renderItems(subMenu)}
      selectedKeys={selectedKeys}
      openKeys={openKeys}
      onOpenChange={setOpenKeys}
    />
  )
}

export default SubMenu
