/*
 * @Author: liuyue
 * @Date: 2023-03-02 18:02:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 09:49:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Clock, Icon, SelectWithCache, Svg } from '@/components'
import { useApi, useLinkRes, useWeather } from '@/hooks'
import dayjs from 'dayjs'
// import { useModel } from 'umi'
import styles from './header.vw.module.less'
import { useEffect } from 'react'
import cx from 'classnames'
import { useUserResStore } from '@store/user'
import { Link } from 'react-router-dom'
import { useCodeverStore } from '@store/codever'

const Header: React.FC<{ type: string; projectId?: number; setProjectId?: any }> = ({
  type,
  projectId,
  setProjectId,
}) => {
  const orgLogo = useUserResStore((state) => state.logoInfo)
  const { temperature, weatherIcon, cityCode } = useWeather()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const codever = useCodeverStore((state) => state.codever)

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { onLink } = useLinkRes({ hasBi: false })

  return (
    <div className={styles.header}>
      <div className={cx(styles.title, styles[type])} />
      <div className={styles.info} style={{ justifyContent: 'space-between' }}>
        <div className={styles.left} style={{ display: 'flex' }}>
          <div className={styles['logo-container']}>
            {codever !== 'ZX' && <div className={styles.logo} />}
          </div>
          <div className={styles.name} title={orgLogo?.companyName}>
            {orgLogo?.companyName || '智慧空间操作系统'}
          </div>
          <SelectWithCache
            options={projectOptions}
            placeholder="请选择项目"
            style={{ width: 180 }}
            value={projectId}
            cacheKey="selectedCache-iocProj"
            onChange={(v) => {
              setProjectId(v)
            }}
            initValue={true}
            showSearch={true}
            resetStyle={true}
          />
        </div>

        <div className={styles.right}>
          <div className={styles.data}> {dayjs().format('YYYY年MM月DD日')}</div>
          <Clock />
          <div className={styles.weather}>
            {!!cityCode && !!temperature && (
              <div className={styles.weather}>
                {!!weatherIcon && (
                  <Svg name={weatherIcon} className={cx(styles.item, styles.icon)} />
                )}
                <span>{cityCode}</span>
                <span className={cx(styles.item, styles.temperature)}>{temperature}°C</span>
              </div>
            )}
            <div className={styles.button_group}>
              <a onClick={() => onLink()} className={styles.to_ibms}>
                <Icon name="IBMSanniu" />
                {codever !== 'ZX' ? '天枢平台' : '进入平台'}
              </a>
              <Link to="/welcome" className={styles.to_welcome}>
                <Icon name="fanhuiyindaoye" />
                返回引导页
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Header
