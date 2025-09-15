/*
 * @Author: linqibin
 * @Date: 2022-03-31 10:38:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 10:03:00
 * @Description: 倍速
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Dropdown } from 'antd'
import { useEffect, useState } from 'react'
import cx from 'classnames'
import styles from './speed.module.less'
import { useTranslation } from 'react-i18next'
const speeds = ['2.0', '1.5', '1.25', '1.0', '0.75', '0.5']
const Speed: React.FC<{
  onSpeed?: (speed: number) => void
  getPopupContainer?: any
}> = ({ onSpeed, getPopupContainer }) => {
  const { t } = useTranslation('components')
  const [cur, setCur] = useState('1.0')
  useEffect(() => {
    onSpeed?.(+cur)
  }, [cur, onSpeed])
  return (
    <div className={styles.speed}>
      <Dropdown
        trigger={['click']}
        placement="topCenter"
        getPopupContainer={getPopupContainer}
        dropdownRender={() => (
          <ul className={styles.select}>
            {speeds.map((item) => (
              <li
                key={item}
                className={cx(styles.item, {
                  [styles.active]: cur === item,
                })}
                onClick={() => setCur(item)}
              >{`${item}x`}</li>
            ))}
          </ul>
        )}
      >
        <span className={styles.current} title={t('$倍速$')}>{`${cur}x`}</span>
      </Dropdown>
    </div>
  )
}
export default Speed
