/*
 * @Author: liuyue
 * @Date:2022-12-14 09:21:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-05 16:07:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { cloneElement } from 'react'
import styles from './index.module.less'
import cx from 'classnames'
import { useResize } from '@hooks'

const NewTitle: React.FC<{
  renderOperate?: React.ReactElement
  style?: React.CSSProperties
  children?: React.ReactNode
  screenAdaptation?: boolean
  screenAdaptationSize?: number
}> = ({ renderOperate, children, style, screenAdaptation, screenAdaptationSize = 1300 }) => {
  const [size] = useResize()

  return (
    <div
      className={cx(styles.title, !renderOperate ? styles.only : '', {
        [styles['twolines-layout']]: screenAdaptation && size <= screenAdaptationSize,
      })}
      style={style}
    >
      {!!renderOperate && <div className={styles.left}>{cloneElement(renderOperate)}</div>}
      <div className={styles.right}>{children}</div>
    </div>
  )
}

export default NewTitle
