/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-23 14:17:04
 * @Description: 一级菜单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Menu } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '@/components'
import styles from './menu.module.less'
import type { ResMenuType } from '@/api/common'
import { useApi } from '@hooks'
import { getURLParameters } from '@/utils/urls'
import { useCallback } from 'react'
import { useSystemStore } from '@store/system'

const _Menu: React.FC<{
  data: ResMenuType[]
  moduleId: string
}> = ({ data, moduleId }) => {
  const { useThirdpartyLogin } = useApi('Login')
  const { thirdpartyLoginAuthorize } = useThirdpartyLogin()
  const [systemInfo] = useSystemStore((state) => [state.systemInfo])

  const { useLincenseApi } = useApi('Login')
  const { validLincense } = useLincenseApi()
  const navigate = useNavigate()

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

  const onLinkTo = async (url: string) => {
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
  }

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

  return (
    <div className={styles.menu}>
      <Menu
        mode="horizontal"
        theme="dark"
        style={{ height: 54, backgroundColor: 'transparent' }}
        selectedKeys={[moduleId]}
        overflowedIndicator={
          <span className={styles['overlay-title']}>
            <Icon name="overflow" size={18} />
          </span>
        }
        overflowedIndicatorPopupClassName="ant-menu-dark overflowedIndicatorPopup"
      >
        {data.map((item) => {
          if (item.children && item.children.length > 0) {
            const child = item.children.find((c) => c.resId === moduleId)
            return (
              <Menu.SubMenu
                key={item.resId}
                title={
                  <>
                    <span>{child ? child.resName : item.resName}</span>
                    <Icon name="overlay" size={12} className={styles['overlay-icon']} />
                  </>
                }
                popupClassName="ant-menu-dark overflowedIndicatorPopup"
                popupOffset={[-15, 10]}
              >
                {item.children.map((o) => (
                  <Menu.Item key={o.resId}>
                    {o.resUrl ? (
                      o.resCode?.startsWith('link.') ? (
                        <a onClick={() => onLinkTo(o.resUrl)}>{o.resName}</a>
                      ) : (
                        <a onClick={() => goToUrl(o.resUrl)}>{o.resName}</a>
                      )
                    ) : (
                      o.resName
                    )}
                  </Menu.Item>
                ))}
              </Menu.SubMenu>
            )
          }
          return (
            <Menu.Item key={item.resId}>
              {item.resUrl ? (
                item.resCode.startsWith('link.') ? (
                  <a onClick={() => onLinkTo(item.resUrl)}>{item.resName}</a>
                ) : (
                  <a onClick={() => goToUrl(item.resUrl)}>{item.resName}</a>
                )
              ) : (
                item.resName
              )}
            </Menu.Item>
          )
        })}
      </Menu>
    </div>
  )
}
export default _Menu
