/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-03 16:37:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'personName',
    title: '姓名',
    ellipsis: true,
  },
  {
    key: 'personPhone',
    title: '手机号',
    ellipsis: true,
  },
  {
    key: 'companyName',
    title: '公司名称',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '核销时间',
    ellipsis: true,
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
