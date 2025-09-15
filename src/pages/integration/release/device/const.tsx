import { SubDevStatusSpan } from '../../common/status'

/*
 * @Author: linqibin
 * @Date: 2023-01-09 16:47:46
 * @LastEditors: liuyue
 * @LastEditTime: 2023-02-28 17:14:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const deviceOptions = [
  {
    value: 0,
    label: '未激活',
  },
  {
    value: 1,
    label: '在线',
  },
  {
    value: 2,
    label: '离线',
  },
  {
    value: 3,
    label: '故障',
  },
]
export const _columns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'buildingName',
    title: '发布区域',
  },
  {
    key: 'position',
    title: '安装地点',
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
  {
    key: 'runStatusDes',
    title: '使用状态',
  },
]
