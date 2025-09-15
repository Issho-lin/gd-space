/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-14 15:45:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const _columns = [
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
    width: 200,
  },
  {
    key: 'approves',
    title: '审批人',
    ellipsis: true,
    render: (v?: string) => {
      return !!v
        ? JSON.parse(v)
            ?.map((user) => user.userName)
            .join(' ')
        : '--'
    },
  },
]
