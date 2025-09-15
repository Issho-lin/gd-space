/*
 * @Author: linqibin
 * @Date: 2022-02-17 16:40:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-12 08:42:20
 * @Description: 表格添加控件权限
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { useWidgetStore } from '@store/widget'
import { useUserStore } from '@store/user'
import { TableAction } from '@/components'
import type { Widgets } from '@/constans/widgets'
import { WidgetsMap } from '@/constans/widgets'
import { arrUnique } from '@/utils/array'

export function useAuthButtons(actions: `${Widgets}`[], admin?: boolean) {
  const userType = useUserStore((state) => state.userType)
  const widgets = useWidgetStore((state) => state.widgets)

  const data = useMemo<{ resId: `${Widgets}`; resCode: `${Widgets}`; resName: string }[]>(() => {
    if (+userType === 0 || admin) {
      const res = actions.map((item) => ({
        resId: item,
        resCode: item,
        resName: WidgetsMap.get(item as any),
      }))
      return res
    }
    const arr = widgets
      ?.map((item) => {
        const sort = actions.findIndex((b) => b === item.resCode)
        return {
          ...item,
          resName: WidgetsMap.get(item.resCode as any),
          sort,
        }
      })
      ?.filter((item) => {
        return actions.includes(item.resCode as any)
      })
      .sort((a, b) => a.sort - b.sort)
    return arrUnique(arr, 'resCode')
  }, [userType, admin, widgets, actions])

  return [data]
}

export default function useColumn({
  _columns,
  actions,
  onClick,
  width = 'auto',
  disabled,
  ellipsis,
  admin,
  fixed,
  hoverDelete,
  showCount = 3,
  deleteTip,
  renderCustom,
}: {
  _columns: any[]
  actions: `${Widgets}`[]
  onClick?: (actionType: string, record: any) => void
  width?: number | string
  disabled?: (actionType: string, record: any) => boolean
  ellipsis?: boolean
  admin?: boolean
  fixed?: string
  hoverDelete?: boolean
  showCount?: number
  deleteTip?: (record: any) => string
  renderCustom?: Record<
    string,
    ((record: any, data: string[]) => React.ReactElement | React.ReactElement[] | null) | null
  >
}) {
  const [data] = useAuthButtons(actions, admin)

  const columns = useMemo(() => {
    if (!data?.length) {
      return _columns
    }
    return [
      ..._columns,
      {
        key: 'action',
        title: '操作',
        width,
        // width: ellipsis && data.length > 2 ? 140 : data.map(item => item.resName).join('').length * 14 + (data.length - 1) * 16 + 32,
        fixed,
        render: (_text: string, record: any) => (
          <TableAction
            data={data}
            record={record}
            onClick={onClick}
            ellipsis={ellipsis}
            disabled={(type) => {
              return !!disabled?.(type, record)
            }}
            hoverDelete={hoverDelete}
            deleteTip={deleteTip}
            renderCustom={renderCustom}
            showCount={showCount}
          />
        ),
      },
    ]
  }, [
    data,
    _columns,
    width,
    fixed,
    onClick,
    ellipsis,
    hoverDelete,
    deleteTip,
    renderCustom,
    showCount,
    disabled,
  ])

  return [columns, data]
}
