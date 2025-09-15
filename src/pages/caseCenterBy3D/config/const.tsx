/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-27 17:34:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { PreviewImg } from '@components'
import { caseTypeOp } from '../const'

export const _columns = (imagePath) => {
  return [
    {
      key: 'caseType',
      title: '类别',
      ellipsis: true,
      render: (v: string) => {
        return caseTypeOp?.filter((item) => item.value === v)?.[0]?.label
      },
    },
    {
      key: 'caseTitle',
      title: '案例标题',
      ellipsis: true,
    },
    {
      key: 'caseIntroduction',
      title: '案例介绍',
      ellipsis: true,
    },
    {
      key: 'thumbnailUrl',
      title: '案例缺省图',
      ellipsis: true,
      render: (v: string) => {
        return <PreviewImg src={imagePath + v} />
      },
    },
    {
      key: 'caseAddress',
      title: '案例地址',
      ellipsis: true,
    },
  ]
}
