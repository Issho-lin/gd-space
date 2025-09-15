/*
 * @Author: linqibin
 * @Date: 2023-10-19 11:52:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 11:17:18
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
  Select,
  Table,
} from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { Input } from 'antd'
import Main from '@/layouts/main'

const GatewayDevice: React.FC = () => {
  const { useFetchProjectOptionsApi, useFetchSupplierOptionsApi, useFetchProductOptionsApi } =
    useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { fetchSupplierOptions, supplierOptions } = useFetchSupplierOptionsApi()
  const { fetchProductOptions, productOptions } = useFetchProductOptionsApi()

  const { useGatewayDeviceList } = useApi('Gateway')
  const { getGateWayDeviceList, gatewayDeviceList, setGatewayDeviceList } = useGatewayDeviceList()

  const [projectCode, setProjectCode] = useState<string>()
  const [productKey, setProductKey] = useState<string>()

  useEffect(() => {
    if (projectCode && productKey) {
      getGateWayDeviceList({
        productKey,
        projectCode,
      })
    }
  }, [getGateWayDeviceList, productKey, projectCode])

  useEffect(() => {
    fetchSupplierOptions({ supplierType: 8 })
  }, [fetchSupplierOptions])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchProductOptions({
      status: 1,
    })
  }, [fetchProductOptions])

  const { useGatewayDeviceApi } = useApi('Gateway')
  const {
    getGatewayDevicePages,
    gatewayDevicePages,
    total,
    addGatewayDevice,
    editGatewayDevice,
    deleteGatwayDevice,
    loading,
    addLoading,
    editLoading,
  } = useGatewayDeviceApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    getGatewayDevicePages({
      ...page,
      ...queryParams,
    })
  }, [getGatewayDevicePages, page, queryParams])

  const [form] = Form.useForm()

  const [visible, setVisible] = useState(false)
  const [id, setId] = useState<number>()

  const onAdd = () => {
    setVisible(true)
    setId(undefined)
    form.resetFields()
  }

  const onActions = (type: string, record: (typeof gatewayDevicePages)[0]) => {
    if (type === 'edit') {
      setVisible(true)
      form.setFieldsValue({
        ...record,
        deviceName: record.did,
      })
      setId(record.id)
    } else if (type === 'delete') {
      deleteGatwayDevice({ id: record.id }, () => {
        if (page.pageNum > 1 && gatewayDevicePages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    width: 160,
    fixed: 'right',
    actions: ['edit', 'delete'],
    onClick: onActions,
  })

  const onFinish = (values: any) => {
    const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
    const deviceName = gatewayDeviceList.find((item) => item.value === values.did)?.label
    if (id) {
      editGatewayDevice(
        {
          ...values,
          projectName,
          id,
          deviceName,
        },
        () => {
          setVisible(false)
          setPage((p) => ({ ...p }))
        },
      )
      return
    }
    addGatewayDevice(
      {
        ...values,
        projectName,
        deviceName,
      },
      () => {
        setVisible(false)
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
      },
    )
  }

  useEffect(() => {
    if (!visible) {
      setProductKey('')
      setProjectCode('')
      setGatewayDeviceList([])
    }
  }, [setGatewayDeviceList, visible])

  useEffect(() => {
    if (visible) {
      const projectId = form.getFieldValue('projectId')
      const productId = form.getFieldValue('productId')
      if (projectId && productId) {
        const _projectCode = projectOptions.find((item) => item.value === projectId)?.code
        const _productKey = productOptions.find((item) => item.value === productId)?.code
        setProjectCode(_projectCode)
        setProductKey(_productKey)
      }
    }
  }, [form, productOptions, projectOptions, visible])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增网关设备
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={searchForm}>
          <Form.Item name="projectId">
            <Select
              placeholder="请选择项目"
              showSearch
              optionFilterProp="label"
              style={{ width: 220 }}
              options={projectOptions}
              allowClear
            />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              搜索
            </Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={gatewayDevicePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Modal
        title={id ? '编辑网关设备' : '新增网关设备'}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={id ? editLoading : addLoading}
      >
        <Form
          form={form}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
          onFinish={onFinish}
        >
          <Form.Item
            label="所属项目"
            name="projectId"
            rules={[{ required: true, message: '请选择项目' }]}
          >
            <Select
              options={projectOptions}
              placeholder="请选择项目"
              onChange={(_v, opt: any) => {
                setProjectCode(opt.code)
                form.resetFields(['deviceName', 'did'])
              }}
            />
          </Form.Item>
          <Form.Item
            label="厂商"
            name="supplierId"
            rules={[{ required: true, message: '请选择厂商' }]}
          >
            <Select options={supplierOptions} placeholder="请选择厂商" />
          </Form.Item>
          <Form.Item
            label="产品"
            name="productId"
            rules={[{ required: true, message: '请选择产品' }]}
          >
            <Select
              options={productOptions}
              placeholder="请选择产品"
              onChange={(_v, opt: any) => {
                setProductKey(opt.code)
                form.resetFields(['deviceName', 'did'])
              }}
            />
          </Form.Item>
          <Form.Item
            label="设备名称"
            name="deviceName"
            rules={[{ required: true, message: '请选择设备名称' }]}
          >
            <Select
              options={gatewayDeviceList}
              placeholder="请选择设备名称"
              onChange={(v) => {
                form.setFieldsValue({
                  did: v,
                })
              }}
            />
          </Form.Item>
          <Form.Item
            label="设备ID"
            name="did"
            rules={[{ required: true, message: '请输入设备ID' }]}
          >
            <Input disabled placeholder="设备ID" autoComplete="off" />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default GatewayDevice
