/*
 * @Author: linqibin
 * @Date: 2023-07-28 11:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-23 14:15:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tag } from 'antd'

export const _columns = [
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'applyerName',
    title: '借用人',
  },
  {
    key: 'applyQty',
    title: '借用数量',
  },
  {
    key: 'expectedReturnDate',
    title: '预计归还时间',
    render: (v: string, record: any) => {
      return (
        <div>
          {v}
          {record.isTimeout === 1 && (
            <Tag color="error" style={{ marginLeft: 6 }}>
              超时
            </Tag>
          )}
        </div>
      )
    },
  },
]

// export const dataSource = [
//   {
//     '1': '111',
//     '2': '222',
//     '3': '333',
//     '4': '444',
//     '5': '555',
//     '6': '666',
//   },
// ]
