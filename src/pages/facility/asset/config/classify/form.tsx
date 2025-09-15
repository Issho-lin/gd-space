/*
 * @Author: linqibin
 * @Date: 2023-06-06 11:46:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:34:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Drawer, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Divider, Space, Switch } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import ChooseForm from './choose'
import SetOptions from './setOptions'

interface IP {
  visible: boolean
  onClose?: () => void
  classificationId?: number
}

const FormConfig: React.FC<IP> = ({ visible, onClose, classificationId }) => {
  const {
    AssetClassify: { useFormConfigApi },
  } = useApi('Facility')
  const {
    loading,
    getSelectedFields,
    allSelectedFields,
    addSelectedFields,
    lastIndex,
    editSelectedFields,
    deleteSelectedFields,
    getFieldsTypeList,
    fieldTypeList,
  } = useFormConfigApi()

  useEffect(() => {
    getFieldsTypeList()
  }, [getFieldsTypeList])

  const fetchList = useCallback(() => {
    if (!classificationId || !visible) {
      return
    }
    getSelectedFields({ classificationId })
  }, [classificationId, getSelectedFields, visible])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  // 选用
  const [showChoose, setShowChoose] = useState(false)
  // 点击选用
  const onChoose = () => {
    setShowChoose(true)
  }
  // 必填/非必填修改
  const onRequireChange = (v: boolean, record: typeof allSelectedFields[0]) => {
    console.log(v)
    editSelectedFields.run(
      {
        id: record.id,
        isNull: v ? 1 : 0,
      },
      fetchList,
    )
  }
  // 向上向下移动
  const onMove = (id: number, type: 'up' | 'down') => {
    const idx = allSelectedFields.findIndex((item) => item.id === id)
    const otherIdx = type === 'up' ? idx - 1 : idx + 1
    if (otherIdx < 0 || otherIdx > lastIndex) {
      return
    }
    const otherId = allSelectedFields[otherIdx].id
    editSelectedFields.run(
      {
        fieldIds: [id, otherId],
      },
      fetchList,
    )
  }
  // 删除
  const onDelete = (type: string, record: typeof allSelectedFields[0]) => {
    if (type !== 'delete') {
      return
    }
    if (!classificationId) {
      return
    }
    deleteSelectedFields(
      {
        classificationId,
        id: record.id,
      },
      fetchList,
    )
  }

  // 选项设置标记
  const [showSetOptions, setShowSetOptions] = useState<boolean>(false)

  const [fieldId, setFieldId] = useState<number>()
  const [defaultOptions, setDefaultOptions] = useState<string>()
  // 选项设置事件
  const onSetOptions = (record: typeof allSelectedFields[0]) => {
    setFieldId(record.id)
    setDefaultOptions(record.options)
    setShowSetOptions(true)
  }

  const typeMap = useMemo(() => {
    if (!fieldTypeList?.length) {
      return new Map([])
    }
    return new Map(fieldTypeList.map((item) => [item.value, item.label]))
  }, [fieldTypeList])

  // 表格配置
  const [columns] = useColumn({
    _columns: [
      {
        key: 'name',
        title: '字段名称',
      },
      {
        key: 'type',
        title: '字段类型',
        render: (v: number) => {
          return typeMap.get(v) ?? '--'
        },
      },
      {
        key: 'isNull',
        title: '是否必填',
        render: (v: number, record: typeof allSelectedFields[0]) => (
          <Switch
            checked={v === 1}
            onChange={(e) => onRequireChange(e, record)}
            checkedChildren="是"
            unCheckedChildren="否"
          />
        ),
      },
    ],
    admin: true,
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 140,
    onClick: onDelete,
    renderCustom: {
      edit: (record: typeof allSelectedFields[0]) => (
        <Space size="small">
          <a
            style={
              record.type === 5 || record.index === 0
                ? { pointerEvents: 'none', color: '#BBCBE5' }
                : {}
            }
            onClick={() => onMove(record.id, 'up')}
          >
            上移
          </a>
          <Divider type="vertical" />
          <a
            style={
              record.type === 5 || record.index === lastIndex
                ? { pointerEvents: 'none', color: '#BBCBE5' }
                : {}
            }
            onClick={() => onMove(record.id, 'down')}
          >
            下移
          </a>
          {(record.type === 2 || record.type === 3) && record.isCustom === 1 && (
            <>
              <Divider type="vertical" />
              <a onClick={() => onSetOptions(record)}>选项设置</a>
            </>
          )}
        </Space>
      ),
    },
  })

  // 选用表单提交
  const onSubmit = (value: number[]) => {
    if (!classificationId) {
      return
    }
    console.log(value)
    addSelectedFields.run(
      {
        classificationId,
        fieldIds: value,
      },
      () => {
        setShowChoose(false)
        fetchList()
      },
    )
  }
  // 选用表单取消
  const onCancel = () => {
    setShowChoose(false)
    fetchList()
  }
  // 设置选项提交
  const onSetOptionsSubmit = (value: string) => {
    console.log(value)
    if (!fieldId) return
    editSelectedFields.run(
      {
        id: fieldId,
        options: value,
      },
      () => {
        fetchList()
        setShowSetOptions(false)
      },
    )
  }
  return (
    <>
      <Drawer open={visible} width={980} title="表单配置" onClose={onClose}>
        <NewTitle
          renderOperate={
            <Button type="primary" onClick={onChoose}>
              选用
            </Button>
          }
        />
        <Table rowKey="id" columns={columns} dataSource={allSelectedFields} pagination={false} loading={loading || editSelectedFields.loading}/>
      </Drawer>
      <ChooseForm
        visible={showChoose}
        selectedList={allSelectedFields}
        onCancel={onCancel}
        onSubmit={onSubmit}
        classificationId={classificationId}
        fieldTypeList={fieldTypeList}
        confirmLoading={addSelectedFields.loading}
      />
      <SetOptions
        visible={showSetOptions}
        onSubmit={onSetOptionsSubmit}
        onCancel={() => setShowSetOptions(false)}
        defaultOptions={defaultOptions}
        confirmLoading={editSelectedFields.loading}
      />
    </>
  )
}
export default FormConfig
