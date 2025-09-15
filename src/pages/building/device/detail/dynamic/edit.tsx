/*
 * @Author: linqibin
 * @Date: 2024-03-15 10:29:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 10:41:34
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResGroupMonitorList } from '@/api/building/model'
import { Button, Icon, Modal, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import { Divider, Input, Row, Space } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'

interface IProps {
  id?: number
  visible: boolean
  onCancel?: () => void
  onFinish?: (data: any) => void
  confirmLoading?: boolean
}

const EditModal: React.FC<IProps> = ({ visible, onFinish, onCancel, id, confirmLoading }) => {
  const {
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const { getGroupMonitorList } = useThingModelApi()

  const [doneSource, setDoneSource] = useState<ResGroupMonitorList[]>([])

  const [todoSource, setTodoSource] = useState<ResGroupMonitorList[]>([])

  const getList = useCallback(async () => {
    if (!id) return
    const res = await getGroupMonitorList({ id })
    if (!res) return
    setDoneSource(res.filter((item) => item.isHide === 1))
    setTodoSource(res.filter((item) => item.isHide === 0))
  }, [getGroupMonitorList, id])

  useEffect(() => {
    if (visible) {
      getList()
    }
  }, [getList, visible])
  // 向上向下移动
  const onMove = (idx: number, type: 'up' | 'down') => {
    const newIdx = type === 'up' ? idx - 1 : idx + 1
    setDoneSource((pre) => {
      ;[pre[idx], pre[newIdx]] = [pre[newIdx], pre[idx]]
      return [...pre]
    })
  }
  // 添加
  const onAdd = (record: any) => {
    setDoneSource((pre) => [...pre, record])
    setTodoSource((pre) => pre.filter((item) => item.dataItemCode !== record.dataItemCode))
  }
  // 删除
  const onDelete = (record: any) => {
    setTodoSource((pre) => [...pre, record])
    setDoneSource((pre) => pre.filter((item) => item.dataItemCode !== record.dataItemCode))
  }
  const [columns] = useColumn({
    _columns: [
      {
        key: 'dataItemName',
        title: '物模型名称',
      },
      {
        key: 'unit',
        title: '单位',
      },
    ],
    actions: ['edit', 'delete'],
    admin: true,
    width: 200,
    renderCustom: {
      edit: (record: any) => {
        if (record.added) {
          return (
            <Space size="small">
              <a
                style={record.index === 0 ? { pointerEvents: 'none', color: '#BBCBE5' } : {}}
                onClick={() => onMove(record.index, 'up')}
              >
                上移 <Icon name="rising" />
              </a>
              <Divider type="vertical" />
              <a
                style={
                  record.index === doneSource.length - 1
                    ? { pointerEvents: 'none', color: '#BBCBE5' }
                    : {}
                }
                onClick={() => onMove(record.index, 'down')}
              >
                下移 <Icon name="falling" />
              </a>
            </Space>
          )
        }
        return <a onClick={() => onAdd(record)}>添加</a>
      },
      delete: (record: any) => {
        if (record.added) {
          return <a onClick={() => onDelete(record)}>删除</a>
        }
        return null
      },
    },
  })

  const dataSource = useMemo(() => {
    return doneSource
      .map((item) => ({ ...item, added: true }))
      .concat(todoSource.map((item) => ({ ...item, added: false })))
      .map((item, index) => ({ ...item, index }))
  }, [doneSource, todoSource])

  const [searchKey, setSearchKey] = useState<string>()
  const [searchVal, setSearchVal] = useState<string>()

  const showSource = useMemo(() => {
    if (!searchKey) {
      return dataSource
    }
    return dataSource.filter((item) => item.dataItemName.includes(searchKey))
  }, [dataSource, searchKey])

  const onSubmit = () => {
    onFinish?.([
      ...doneSource.map((item) => ({ ...item, isHide: 1 })),
      ...todoSource.map((item) => ({ ...item, isHide: 0 })),
    ])
  }

  useEffect(() => {
    if (!visible) {
      setSearchKey(undefined)
      setSearchVal(undefined)
    }
  }, [visible])

  return (
    <Modal
      title="编辑"
      open={visible}
      width={760}
      onOk={onSubmit}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
    >
      <Row justify="end" style={{ marginBottom: 25 }}>
        <Input
          placeholder="请输入物模型名称"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          style={{ width: 220 }}
        />
        <Button type="primary" icon="search" onClick={() => setSearchKey(searchVal)}>
          搜索
        </Button>
      </Row>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={showSource}
        pagination={false}
        scrollY={300}
      />
    </Modal>
  )
}
export default EditModal
