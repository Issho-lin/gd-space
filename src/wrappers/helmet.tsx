/*
 * @Author: linqibin
 * @Date: 2024-03-28 14:58:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-30 18:16:26
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useUserResStore } from '@store/user'
import Helmet from 'react-helmet'
import { useEffect, useMemo } from 'react'
import defaultLogo from '@/assets/img/icon/favicon.ico'
import { getURLParameters } from '@/utils/urls'
import Cookies from 'js-cookie'
import { useCodeverStore } from '@store/codever'
import { GET } from '@/utils/request'
import { useNetworkStore } from '@store/network'

interface IP {
  children: React.ReactNode
}

const _Helmet: React.FC<IP> = (props) => {
  const logoInfo = useUserResStore((state) => state.logoInfo)
  const setCodever = useCodeverStore((state) => state.setCodever)
  const setNetwork = useNetworkStore((state) => state.setNetwork)

  const info = useMemo(() => {
    const query = getURLParameters()
    if (query.codever) {
      setCodever(query.codever.toUpperCase())
    }
    const codever = Cookies.get('codever')

    console.log(codever)

    if (codever === 'ZX') {
      return { logo: '/vite.svg', name: '智慧空间操作系统' }
    }
    return {
      logo: logoInfo?.webTabIcon || defaultLogo,
      name: logoInfo?.webTabName || '天枢',
    }
  }, [logoInfo?.webTabIcon, logoInfo?.webTabName, setCodever])

  // console.log(logo)

  useEffect(() => {
    GET(
      'https://webapi.amap.com/maps',
      {
        callback: '___onAPILoaded',
        v: '2.0',
        key: '6428d35f14c2c9d291b54eb1115babaf',
        plugin: 'AMap.Geoco',
      },
      'json',
      { __NO_SURVEY__: true },
    )
      .then((res) => {
        // console.log(res)
        if (res) {
          setNetwork('public')
        } else {
          setNetwork('private')
        }
      })
      .catch(() => {
        setNetwork('private')
      })
  }, [setNetwork])

  return (
    <>
      <Helmet>
        <title>{info.name}</title>
        <link rel="shortcut icon" type="image/x-icon" href={info.logo} />
      </Helmet>
      {props.children}
    </>
  )
}
export default _Helmet
