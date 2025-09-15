/*
 * @Author: linqibin
 * @Date: 2022-04-07 15:45:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:43:09
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import ReactDOM from 'react-dom'
import './notification.less'
import type { ReactNode } from 'react'
import { Icon } from '@/components'

type Config = {
  message: ReactNode
  container: string
  key: React.Key
}

export default class Notification {
  private static parent: HTMLDivElement | null = null
  static open(config: Config) {
    const container = document.querySelector(config.container)
    if (!container) {
      return
    }
    if (!this.parent) {
      this.parent = document.createElement('div')
      this.parent.className = 'gd-notification'
      container.appendChild(this.parent)
    }
    const item = document.createElement('div')
    item.className = 'gd-notification-item'
    ReactDOM.render(
      <>
        {config.message}
        <span
          className="gd-notification-close"
          onClick={() => {
            this.parent?.removeChild(item)
          }}
        >
          <Icon name="close" size={12} color="#ffffff" />
        </span>
      </>,
      item,
    )
    this.parent.insertBefore(item, this.parent.firstChild)
  }
  static destroy(key?: Config['key']) {
    if (!key) {
      this.parent = null
      return
    }
  }
}
