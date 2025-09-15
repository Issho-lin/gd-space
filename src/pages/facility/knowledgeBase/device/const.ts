/*
 * @Author: linqibin
 * @Date: 2023-08-07 11:38:53
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-15 16:46:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'title',
    title: '文档名称',
  },
  {
    key: 'catagoryName',
    title: '所属分类',
  },
  {
    key: 'relDeviceProduct',
    title: '关联品类',
    render: (v: number) => {
      return v === 2 ? '是' : '否'
    },
  },
  {
    key: 'relDeviceCount',
    title: '关联设备数',
  },
]
