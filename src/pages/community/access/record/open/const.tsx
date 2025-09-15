/*
 * @Author: linqibin
 * @Date: 2021-12-29 10:17:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-13 11:36:47
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { PreviewImg } from '@/components'
import { useColumn, useFilters } from '@/hooks'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    // width: 120,
    ellipsis: true,
  },
  {
    key: 'userName',
    title: '用户姓名',
    // width: 90,/
    ellipsis: true,
  },
  {
    key: 'userTypeName',
    title: '用户类型',
    // width: 80,
    ellipsis: true,
  },
  // {
  //   key: '',
  //   title: '手机号码',
  // },
  // {
  //   key: 'openModeName',
  //   title: '开门方式',
  //   width: 80,
  //   ellipsis: true,
  // },
  {
    key: 'buildName',
    title: '位置',
    // width: 120,
    ellipsis: true,
  },
  {
    key: 'openTime',
    title: '开门时间',
    // width: 140,
    ellipsis: true,
  },
  // {
  //   key: 'openStatus',
  //   title: '开门状态',
  //   width: 80,
  //   ellipsis: true,
  //   render: (status: number) => {
  //     return status === 1 ? '成功' : <span style={{ color: '#F9A314' }}>失败</span>
  //   },
  // },
  {
    key: 'faceUrl',
    title: '抓拍图片',
    width: 80,
    ellipsis: true,
    render: (url: string) => {
      const style = { width: 48, height: 48, background: '#EAEAEA', borderRadius: '4px' }
      return url ? (
        <PreviewImg src={url} objectFit="contain" width={48} height={48} />
      ) : (
        <div style={style} />
      )
    },
  },
  {
    key: 'deviceId',
    title: '设备ID',
    // width: 140,
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    // width: 120,
    ellipsis: true,
  },
]

export const formData = [
  {
    key: 1,
    field: 'TEXT',
    name: 'userName',
    label: '用户姓名',
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'userTypeName',
    label: '用户类型',
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'openModeName',
    label: '开门方式',
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'buildName',
    label: '位置',
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'openTime',
    label: '开门时间',
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'openStatus',
    label: '开门状态',
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'projectName',
    label: '项目名称',
  },
  {
    key: 8,
    field: 'TEXT',
    name: 'deviceId',
    label: '设备编号',
  },
  {
    key: 9,
    field: 'TEXT',
    name: 'deviceName',
    label: '设备名称',
  },
]

export function useColumnConfig({
  openModeOpt,
  onOpenModeFilter,
  userTypeOpt,
  onUserTypeFilter,
  onTableAction,
}: {
  openModeOpt: OptionsType[]
  onOpenModeFilter: (v: { value: any }) => void
  userTypeOpt: OptionsType[]
  onUserTypeFilter?: (v: { value: any }) => void
  onTableAction: (type: string, record: any) => void
}) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'projectName',
        title: '项目名称',
        width: 140,
        ellipsis: true,
      },
      {
        key: 'userName',
        title: '用户姓名',
        width: 90,
        ellipsis: true,
      },
      {
        key: 'userTypeName',
        title: '用户类型',
        width: 80,
        ellipsis: true,
        filters: onUserTypeFilter ? userTypeOpt : undefined,
        onFilter: onUserTypeFilter,
      },
      {
        key: 'buildName',
        title: '位置',
        width: 120,
        ellipsis: true,
      },
      {
        key: 'openTime',
        title: '开门时间',
        width: 140,
        ellipsis: true,
      },
      // {
      //   key: 'faceUrl',
      //   title: '抓拍图片',
      //   width: 80,
      //   ellipsis: true,
      //   render: (url: string) => {
      //     const style = { width: 48, height: 48, background: '#EAEAEA', borderRadius: '4px' }
      //     return url ? (
      //       <PreviewImg src={url} objectFit="contain" width={48} height={48} />
      //     ) : (
      //       <div style={style} />
      //     )
      //   },
      // },
      {
        key: 'deviceId',
        title: '设备ID',
        width: 140,
        ellipsis: true,
      },
      {
        key: 'deviceName',
        title: '设备名称',
        width: 120,
        ellipsis: true,
      },
      {
        key: 'openModeName',
        title: '开门方式',
        ellipsis: true,
        width: 90,
        filters: openModeOpt,
        onFilter: onOpenModeFilter,
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['detail'],
    width: 60,
    onClick: onTableAction,
    fixed: 'right',
  })
  return [columns]
}
