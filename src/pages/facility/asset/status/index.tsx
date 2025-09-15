/*
 * @Author: liuyue
 * @Date: 2023-04-11 15:16:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:45:39
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { Form, Input, Select, Switch } from 'antd'
import type { FormInstance } from 'antd/es/form'
import { FuncButton, NewTitle, Table, Modal, Button } from '@/components'
import { configColumns, defaultColumns, statusGroupOp } from './const'
import { useApi, useColumn } from '@/hooks'
import styles from './index.module.less'
import Main from '@/layouts/main'

const EditableContext = React.createContext<FormInstance<any> | null>(null)

interface Item {
  enableStatus: any
  assetStatus: string
  statusGroup: string
  isDefault: number
}

interface EditableRowProps {
  index: number
}

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm()
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  )
}

interface EditableCellProps {
  title: React.ReactNode
  editable: boolean
  children: React.ReactNode
  dataIndex: keyof Item
  record: Item
  handleSave: (record: Item) => void
}

const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing] = useState(true)
  const inputRef = useRef<any>(null)
  const form = useContext(EditableContext)!

  const toggleEdit = () => {
    form.setFieldsValue({ [dataIndex]: record[dataIndex] })
  }

  useEffect(() => {
    if (editing && form && dataIndex && record) {
      form.setFieldsValue({ [dataIndex]: record[dataIndex] })
    }
  }, [dataIndex, editing, form, record])

  const save = () => {
    try {
      const values = form.getFieldsValue()
      form.setFieldsValue({ ...values, assetStatus: values.assetStatus || record?.assetStatus })
      handleSave({ ...record, ...values, assetStatus: values.assetStatus || record?.assetStatus })
    } catch (errInfo) {
      console.log('Save failed:', errInfo)
    }
  }

  let childNode = children

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        {title === '状态组' ? (
          <Select
            options={statusGroupOp}
            placeholder="请选择"
            onChange={save}
            disabled={!record?.enableStatus}
          />
        ) : (
          <Input
            ref={inputRef}
            defaultValue={record[dataIndex]}
            placeholder={'请输入'}
            maxLength={50}
            onPressEnter={save}
            onBlur={save}
            disabled={!record.isDefault}
          />
        )}
      </Form.Item>
    ) : (
      <div className="editable-cell-value-wrap" style={{ paddingRight: 24 }} onClick={toggleEdit}>
        {children}
      </div>
    )
  }

  return <td {...restProps}>{childNode}</td>
}

type EditableTableProps = Parameters<typeof Table>[0]

interface DataType {
  assetStatus: string
  statusGroup: string
  enableStatus: number
  number: string
  id: number
}

type ColumnTypes = Exclude<EditableTableProps['columns'], undefined>

const Status: React.FC = () => {
  const {
    AssetStatus: { useStatus },
  } = useApi('Facility')
  const {
    statusList,
    total,
    loading,
    fetchStatusList,
    AddStatus,
    UpdataStatus,
    DeleteStatus,
    statusConfigList,
    setStatusConfigList,
    fetchStatusConfig,
    UpdateStatusConfig,
    configLoading
  } = useStatus()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    fetchStatusList({ ...page })
  }, [fetchStatusList, page])

  const [form] = Form.useForm()

  //配置
  const [configVisible, setConfigVisible] = useState(false)
  const [configForm] = Form.useForm()

  const [assetStatusId, setAssetStatusId] = useState<number>()

  const onConfigCancel = useCallback(() => {
    setConfigVisible(false)
    configForm.resetFields()
    setAssetStatusId(undefined)
    setStatusConfigList([])
    fetchStatusList({ ...page })
  }, [configForm, fetchStatusList, page, setStatusConfigList])

  // 启用/禁用开关
  const onConfigUpChange = useCallback(
    (record: any, checked) => {
      UpdateStatusConfig.run(
        {
          id: record.id,
          isRequired: record.isRequired,
          enableStatus: checked ? 1 : 0,
        },
        () => {
          if (assetStatusId) {
            fetchStatusConfig({ assetStatusId: assetStatusId })
          }
        },
      )
    },
    [UpdateStatusConfig, assetStatusId, fetchStatusConfig],
  )

  // 是否必填
  const onIsRequiredChange = useCallback(
    (record: any, { target: { value } }) => {
      UpdateStatusConfig.run(
        {
          id: record.id,
          isRequired: value,
          enableStatus: record.enableStatus,
        },
        () => {
          if (assetStatusId) {
            fetchStatusConfig({ assetStatusId: assetStatusId })
          }
        },
      )
    },
    [UpdateStatusConfig, assetStatusId, fetchStatusConfig],
  )

  const configColumn = configColumns(onConfigUpChange, onIsRequiredChange)

  //新增
  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    addForm.resetFields()
  }, [addForm])

  const onAddFinish = useCallback(
    (values) => {
      AddStatus.run(
        {
          ...values,
          enableStatus: values?.enableStatus ? 1 : 0,
        },
        () => {
          onAddCancel()
          setPage({ pageNum: 1, pageSize: 10 })
        },
      )
    },
    [AddStatus, onAddCancel],
  )

  const onClick = useCallback(
    (action: string, record: any) => {
      switch (action) {
        case 'delete':
          DeleteStatus({ id: record.id }, () => {
            fetchStatusList({ ...page })
          })
          break
        case 'config':
          fetchStatusConfig({ assetStatusId: record.id })
          setAssetStatusId(record.id)
          setConfigVisible(true)
          break
        default:
          break
      }
    },
    [DeleteStatus, fetchStatusConfig, fetchStatusList, page],
  )

  // 启用/禁用开关
  const onUpChange = useCallback(
    (record: any, checked) => {
      UpdataStatus.run(
        {
          id: record.id,
          assetStatus: record.assetStatus,
          statusGroup: record.statusGroup,
          enableStatus: checked ? 1 : 0,
        },
        () => {
          fetchStatusList({ ...page })
        },
      )
    },
    [UpdataStatus, fetchStatusList, page],
  )

  const defaultColumn = defaultColumns(onUpChange)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleSave = (row: DataType) => {
    UpdataStatus.run(
      {
        id: row.id,
        assetStatus: row.assetStatus,
        statusGroup: row.statusGroup,
        enableStatus: row.enableStatus,
      },
      () => {
        fetchStatusList({ ...page })
      },
    )
  }

  // 配置表格操作栏
  const column = useMemo(() => {
    const ary = defaultColumn.map((col: { editable: any; title: any; key: any }) => {
      if (!col.editable) {
        return col
      }
      return {
        ...col,
        onCell: (record: DataType) => ({
          record,
          editable: col?.editable,
          title: col.title,
          dataIndex: col.key,
          form: form,
          handleSave: handleSave,
        }),
      }
    })

    return ary
  }, [defaultColumn, form, handleSave])

  const [columns] = useColumn({
    _columns: column,
    onClick,
    actions: ['config', 'delete'],
    width: 110,
    disabled: (type, record: any) => {
      //0 默认 不能删除
      return record?.isDefault === 0 && type === 'delete'
    },
  })

  const handleAdd = useCallback(() => {
    setAddVisible(true)
    addForm.setFieldsValue({ enableStatus: true })
  }, [addForm])

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  }

  return (
    <Main>
      <NewTitle
        renderOperate={<FuncButton showCount={3} code={['add']} onClick={handleAdd} />}
      />
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        rowKey="id"
        dataSource={statusList}
        columns={columns as ColumnTypes}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || UpdataStatus.loading}
      />

      <Modal
        open={addVisible}
        title={'新增'}
        width={460}
        onCancel={onAddCancel}
        onOk={() => addForm.submit()}
        className={styles.addStatus}
        confirmLoading={AddStatus.loading}
      >
        <Form form={addForm} onFinish={onAddFinish} labelCol={{ span: 8 }}>
          <Form.Item name="assetStatus" label="状态名称" rules={[{ required: true }]}>
            <Input placeholder="请输入状态名称" style={{ width: 190 }} maxLength={30} />
          </Form.Item>

          <Form.Item name="statusGroup" label="状态组" rules={[{ required: true }]}>
            <Select options={statusGroupOp} placeholder="选择状态组" style={{ width: 190 }} />
          </Form.Item>
          <Form.Item name="enableStatus" label="启用状态" rules={[{ required: true }]}>
            <Switch defaultChecked />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={configVisible}
        title={'配置'}
        width={660}
        onCancel={onConfigCancel}
        footer={[
          <Button key="back" onClick={onConfigCancel}>
            关闭
          </Button>,
        ]}
      >
        <Table
          rowKey="id"
          dataSource={statusConfigList}
          columns={configColumn as ColumnTypes}
          pagination={false}
          loading={configLoading || UpdateStatusConfig.loading}
        />
      </Modal>
    </Main>
  )
}

export default Status
