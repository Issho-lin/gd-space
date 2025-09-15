/*
 * @Author: liuyue
 * @Date: 2022-04-28 16:49:14
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-19 10:48:41
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { useFilters } from '@/hooks'

export const column = [
  {
    key: 'areaName',
    title: '区域/房间',
    ellipsis: true,
    width: 110,
  },
  {
    key: 'inspectionObject',
    title: '巡检点',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'inspectionItem',
    title: '巡检项',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'inspectionValue',
    title: '数据值',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
    width: 70,
  },
]

export const filtersOptions = [
  {
    value: 0,
    label: '异常',
  },
  {
    value: 1,
    label: '正常',
  },
]

export function useColumns(onFilter: (v: { value: number }) => void, status: any) {
  const [filterColumn] = useFilters({
    _columns: [
      ...column,
      {
        key: 'inspectionResult',
        title: '巡检结果',
        ellipsis: true,
        width: 100,
        filters: filtersOptions,
        onFilter: onFilter,
        filteredValue: status,
        filterMultiple: false,
        render: (text: string) => {
          return (
            <span
              style={{
                fontSize: '14px',
                color: text === '正常' ? '#7DBAE1' : '#FF4446',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  display: 'inline-block',
                  borderRadius: '6px',
                  marginRight: '5px',
                  backgroundColor: text === '正常' ? '#2EA63F' : '#FF4446',
                }}
              />
              {text || '--'}
            </span>
          )
        },
      },
      {
        key: 'createTime',
        title: '巡检时间',
        ellipsis: true,
        width: 100,
      },
      {
        key: 'remark',
        title: '备注',
        ellipsis: true,
        width: 80,
        render: (text: string) => {
          return text || '--'
        },
      },
    ],
  })

  return [filterColumn]
}

export const reportColumns = [
  {
    key: 'areaName',
    title: '区域名称',
    ellipsis: true,
    width: 180,
  },
  {
    key: 'inspectionResult',
    title: '巡检结果',
    ellipsis: true,
    width: 120,
    render: (text: string) => {
      return (
        <span
          style={{
            fontSize: '14px',
            color: text === '正常' ? '#757171' : '#FF4446',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              display: 'inline-block',
              borderRadius: '6px',
              marginRight: '5px',
              backgroundColor: text === '正常' ? '#2EA63F' : '#FF4446',
            }}
          />
          {text || '--'}
        </span>
      )
    },
  },
  {
    key: 'deviceCount',
    title: '巡检设备数',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'itemCount',
    title: '检查项',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'normalCount',
    title: '正常项',
    ellipsis: true,
    render: (text: string) => {
      return text || 0
    },
    width: 100,
  },
  {
    key: 'faultCount',
    title: '异常项',
    ellipsis: true,
    width: 100,
    render: (text: number) => {
      return (
        <span
          style={{
            fontSize: '14px',
            color: text && text !== 0 ? '#FF4446' : '#757171',
          }}
        >
          {text || 0}
        </span>
      )
    },
  },
]
