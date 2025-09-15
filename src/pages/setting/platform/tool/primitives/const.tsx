/*
 * @Author: liuyue
 * @Date:  2024-11-21 16:15:50
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-21 16:45:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { PreviewImg } from '@components'

export const _columns = [
  {
    key: 'title',
    title: '标题名称',
    ellipsis: true,
  },
  // {
  //   key: 'projectName',
  //   title: '项目名称',
  //   ellipsis: true,
  // },
  {
    key: 'path',
    title: '图片',
    render: (v: string, record: any) => {
      return <PreviewImg src={record.imagePath + v} />
    },
  },
]
