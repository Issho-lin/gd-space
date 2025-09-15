/*
 * @Author: liuyue
 * @Date: 2024-06-14 10:33:59
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-14 15:58:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _column = [
  {
    key: 'energyTypeName',
    title: '能源类型',
    ellipsis: true,
  },
  {
    key: 'standardCoalConversionCoefficient',
    title: '换算度量',
    ellipsis: true,
    render: (text: string, record: any) => {
      return (
        (text ? '标煤换算系数:' + text : '') +
        (record?.carbonEmissionConversionCoefficient
          ? '  碳排放换算系数:' + record?.carbonEmissionConversionCoefficient
          : '')
      )
    },
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
]
