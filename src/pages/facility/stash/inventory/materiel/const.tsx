/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-24 15:47:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const _columns = [
  {
    key: 'materialCode',
    title: '物料编号',
  },
  {
    key: 'classificationName',
    title: '物料分类',
  },
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'isConsumables',
    title: '易耗品',
    render: (text: number) => (text === 1 ? '是' : '否'),
  },
  {
    key: 'storeLocation',
    title: '库位',
  },
  {
    key: 'stockQty',
    title: '库存数量',
    render: (text: any, record: { thresholdLimit: any }) => {
      return (
        <div>
          {text}
          {record?.thresholdLimit && (
            <span
              style={{
                backgroundColor: '#ffebeb',
                borderColor: '#ffd6d7',
                color: '#FF4D4F',
                height: '24px',
                padding: '0 10px',
                lineHeight: '22px',
                fontSize: '12px',
                display: 'inline-block',
                marginLeft: '6px',
                borderRadius: '6px',
              }}
            >
              {record?.thresholdLimit}
            </span>
          )}
        </div>
      )
    },
  },
  // {
  //   key: 'stockAmount',
  //   title: '库存总价',
  // },
  {
    key: 'recentlyExpired',
    title: '最近到期时间',
  },
  {
    key: 'lockQty',
    title: '锁定数量',
  },
  // {
  //   key: 'stockUnitPrice',
  //   title: '库存单价(元)',
  // },
  // {
  //   key: 'salesUnitPrice',
  //   title: '销售单价(元)',
  // },
  {
    key: 'storehouseName',
    title: '所属仓库',
  },
  {
    key: 'projectName',
    title: '所属项目',
  },
]

const lockTypeOptions = [
  {
    label: '领用出库',
    value: 1,
  },
  {
    label: '借用出库',
    value: 2,
  },
  {
    label: '盘点出库',
    value: 3,
  },
  {
    label: '调拨出库',
    value: 4,
  },
  {
    label: '报废出库',
    value: 5,
  },
]

export const lockColumns = [
  {
    key: 'recordNumber',
    title: '记录编号',
  },
  {
    key: 'lockType',
    title: '类型',
    render: (text: number) => {
      const item = lockTypeOptions.find((v) => v.value === text)
      return item ? item.label : ''
    },
  },
  {
    key: 'applicantName',
    title: '申请人',
  },
  {
    key: 'lockQty',
    title: '锁定数量',
  },
]
