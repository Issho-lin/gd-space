/*
 * @Author: linqibin
 * @Date: 2022-02-21 11:21:13
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-17 16:05:55
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { ParkCardPackageBase } from '@/assets/define/const'

export const buildColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'packageName',
    title: '月卡套餐',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'parkNames',
    title: '适用车场',
    ellipsis: true,
    width: 260,
  },
  {
    key: 'packageBase',
    title: '基数费用',
    width: 140,
    ellipsis: true,
    render: (_text: string, record: any) => {
      const { packagePrice, packageBase } = record
      if (typeof packagePrice !== 'number' || typeof packageBase !== 'number') {
        return ''
      }
      return `${packagePrice}元/${
        ParkCardPackageBase.find((item) => item.value === packageBase)?.label
      }`
    },
  },
  {
    key: 'packageCount',
    title: '发行数量',
    width: 110,
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '创建时间',
    width: 150,
    ellipsis: true,
  },
]
