/*
 * @Author: linqibin
 * @Date: 2023-05-08 10:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-06 09:24:46
 * @Description: 功能按钮
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { cloneElement } from 'react'
import type { Widgets } from '@/constans/widgets'
import { Button } from '@components'
import { useAuthButtons } from '@/hooks/useColumn'

interface IP {
  code: `${Widgets}`[]
  onClick?: (type: string) => void
  render?: Record<string, React.ReactElement>
  showCount?: number
  children?: React.ReactNode
  admin?: boolean
}

const FuncButton: React.FC<IP> = ({ code, children, render, showCount = 1, onClick, admin }) => {
  const [data] = useAuthButtons(code, admin)

  // console.log(data)

  return (
    <Button.Series showCount={showCount}>
      {children}
      {data?.map((item) => {
        if (render && item.resCode in render) {
          return cloneElement(render[item.resCode], { key: item.resId })
        }
        return (
          <Button
            key={item.resId}
            type="primary"
            icon={item.resCode}
            onClick={() => {
              onClick?.(item.resCode as string)
            }}
          >
            {item.resName}
          </Button>
        )
      })}
    </Button.Series>
  )
}
export default FuncButton
