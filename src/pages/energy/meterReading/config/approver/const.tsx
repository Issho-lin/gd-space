/*
 * @Author: linqibin
 * @Date: 2024-08-14 16:41:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-28 16:49:02
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { IDetail } from '@/hooks/useApi/energy/meterReading/approver'
import { Icon } from '@components'
import { Row, Tag } from 'antd'

export const _columns = [
  { key: 'projectName', title: '项目名称', ellipsis: true },
  {
    key: 'publicTaskPoolDispatcher',
    title: '公共任务池派单人',
    ellipsis: true,
    render: (v: IDetail['publicTaskPoolDispatcher']) => {
      return v.map((item) => item.userName).join('，')
    },
  },
  {
    key: 'publicTaskPoolHandler',
    title: '公共任务池处理人',
    ellipsis: true,
    render: (v: IDetail['publicTaskPoolHandler']) => {
      return v.map((item) => item.userName).join('，')
    },
  },
  {
    key: 'taskApprover',
    title: '任务审核人',
    ellipsis: true,
    render: (v: IDetail['taskApprover']) => {
      return v.map((item) => item.userName).join('，')
    },
  },
]

export const detailColumns = [
  { key: 'projectName', title: '项目名称' },
  {
    key: 'publicTaskPoolDispatcher',
    title: '公共任务池派单人',
    render: (v: IDetail['publicTaskPoolDispatcher']) => {
      return (
        <Row>
          {v?.map((item) => (
            <Tag
              key={`${item.type}_${item.userId}`}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
              style={{ marginBottom: 6 }}
              closable={false}
            >
              {item.userName}
            </Tag>
          ))}
        </Row>
      )
    },
  },
  {
    key: 'publicTaskPoolHandler',
    title: '公共任务池处理人',
    render: (v: IDetail['publicTaskPoolHandler']) => {
      return (
        <Row>
          {v?.map((item) => (
            <Tag
              key={`${item.type}_${item.userId}`}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
              style={{ marginBottom: 6 }}
              closable={false}
            >
              {item.userName}
            </Tag>
          ))}
        </Row>
      )
    },
  },
  {
    key: 'taskApprover',
    title: '任务审核人',
    render: (v: IDetail['publicTaskPoolHandler']) => {
      return (
        <Row>
          {v?.map((item) => (
            <Tag
              key={`${item.type}_${item.userId}`}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
              style={{ marginBottom: 6 }}
              closable={false}
            >
              {item.userName}
            </Tag>
          ))}
        </Row>
      )
    },
  },
]
