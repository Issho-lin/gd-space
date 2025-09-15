/*
 * @Author: linqibin
 * @Date: 2023-06-25 16:40:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-21 17:36:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions, isJSON } from '@/utils/tool'
import { PreviewImg } from '@components'
import { Space } from 'antd'

export const _columns = [
  {
    key: 'deviceNumber',
    title: '设备资产编号',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备资产名称',
    ellipsis: true,
  },
  {
    key: 'label',
    title: '资产分类',
    ellipsis: true,
  },
  {
    key: 'approvalCode',
    title: '审批编号',
    ellipsis: true,
  },
]

export const deviceColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  // {
  //   key: 'deviceId',
  //   title: '设备编码',
  // },
  // {
  //   key: 3,
  //   title: '所属系统',
  // },
  // {
  //   key: 4,
  //   title: '所属产品',
  // },
  // {
  //   key: 5,
  //   title: '安装位置',
  // },
  // {
  //   key: 6,
  //   title: '设备状态',
  // },
  // {
  //   key: 7,
  //   title: '运行状态',
  // },
]

export const ApprovalStatusMap = new Map([
  [0, '发起'],
  [1, '待审核'],
  [2, '已通过'],
  [3, '未通过'],
])

export const ApprovalStatusOptions = generateMapToOptions(ApprovalStatusMap)

export const baseInfoColumns = [
  {
    key: 'fieldName',
    title: '字段',
  },
  {
    key: 'oldValue',
    title: '调整前',
    render: (v: string, record: any) => {
      if (record.field === 'assetImage' && isJSON(v)) {
        return (
          <Space>
            {JSON.parse(v).map((item: string) => (
              <PreviewImg key={item} src={record.imagePath + item} />
            ))}
          </Space>
        )
      }
      return v
    },
  },
  {
    key: 'newValue',
    title: '调整后',
    render: (v: string, record: any) => {
      if (record.field === 'assetImage' && isJSON(v)) {
        return (
          <Space>
            {JSON.parse(v).map((item: string) => (
              <PreviewImg key={item} src={record.imagePath + item} />
            ))}
          </Space>
        )
      }
      return v
    },
  },
]
