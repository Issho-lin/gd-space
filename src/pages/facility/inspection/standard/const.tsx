/*
 * @Author: linqibin
 * @Date: 2023-10-29 16:53:56
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-29 17:48:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useFilters } from '@/hooks'
import { INPUT_TYPE_MAP, ISONLINE_TYPE_MAP } from '../const'

export function useColumns() {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'projectName',
        title: '项目名称',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'inspectionObjectName',
        title: '资产品类',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'stdName',
        title: '检查项名称',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'inspectionTypeName',
        title: '巡检项类型',
        ellipsis: true,
        width: 140,
      },
      {
        key: 'isOnline',
        title: '巡检类型',
        ellipsis: true,
        width: 110,
        render: (text: string) => ISONLINE_TYPE_MAP.get(+text),
      },
      {
        key: 'inputType',
        title: '输入类型',
        ellipsis: true,
        width: 120,
        render: (text: string) => INPUT_TYPE_MAP.get(+text),
      },
      {
        key: 'params',
        title: '输入参数',
        ellipsis: true,
        width: 160,
      },
    ],
  })
  return filterColumn
}
