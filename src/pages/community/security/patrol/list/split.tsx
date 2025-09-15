/*
 * @Author: linqibin
 * @Date: 2022-04-22 17:08:24
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-25 18:32:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
/*
 * @Author: linqibin
 * @Date: 2022-04-06 12:10:51
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-20 16:12:33
 * @Description: 分屏
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Row, Col } from 'antd'
import cx from 'classnames'
import React from 'react'
import styles from './split.module.less'

export const SplitScreen: React.FC<{
  active?: number
  onCellClick?: (idx: number) => void
  children?: React.ReactNode
}> = ({ children, active, onCellClick }) => {
  return (
    <Row gutter={2} style={{ padding: 2, height: '100%' }}>
      {React.Children.map(children, (child, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Col key={index} span={8}>
          <div
            className={cx(styles.screen, 'split-screen', { [styles.active]: active === index })}
            onClick={() => onCellClick?.(index)}
            style={{ minHeight: '15.76vw', height: 'calc(100% - 2px)' }}
          >
            {child}
          </div>
        </Col>
      ))}
    </Row>
  )
}
