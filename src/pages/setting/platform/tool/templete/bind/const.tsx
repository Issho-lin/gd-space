/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-21 10:01:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const _columns = [
  {
    key: 'varName',
    title: '点位名称',
    ellipsis: true,
  },
  {
    key: 'categoryName',
    title: '产品类型',
    ellipsis: true,
    render: (v: string, record: any) => {
      return v + '>' + record.subCategoryName
    },
  },
  {
    key: 'varCode',
    title: '点位属性',
    ellipsis: true,
  },
  {
    key: 'varType',
    title: '点位类型',
    ellipsis: true,
    render: (v: string) => {
      return v?.toString() === '0' ? '整型' : v?.toString() === '1' ? '浮点型' : '字符串'
    },
  },
  {
    key: 'defaultValue',
    title: '默认值',
    ellipsis: true,
  },
]
