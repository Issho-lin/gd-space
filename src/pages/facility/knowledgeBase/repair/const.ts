/*
 * @Author: linqibin
 * @Date: 2023-08-07 11:38:53
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-21 17:09:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'title',
    title: '文档名称',
  },
  {
    key: 'catagoryName',
    title: '所属分类',
  },
  {
    key: 'updateTime',
    title: '最近更新时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
