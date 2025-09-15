/*
 * @Author: linqibin
 * @Date: 2023-01-06 16:49:02
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-21 09:07:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import { Image, EmptyImage } from './image'

import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'externalKeepWatchId',
    title: '编号',
  },
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceCode',
    title: '设备编号',
  },
  {
    key: 'keepWatchPosition',
    title: '巡更地点',
  },
  {
    key: 'keepWatchStaffName',
    title: '巡更人',
  },
  {
    key: 'keepWatchTime',
    title: '巡更时间',
    render: (v: number) => {
      return dayjs(v).format('YYYY-MM-DD HH:mm:ss')
    },
  },
  // {
  //   key: 'keepWatchResult',
  //   title: '巡更结果',
  // },
  // {
  //   key: 'eventState',
  //   title: '事件状态',
  // },
  // {
  //   key: 'keepWatchImgList',
  //   title: '巡更图片',
  //   width: 250,
  //   render: (data: string[]) => {
  //     if (!data?.length) {
  //       return <EmptyImage />
  //     }
  //     return <Image data={data} />
  //   },
  // },
]
