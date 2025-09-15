/*
 * @Author: linqibin
 * @Date: 2023-05-08 10:11:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 10:21:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Component } from 'react'
import { Button as AntdButton } from 'antd'
import cx from 'classnames'
import throttle from 'lodash/throttle'
import type { ButtonProps } from 'antd'
import { Icon } from '@components'
import Series from './series'
import styles from './index.module.less'

interface IGP {
  children?: React.ReactNode
}

const Group: React.FC<IGP> = ({ children }) => {
  return <div className={styles['button-group']}>{children}</div>
}

interface IP {
  dashedPrimary?: boolean
}
class Button extends Component<ButtonProps & IP> {
  static Group = Group
  static Series = Series
  handleClick = throttle(
    (e) => {
      this.props.onClick?.(e)
    },
    500,
    { trailing: false },
  )
  render() {
    const { children, className, dashedPrimary, ...rest } = this.props
    return (
      <AntdButton
        {...rest}
        className={cx(
          styles.button,
          { [styles['with-icon']]: rest.icon },
          { [styles[`with-icon-${rest.icon}`]]: rest.icon },
          { 'dashed-primary': dashedPrimary },
          className,
        )}
        icon={
          !!rest.icon ? (
            typeof rest.icon === 'string' ? (
              <Icon size={14} name={rest.icon} />
            ) : (
              rest.icon
            )
          ) : null
        }
        onClick={this.handleClick}
      >
        {children}
      </AntdButton>
    )
  }
}
export default Button
