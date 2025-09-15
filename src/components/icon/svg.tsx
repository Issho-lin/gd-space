/*
 * @Author: linqibin
 * @Date: 2022-08-26 11:58:54
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-01 14:35:03
 * @Description: svg，用于阿里图库彩色图标
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import cx from 'classnames'
import styles from './svg.module.less'

type TP = {
  width?: string
  height?: string
  name: string
  className?: string
  fill?: string
}

const Svg: React.FC<TP> = React.memo(
  ({ width = '40px', height = '40px', name, className, fill = 'currentColor' }) => {
    return (
      <svg
        className={cx(styles.svg, className)}
        aria-hidden="true"
        style={{ width, height }}
        fill={fill}
      >
        <use xlinkHref={`#icon-${name}`} />
      </svg>
    )
  },
)
export default Svg
