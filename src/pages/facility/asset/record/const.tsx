/*
 * @Author: liuyue
 * @Date: 2023-06-13 09:40:26
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-17 09:17:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'module',
    title: '调整模块',
  },
  {
    key: 'remarks',
    title: '调整内容',
    ellipsis: true,
  },
  // {
  //   key: 'oldContent',
  //   title: '调整前',
  //   ellipsis: true,
  // },
  // {
  //   key: 'newContent',
  //   title: '调整后',
  //   ellipsis: true,
  // },
  {
    key: 'creatorName',
    title: '操作人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '调整时间',
    width: 180,
    render: (time: string) => dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
  },
]
