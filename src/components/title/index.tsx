/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-28 09:07:38
 * @Description: 页面标题（面包屑）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Breadcrumb } from 'antd'
import cx from 'classnames'
import styles from './index.module.less'
import { useMemo } from 'react'
import { useBreadcrumbStore } from '@store/breadcrumb'

const Title: React.FC<{
  text?: string
  showBreadcrumbs?: boolean
  supplement?: string[]
  screenAdaptation?: boolean
  className?: string
  nameOnly?: boolean
  version?: number
  children?: React.ReactNode
}> = ({
  children,
  showBreadcrumbs = true,
  supplement = [],
  screenAdaptation = false,
  className,
  nameOnly = true,
  version = 1,
}) => {
  // const { breadcrumbs } = useModel('useBread')
  const breadcrumbs = useBreadcrumbStore((state) => state.breadcrumbs)
  const _breadcrumbs = useMemo(() => {
    return breadcrumbs.concat(supplement)
  }, [breadcrumbs, supplement])
  return (
    <h2
      className={cx(
        styles.title,
        {
          [styles['without-breadcrumbs']]: !showBreadcrumbs,
          [styles['twolines-layout']]: screenAdaptation,
          [styles['version-2']]: version === 2,
        },
        className,
      )}
    >
      {showBreadcrumbs && (
        <div className={styles.left}>
          <Breadcrumb
            items={(nameOnly ? [_breadcrumbs[_breadcrumbs.length - 1]] : _breadcrumbs).map(
              (item, idx) => ({
                key: idx,
                title: item,
              }),
            )}
          />
        </div>
      )}
      <div className={styles.right}>{children}</div>
    </h2>
  )
}
export default Title
