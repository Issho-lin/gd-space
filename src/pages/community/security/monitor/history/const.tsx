/*
 * @Author: linqibin
 * @Date: 2022-04-21 11:34:14
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-21 11:40:25
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'supplierName',
    title: '厂商',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '视频设备名称',
    ellipsis: true,
  },
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'spaceName',
    title: '安装位置',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'updateTime',
    title: '更新时间',
  },
]
