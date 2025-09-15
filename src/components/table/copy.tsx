/*
 * @Author: linqibin
 * @Date: 2022-02-14 17:18:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 11:34:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useRef, useMemo, useState, useCallback, useEffect } from 'react'
import { Tooltip, Typography } from 'antd'
import { CopyOutlined } from '@ant-design/icons'
import { useResize } from '@/hooks'
import { useStyleStore } from '@store/style'
import { useTranslation } from 'react-i18next'
const TdWithCopy: React.FC<{
  style?: React.CSSProperties
  padding?: number
  placement?: any
  manual?: boolean
  children?: React.ReactNode
}> = ({ children, style, padding = 0, placement = 'topLeft', manual }) => {
  const { t } = useTranslation('components')
  const ref = useRef<HTMLSpanElement>(null)
  const [ellipsis, setEllipsis] = useState(false)
  const getEllipsis = useCallback(() => {
    if (!children) {
      return
    }
    const { current } = ref
    if (!current) {
      return
    }
    const { width } = current.getBoundingClientRect()
    const { parentElement } = current
    if (!parentElement) {
      return
    }
    const { width: maxWidth } = parentElement?.getBoundingClientRect()
    if (width > maxWidth - padding) {
      setEllipsis(true)
    } else {
      setEllipsis(false)
    }
  }, [children, padding])
  useResize(getEllipsis, true)
  useEffect(() => {
    if (manual) {
      getEllipsis()
    }
  }, [getEllipsis, manual])
  const title = useMemo(() => {
    if (!ellipsis) {
      return null
    }
    return (
      <Typography.Paragraph
        copyable={{
          tooltips: false,
          icon: <CopyOutlined title={t('$复制$')} />,
        }}
        style={{
          marginBottom: 0,
          ...style,
        }}
      >
        {children}
      </Typography.Paragraph>
    )
  }, [children, ellipsis, style])
  const theme = useStyleStore((state) => state.theme)
  return (
    <Tooltip
      title={title}
      placement={placement}
      overlayClassName="td-copy-tooltip"
      color={theme === 'dark' ? '#1a3790' : '#ffffff'}
    >
      <span ref={ref}>{children}</span>
    </Tooltip>
  )
}
export default TdWithCopy
