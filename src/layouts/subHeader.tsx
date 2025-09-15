/*
 * @Author:liuyue
 * @Date:  2023-05-10 16:46:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 09:34:00
 * @Description: 头部组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useUserResStore } from '@store/user'
import styles from './subHeader.module.less'
import Menu from './menu'
import HeaderTool from './tool'
import { useModuleStore } from '@store/module'
import { Icon } from '@components'
import { useSubMenuStore } from '@store/menu'
import OrgTree from './orgTree'
// import LightLogo from '@/assets/img/login/new/logo.png'
// import DarkLogo from '@/assets/img/login/new/logo_dark.png'
import { useStyleStore } from '@store/style'
import { useMemo } from 'react'
import { useCodeverStore } from '@store/codever'

const SubHeader: React.FC<{ onChangeLanguage?: () => void }> = () => {
  const { curModule, hasSub } = useModuleStore()
  const { logoInfo, resMenu, sysMenu, msgMenu, resOrg, curOrg } = useUserResStore()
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
        <div className={styles.name}>{logoInfo.companyName}</div>
      </div>
      <Menu data={resMenu} moduleId={curModule.id as string} />
      <OrgTree curOrg={curOrg} orgTree={resOrg} />
      <div className={styles['header-right']}>
        {/* <span onClick={onChangeLanguage}>簡繁</span> */}
        <HeaderTool moduleId={curModule.id as string} sysMenu={sysMenu} msgMenu={msgMenu} />
      </div>
    </div>
  )
}

export default SubHeader
