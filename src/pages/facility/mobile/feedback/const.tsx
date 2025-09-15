/*
 * @Author: linqibin
 * @Date: 2023-09-20 18:23:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-21 08:57:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { PreviewImg } from '@/components'
import { Space } from 'antd'

export const _columns = [
  {
    key: 'username',
    title: '用户姓名',
  },
  {
    key: 'contact',
    title: '联系电话',
  },
  {
    key: 'orgName',
    title: '部门',
  },
  {
    key: 'content',
    title: '意见内容',
    ellipsis: true,
  },
  {
    key: 'images',
    title: '图片',
    width: 350,
    render: (v: string) => {
      return v ? (
        <Space>
          {v
            .split(',')
            ?.filter((item) => item)
            ?.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <PreviewImg key={index} src={item} width={50} objectFit="contain" />
            ))}
        </Space>
      ) : (
        '--'
      )
    },
  },
]
