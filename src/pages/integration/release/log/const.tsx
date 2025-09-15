/*
 * @Author: liuyue
 * @Date: 2023-02-14 16:10:37
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-09 16:05:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'buildingName',
    title: '发布区域',
    render: (_: string, record: any) => (record.buildingName ?? '') + (record.floorName ?? ''),
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'mediaName',
    title: '媒体名称',
    ellipsis: true,
  },
  {
    key: 'typeName',
    title: '媒体分类',
  },
  {
    key: 'publishStatusDes',
    title: '发布状态',
    ellipsis: true,
  },
  {
    key: 'publishTime',
    title: '发布时间',
  },
  {
    key: 'publisher',
    title: '发布人',
  },
]
