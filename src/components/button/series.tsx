/*
 * @Author: linqibin
 * @Date: 2024-01-18 09:33:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-24 16:05:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { cloneElement } from 'react'
import { Dropdown, Menu } from 'antd'
import { Icon } from '@/components'
import styles from './series.module.less'

const ButtonSeries: React.FC<{
  showCount?: number
  children?: React.ReactNode
}> = ({ children, showCount = 2 }) => {
  const length = React.Children.toArray(children).length
  if (length - 1 > showCount) {
    return (
      <div className={styles['button-series']}>
        {React.Children.toArray(children).map((child, index) => {
          if (index < showCount) {
            return child
          }
          return null
        })}
        <Dropdown
          overlayClassName="button-series-overlay"
          dropdownRender={() => (
            <Menu>
              {React.Children.toArray(children)
                .filter((child, index) => {
                  return React.isValidElement(child) && index >= showCount
                })
                .map((item, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Menu.Item key={index}>{cloneElement(item as any, { type: 'link' })}</Menu.Item>
                ))}
            </Menu>
          )}
        >
          <span className={styles['overlay-title']}>
            <Icon name="overflow" size={20} />
          </span>
        </Dropdown>
      </div>
    )
  }

  return <div className={styles['button-series']}>{children}</div>
}
export default ButtonSeries
