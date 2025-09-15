/*
 * @Author: linqibin
 * @Date: 2022-04-26 11:12:10
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-13 10:07:31
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon, Title } from '@/components'
import { Tabs } from 'antd'
import ProjectSelect from '../../config/device/project'
import React, { useEffect, useState } from 'react'
import cx from 'classnames'
import { cancelRequest } from '@/utils/request'
import styles from './card.module.less'

type PropsType = {
  onProjectChange?: (project: OptionsType) => void
  tabs: {
    value: number
    label: string
    isError: boolean
  }[]
  onTabChange?: (key: number) => void
}

const Card: React.FC<PropsType> = ({ onProjectChange, tabs, onTabChange }) => {
  const [active, setActive] = useState<string>('-1')

  useEffect(() => {
    if (!tabs.length) {
      setActive('-1')
      return
    }
    if (active === '-1') {
      setActive(`${tabs[0]?.value}`)
    }
  }, [active, tabs])

  useEffect(() => {
    if (active === '-1') {
      return
    }
    cancelRequest('cancel')
    onTabChange?.(+active)
  }, [active, onTabChange])
  return (
    <div className={styles.card} style={{ paddingBottom: !tabs.length ? 18 : 0 }}>
      <Title className={styles.title}>
        <ProjectSelect onChange={onProjectChange} className={styles['project-selector']} />
      </Title>
      {!!tabs.length && (
        <Tabs className="custom-tabs" onTabClick={setActive} activeKey={active}>
          {tabs.map((item) => (
            <Tabs.TabPane
              key={item.value}
              tab={
                <span className={cx(styles.label, { [styles.error]: item.isError })}>
                  {item.value === 0 && (
                    <Icon name="collect-fill" color="#FBB735" className={styles.icon} />
                  )}
                  {item.label}
                </span>
              }
            />
          ))}
        </Tabs>
      )}
    </div>
  )
}
export default Card
