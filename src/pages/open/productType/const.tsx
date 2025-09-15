/*
 * @Author: linqibin
 * @Date: 2022-01-04 18:44:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-16 15:06:18
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { TdStatusSpan } from '@/components'
import { Regs } from '@/utils/check'
import { useResize } from '@/hooks'
import { useMemo } from 'react'

export function useColumns() {
  const [size] = useResize()
  const _columns = useMemo(() => {
    return [
      {
        key: 'subCategoryName',
        title: '产品小类名称',
        ellipsis: true,
      },
      {
        key: 'subCategoryId',
        title: 'ID',
        ellipsis: true,
      },
      {
        key: 'sort',
        title: '排序',
        width: size <= 1360 ? 60 : 'auto',
      },
      {
        key: 'status',
        title: '状态',
        width: size <= 1360 ? 80 : 'auto',
        render: (status: number) => <TdStatusSpan status={status} />,
      },
      {
        key: 'updateTime',
        title: '更新时间',
        width: size <= 1360 ? 170 : 'auto',
      },
    ]
  }, [size])
  return [_columns]
}

export const buildSubFormData = (isEdit: boolean) => [
  {
    key: 1,
    field: 'TEXT',
    label: '所属大类',
    name: 'categoryName',
    // options: categoryOptions,
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'categoryId',
    label: '大类ID',
    props: {
      style: { display: 'none' },
    },
  },
  {
    key: 2,
    field: isEdit ? 'TEXT' : 'INPUT',
    label: '小类ID',
    name: 'subCategoryId',
    rules: [{ required: !isEdit }],
  },
  {
    key: 3,
    field: 'INPUT',
    label: '小类名称',
    name: 'subCategoryName',
    rules: [{ required: true }],
  },
  {
    key: 4,
    field: 'INPUT',
    label: '排序',
    name: 'sort',
    rules: [{ pattern: Regs.number, message: '请输入正整数' }],
  },
]

export const formData = [
  {
    key: 1,
    field: 'INPUT',
    label: '产品大类ID',
    name: 'categoryId',
    rules: [{ required: true }],
  },
  {
    key: 2,
    field: 'INPUT',
    label: '产品大类名称',
    name: 'categoryName',
    rules: [{ required: true }],
  },
  {
    key: 3,
    field: 'INPUT',
    label: '排序',
    name: 'sort',
  },
]
