/*
 * @Author: linqibin
 * @Date: 2023-06-28 16:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-10 16:15:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'projectName',
    title: '适用项目',
  },
  {
    key: 'workTypeName',
    title: '工单类型',
  },
  {
    key: 'preview',
    title: '编码预览',
    ellipsis: true,
  },
  {
    key: 'remark',
    title: '编码说明',
    ellipsis: true,
  },
  {
    key: 'updateTime',
    title: '更新时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
