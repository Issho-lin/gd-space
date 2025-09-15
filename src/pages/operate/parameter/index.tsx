/*
 * @Author: liuyue
 * @Date: 2023-04-11 15:16:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:34:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Input, message } from 'antd'
import { Form, Button, ButtonSeries, FuncButton, NewTitle, Table, Select } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { defaultColumns, typeOp } from './const'
import './index.less'
// import dayjs from 'dayjs'
import FormatInput from '@/components/form/formatInput'
import type { FormInstance } from 'antd/es/form/Form'
import Main from '@/layouts/main'
interface Item {
  key: string
  paramName: string
  paramType: string
  paramCode: string
  paramDesc: string
  id: number
}

interface EditableCellProps {
  title: React.ReactNode
  editable: boolean
  children: React.ReactNode
  dataIndex: keyof Item
  record: Item
  editId: any
  onParamTypeChange: (value: any) => void
  paramType: string
  form: FormInstance
}

const EditableCell: React.FC<EditableCellProps> = ({
  editId,
  title,
  editable,
  children,
  dataIndex,
  record,
  onParamTypeChange,
  paramType,
  form,
  ...restProps
}) => {
  const inputRef = useRef<any>(null)
  console.log(paramType, 'paramType')

  let childNode = children
  if (editable && (editId === record?.id || record?.id === -1)) {
    childNode = (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: title === '描述' ? false : true,
            message: '',
          },
        ]}
      >
        {title === '*参数类型' ? (
          <Select options={typeOp} placeholder="请选择" onChange={onParamTypeChange} />
        ) : title === '*参数' ? (
          // paramType === 'Boolean' ? (
          //   <Select
          //     options={[
          //       { label: 'true', value: 'true' },
          //       { label: 'false', value: 'false' },
          //     ]}
          //     placeholder="请选择"
          //   />
          // ) : paramType === 'Int' || paramType === 'Float' ? (
          //   <Input
          //     ref={inputRef}
          //     defaultValue={record[dataIndex]}
          //     placeholder={'请输入'}
          //     maxLength={50}
          //     type="number"
          //   />
          // ) : paramType === 'Timestamp' ? (
          //   <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: '100%' }} />
          // ) : (
          //   <Input
          //     ref={inputRef}
          //     defaultValue={record[dataIndex]}
          //     placeholder={'请输入'}
          //     maxLength={50}
          //   />
          // )
          <Input
            ref={inputRef}
            defaultValue={record[dataIndex]}
            placeholder={'请输入'}
            maxLength={50}
          />
        ) : title === '*参数名称' ? (
          <FormatInput
            ref={inputRef}
            defaultValue={record[dataIndex]}
            placeholder={'请输入'}
            maxLength={50}
            form={form as any}
            name={dataIndex}
          />
        ) : (
          //描述
          <Input
            ref={inputRef}
            defaultValue={record[dataIndex]}
            placeholder={'请输入'}
            maxLength={200}
          />
        )}
      </Form.Item>
    )
  }

  return <td {...restProps}>{childNode}</td>
}

interface DataType {
  key: React.Key
  paramName: string
  paramType: string
  paramCode: string
  paramDesc: string
  id: number
}

const App: React.FC = () => {
  const { useDeviceApi } = useApi('Parameter')
  const {
    total,
    loading,
    parameterList,
    setParameterList,
    fetchParameterList,
    saveParameter,
    deleteParameter,
  } = useDeviceApi()

  const [editId, setEditId] = useState()
  const [isAdd, setIsAdd] = useState(false)
  const [form] = Form.useForm()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleReset = () => {
    filterForm.resetFields()
    onSearch?.()
  }

  useEffect(() => {
    fetchParameterList({ ...page, ...filters })
  }, [fetchParameterList, filters, page])

  const handleAdd = useCallback(() => {
    if (editId) {
      message.info('请先将编辑内容保存！')
      return
    }
    if (isAdd) {
      message.info('请先将新增内容保存！')
      return
    }
    const newData = {
      paramName: '',
      paramCode: '',
      paramType: '',
      paramDesc: '',
      id: -1,
      isShowSave: true,
    }
    setParameterList([newData, ...parameterList])
    setIsAdd(true)
  }, [editId, isAdd, parameterList, setParameterList])

  const [paramType, setParamType] = useState<any>()

  const components = {
    body: {
      cell: EditableCell,
    },
  }

  const column = useMemo(() => {
    const ary = defaultColumns.map((col) => {
      if (!col.editable) {
        return col
      }
      return {
        ...col,
        onCell: (record: DataType) => ({
          record,
          editable: col?.editable,
          title: col.title,
          editId: editId,
          dataIndex: col.key,
          onParamTypeChange: (v: any) => {
            setParamType(v)
            // form.setFieldsValue({ paramCode: v === 'Boolean' ? undefined : '' })
          },
          paramType: paramType,
          form: form,
        }),
      }
    })

    return ary
  }, [editId, form, paramType])

  const handleEdit = useCallback(
    (record) => {
      if (editId) {
        message.info('请先将编辑内容保存！')
        return
      }
      if (isAdd) {
        message.info('请先将新增内容保存！')
        return
      }
      form.setFieldsValue(record)
      setParamType(record.paramType)
      // if (record.paramType === 'Timestamp') {
      //   form.setFieldsValue({ paramCode: dayjs(record.paramCode, 'YYYY-MM-DD HH:mm:ss') })
      // }

      const ary = [...parameterList]
      ary.map((item: any) => {
        if (item.id === record.id) {
          item.isShowSave = true
        }
      })
      setParameterList(ary)
      setEditId(record.id)
    },
    [editId, isAdd, form, parameterList, setParameterList],
  )

  const handleCancel = useCallback(() => {
    if (isAdd) {
      setParameterList([...parameterList.filter((item: any) => item.id !== -1)])
    } else {
      const ary = [...parameterList]
      ary.map((item: any) => {
        if (item.id === editId) {
          item.isShowSave = false
        }
      })
      setParameterList(ary)
    }

    setEditId(undefined)
    setIsAdd(false)
    form.resetFields()
  }, [isAdd, form, setParameterList, parameterList, editId])

  const handleAllSave = useCallback(
    async (record) => {
      try {
        const toSaveData = await form.validateFields()
        // if (toSaveData.paramType === 'Timestamp') {
        //   toSaveData.paramCode = dayjs(toSaveData.paramCode).format('YYYY-MM-DD HH:mm:ss')
        // }
        if (isAdd) {
          saveParameter.run({ ...toSaveData }, () => {
            filterForm.resetFields()
            onSearch()
            setEditId(undefined)
            setIsAdd(false)
            form.resetFields()
          })
        } else {
          saveParameter.run({ ...toSaveData, id: record.id }, () => {
            onSearch()
            setEditId(undefined)
            setIsAdd(false)
            form.resetFields()
          })
        }
      } catch (errInfo) {
        message.info('请将必填项填写完整！')
      }
    },
    [filterForm, form, isAdd, onSearch, saveParameter],
  )

  const onClick = useCallback(
    (action: string, record: any) => {
      switch (action) {
        case 'delete':
          if (editId) {
            message.info('请先将编辑内容保存！')
            return
          }
          if (isAdd) {
            message.info('请先将新增内容保存！')
            return
          }
          deleteParameter({ id: record.id }, () => {
            onSearch()
          })
          break
        case 'edit':
          handleEdit(record)
          break
        case 'abrogate':
          handleCancel()
          break
        case 'save':
          handleAllSave(record)
          break
        default:
          break
      }
    },
    [editId, isAdd, deleteParameter, handleEdit, handleCancel, handleAllSave, onSearch],
  )

  const [columns] = useColumn({
    _columns: column,
    onClick,
    actions: ['edit', 'delete'],
    width: 110,
    // fixed: 'right',
  })

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={3}
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增参数
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="paramName">
            <Input placeholder="输入参数名称查询" style={{ width: 190 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button
            type="primary"
            icon="search"
            onClick={() => {
              handleCancel()
              onSearch()
            }}
          >
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Form form={form}>
        <Table
          columns={columns}
          components={components}
          dataSource={parameterList}
          rowKey="id"
          current={pageNum}
          pageSize={pageSize}
          onPageChange={setPage}
          total={total}
          loading={loading || saveParameter.loading}
        />
      </Form>
    </Main>
  )
}

export default App
