/*
 * @Author:liuyue
 * @Date: 2024-12-23 16:12:24
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 17:19:31
 * @Description: 头部组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useUserResStore } from '@store/user'
import styles from './header.module.less'
import { useModuleStore } from '@store/module'
import { Icon } from '@components'
import { useSubMenuStore } from '@store/menu'
import { useStyleStore } from '@store/style'
import { useEffect, useMemo } from 'react'
import { useCodeverStore } from '@store/codever'
import HeaderTool from './tool'

const Header: React.FC<{ featchCaseList: () => void }> = ({ featchCaseList }) => {
  const { curModule, hasSub } = useModuleStore()
  const { logoInfo, sysMenu, getUserRes } = useUserResStore()

  useEffect(() => {
    getUserRes()
  }, [getUserRes])

  const { subMenu, updateCollapsed } = useSubMenuStore()

  const theme = useStyleStore((state) => state.theme)

  const codever = useCodeverStore((state) => state.codever)

  const logo = useMemo(() => {
    if (theme === 'light') {
      return logoInfo.companyLogo
    }
    return logoInfo.secondCompanyLogo
  }, [logoInfo, theme])

  return (
    <div className={styles.header}>
      <div className={styles['header-left']}>
        {hasSub && subMenu?.length > 0 && <Icon name="collapse" onClick={updateCollapsed} />}
        {!!logo && codever !== 'ZX' && (
          <div className={styles['logo-container']}>
            <img src={logo} alt="" className={styles.logo} />
          </div>
        )}
        <div className={styles.name}>案例中心</div>
      </div>

      <div className={styles['header-right']}>
        <HeaderTool
          moduleId={curModule.id as string}
          sysMenu={sysMenu}
          featchCaseList={featchCaseList}
        />
      </div>
    </div>
  )
}

export default Header
