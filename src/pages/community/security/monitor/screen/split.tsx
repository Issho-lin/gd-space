/*
 * @Author: linqibin
 * @Date: 2022-04-06 12:10:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-23 17:10:08
 * @Description: 分屏
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Row, Col, Dropdown } from 'antd'
import cx from 'classnames'
import React, { useMemo, useRef } from 'react'
import styles from './split.module.less'
import { useResize } from '@hooks'
import { useSplitScreen } from '@store/splitScreen'

export const SplitScreen: React.FC<{
  active?: number
  onCellClick?: (idx: number) => void
  children?: React.ReactNode
  style?: React.CSSProperties
  fixCount?: number
  itemStyle?: React.CSSProperties
}> = ({ children, active, onCellClick, style, fixCount, itemStyle }) => {
  const row = useRef<HTMLDivElement>()

  const { splitHeight, getSplitSize } = useSplitScreen()

  useResize(() => {
    setTimeout(() => {
      getSplitSize()
    }, 300)
  }, true)

  const config = useMemo(() => {
    const count = fixCount || React.Children.count(children)
    // const rowHeight = row.current?.getBoundingClientRect().height ?? 2
    switch (count) {
      case 1:
        return {
          span: 24,
          minHeight: 711,
          // height: rowHeight - 2,
        }
      case 4:
        return {
          span: 12,
          minHeight: 352.5,
          // height: rowHeight / 2 - 2,
        }
      case 9:
        return {
          span: 8,
          minHeight: 235.7,
          // height: rowHeight / 3 - 2,
        }
      case 12:
        return {
          span: 6,
          minHeight: 235.7,
          // height: rowHeight / 3 - 2,
        }
      case 16:
        return {
          span: 6,
          // height: rowHeight / 4 - 2,
        }
      default:
        return {
          span: 12,
          minHeight: 352.5,
          // height: rowHeight / 3 - 2,
        }
    }
  }, [children, fixCount])

  return (
    <Row
      ref={row as any}
      gutter={2}
      style={{ padding: '2px 2px 0 2px', height: 'calc(100% - 78px)', ...style }}
    >
      {React.Children.map(children, (child, index) => {
        return (
          // @ts-ignore
          <Col key={child?.key ?? index} span={config?.span}>
            <div
              className={cx(styles.screen, 'split-screen', { [styles.active]: active === index })}
              onClick={() => onCellClick?.(index)}
              style={{
                minHeight: config?.minHeight,
                height: splitHeight,
                ...itemStyle,
                // @ts-ignore
                ...child?.props?.style,
              }}
              // style={{ height: 'calc(100% - 2px)' }}
              // style={{ height: '15.76vw' }}
            >
              {child}
            </div>
          </Col>
        )
      })}
    </Row>
  )
}

export const SplitSelector: React.FC<{
  onSplit?: (count: number) => void
  splitConfig?: number[]
  getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement
}> = ({ onSplit, getPopupContainer, splitConfig = [1, 4, 9] }) => {
  return (
    <Dropdown
      trigger={['click']}
      placement="bottom"
      getPopupContainer={getPopupContainer}
      overlayStyle={{
        zIndex: 99999,
      }}
      dropdownRender={() => (
        <div className={styles['split-selector']}>
          {splitConfig.map((item) => (
            <Icon
              key={item}
              color="#898989"
              size={30}
              name={`splitScreen-${item}`}
              onClick={() => {
                onSplit?.(item)
              }}
            />
          ))}
        </div>
      )}
    >
      <Icon name="splitScreen" size={18} color="#222121" />
    </Dropdown>
  )
}
