/*
 * @Author: linqibin
 * @Date: 2023-12-07 15:23:39
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-06 15:10:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  Button,
  ButtonSeries,
  Form,
  FuncButton,
  Modal,
  NewTitle,
  Query,
  Select,
  Table,
  Text,
} from '@/components'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import { Input } from 'antd'
import { Regs } from '@/utils/check'
import { useEffect, useReducer, useState } from 'react'
import Main from '@/layouts/main'

const DeviceType: React.FC = () => {
  const { useFetchProductCategoryOptionsApi, useFetchProductSubCategoryOptionsApi } =
    useApi('Common')
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()

  const [filterSubCategoryOptions, setFilterSubCategoryOptions] = useState<OptionsType<any>[]>([])
  const [submitSubCategoryOptions, setSubmitSubCategoryOptions] = useState<OptionsType<any>[]>([])

  const [form] = Form.useForm()
  const [queryForm] = Form.useForm()

  const onCategoryChange = async (v: string, type: string) => {
    console.log(v)
    const res = await fetchProductSubCategoryOptions({ productCategoryId: v })
    if (type === 'filter') {
      setFilterSubCategoryOptions(res ?? [])
      queryForm.resetFields(['subCategoryId'])
    } else {
      setSubmitSubCategoryOptions(res ?? [])
      form.resetFields(['subCategoryId'])
    }
  }

  useEffect(() => {
    ;(async () => {
      const res = await fetchProductSubCategoryOptions()
      setFilterSubCategoryOptions(res ?? [])
    })()
  }, [fetchProductSubCategoryOptions])

  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])

  const { useDeviceTypeApi } = useApi('DeviceType')
  const {
    getDeviceTypePages,
    deviceTypePages,
    total,
    deleteDeviceType,
    activatedDeviceType,
    updateDeviceType,
    addDeviceType,
    loading,
    addLoading,
    updateLoading,
  } = useDeviceTypeApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [queryParams, getQueryParams] = useReducer(() => {
    return queryForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    setPage((pre) => ({ ...pre, pageNum: 1 }))
    getQueryParams()
  }

  useEffect(() => {
    getDeviceTypePages({
      ...page,
      ...queryParams,
    })
  }, [getDeviceTypePages, page, queryParams])

  const [visible, setVisible] = useState(false)
  const [typeCode, setTypeCode] = useState<string>()

  const onAdd = () => {
    setVisible(true)
    setTypeCode(undefined)
  }

  const onEdit = async (record: (typeof deviceTypePages)[0]) => {
    setTypeCode(record.typeCode)
    setVisible(true)
    form.setFieldsValue(record)
    const res = await fetchProductSubCategoryOptions({ productCategoryId: record.categoryId })
    setSubmitSubCategoryOptions(res ?? [])
  }

  const onDelete = (record: (typeof deviceTypePages)[0]) => {
    deleteDeviceType({ typeCode: record.typeCode }, () => {
      if (page.pageNum > 1 && deviceTypePages.length === 1) {
        setPage((pre) => ({ ...pre, pageNum: pre.pageNum - 1 }))
      } else {
        getQueryParams()
      }
    })
  }

  const onActivate = (record: (typeof deviceTypePages)[0]) => {
    Modal.confirm({
      title: `是否${record.typeStatus === 1 ? '禁用' : '启用'}当前设备类型？`,
      onOk: () => {
        activatedDeviceType(
          { typeCode: record.typeCode, typeStatus: +!record.typeStatus },
          getQueryParams,
        )
      },
    })
  }

  const onActions = (type: string, record: (typeof deviceTypePages)[0]) => {
    console.log(type)
    switch (type) {
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      case 'invoke':
        onActivate(record)
        break

      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'invoke', 'delete'],
    width: 160,
    fixed: 'right',
    onClick: onActions,
    renderCustom: {
      invoke: (record: (typeof deviceTypePages)[0]) => {
        return <a>{record.typeStatus === 1 ? '禁用' : '启用'}</a>
      },
    },
  })

  const onFinish = (values: any) => {
    console.log(values)
    if (typeCode) {
      updateDeviceType(
        {
          typeCode,
          typeName: values.typeName,
          remarks: values.remarks,
        },
        () => {
          setVisible(false)
          getQueryParams()
        },
      )
    } else {
      addDeviceType(values, () => {
        setVisible(false)
        setPage((pre) => ({ ...pre, pageNum: 1 }))
      })
    }
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setSubmitSubCategoryOptions([])
    }
  }, [form, visible])
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <Form form={queryForm} layoutMode="inline">
          <Form.Item name="categoryId">
            <Select
              style={{ width: 200 }}
              placeholder="请选择产品大类"
              allowClear
              showSearch
              optionFilterProp="label"
              options={categoryOptions}
              onChange={(v) => onCategoryChange(v, 'filter')}
            />
          </Form.Item>
          <Form.Item name="subCategoryId">
            <Select
              style={{ width: 200 }}
              placeholder="请选择产品小类"
              allowClear
              showSearch
              optionFilterProp="label"
              options={filterSubCategoryOptions}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="请输入设备类型名称/编码" />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        order
        rowKey="typeCode"
        columns={columns}
        dataSource={deviceTypePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Modal
        title={typeCode ? '编辑' : '新增'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={typeCode ? updateLoading : addLoading}
      >
        <Form
          form={form}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        >
          {!typeCode ? (
            <>
              <Form.Item
                name="categoryId"
                label="产品大类"
                rules={[{ required: true, message: '请选择产品大类' }]}
              >
                <Select
                  placeholder="请选择产品大类"
                  options={categoryOptions}
                  showSearch
                  optionFilterProp="label"
                  onChange={(v) => onCategoryChange(v, 'submit')}
                />
              </Form.Item>
              <Form.Item
                name="subCategoryId"
                label="产品小类"
                rules={[{ required: true, message: '请选择产品小类' }]}
              >
                <Select
                  placeholder="请选择产品小类"
                  showSearch
                  optionFilterProp="label"
                  options={submitSubCategoryOptions}
                />
              </Form.Item>
            </>
          ) : (
            <>
              <Form.Item label="产品大类" name="categoryName">
                <Text />
              </Form.Item>
              <Form.Item label="产品小类" name="subCategoryName">
                <Text />
              </Form.Item>
            </>
          )}
          <Form.Item name="typeName" label="设备类型" rules={[{ required: true }]}>
            <Input placeholder="请输入设备类型" maxLength={20} showCount />
          </Form.Item>
          <Form.Item
            name="typeCode"
            label="设备类型编码"
            rules={[
              { required: true },
              { pattern: Regs.en_Num, message: '请输入英文字母、下划线或数字' },
            ]}
          >
            {!typeCode ? (
              <Input placeholder="请输入设备类型编码" maxLength={50} showCount />
            ) : (
              <Text />
            )}
          </Form.Item>
          <Form.Item name="remarks" label="备注">
            <Input.TextArea
              placeholder="请输入内容，字符长度不得超过50个字"
              maxLength={50}
              showCount
              rows={4}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default DeviceType
