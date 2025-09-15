/*
 * @Author: linqibin
 * @Date: 2025-03-31 18:24:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-07 14:02:44
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, ButtonSeries, Empty, FuncButton, Loading, NewTitle, Table } from '@components'
import { useApi, useColumn, useLocation } from '@hooks'
import { Cascader, Form, Input, Row } from 'antd'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DeviceData: React.FC = () => {
  const {
    useFetchProductOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchProductCategoryOptionsApi,
  } = useApi('Common')

  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { fetchProductOptions, productOptions } = useFetchProductOptionsApi()

  const { useDeviceManageApi } = useApi('DeviceManage')
  const { fetchDeviceList, deviceList, total, loading } = useDeviceManageApi()

  const {
    Device: { useDeviceDataApi },
  } = useApi('Buildings')
  const {
    exportDeviceDataReal,
    exportRelDataLoading,
    propertyLoading,
    getProductProperty,
    productProperty,
  } = useDeviceDataApi()

  const [options, setOptions] = useState<any[]>([])
  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  useEffect(() => {
    console.log(history.state.usr?.options)
    if (history.state.usr?.options?.length) {
      setOptions(history.state.usr.options)
    } else {
      setOptions(
        categoryOptions.map((item) => ({
          ...item,
          isLeaf: false,
          level: 1,
        })),
      )
    }
  }, [categoryOptions])
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      console.log(targetOption)
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchProductSubCategoryOptions({
          productCategoryId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchProductOptions({
          subCategoryId: targetOption.value,
          status: 1,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchProductOptions, fetchProductSubCategoryOptions],
  )

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const productId = useMemo(() => {
    if (queryParams?.productCode?.length === 3) {
      return queryParams.productCode?.[2]
    }
    return undefined
  }, [queryParams.productCode])

  const productCode = useMemo(() => {
    return productOptions.find((item) => item.value === productId)?.code
  }, [productId, productOptions])

  useEffect(() => {
    if (productCode) {
      getProductProperty({ productCode })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productCode])

  useEffect(() => {
    if (productId) {
      fetchDeviceList({
        ...page,
        productId,
        categoryId: queryParams.productCode?.[0],
        subCategoryId: queryParams.productCode?.[1],
        searchKey: queryParams.searchKey,
        withRealData: true,
      })
    }
  }, [fetchDeviceList, page, queryParams, productId])

  const onSearch = () => {
    getQueryParams()
    console.log(queryParams)
  }

  const onReset = () => {
    form.resetFields(['searchKey'])
    getQueryParams()
  }

  const onExport = () => {
    exportDeviceDataReal({
      productId,
      deviceName: queryParams.searchKey,
    })
  }

  const navigate = useNavigate()

  const [dataColumns] = useColumn({
    _columns: [
      {
        key: 'deviceName',
        title: '设备名称',
      },
      {
        key: 'deviceCode',
        title: '设备编码',
      },
      ...(productProperty ?? []),
    ],
    fixed: 'right',
    actions: ['historyData'],
    onClick: (actionType, record: (typeof deviceList)[0]) => {
      console.log(actionType, record)
      navigate(
        location.pathname +
          '/' +
          record.id +
          '?productId=' +
          record.productId +
          '&categoryId=' +
          record.categoryId +
          '&subCategoryId=' +
          record.subCategoryId,
        { state: { options } },
      )
    },
  })

  const dataSource = useMemo(() => {
    return deviceList.map((item) => {
      const realDataValues = Object.values(item.realDatas)
      const realDatas: any = {}
      if (realDataValues.length) {
        realDataValues.forEach((d) => {
          realDatas[d.dataItemCode] = d.collectDataDesc
        })
      }
      return {
        ...item,
        deviceName: item.deviceName,
        deviceCode: item.deviceCode,
        ...realDatas,
      }
    })
  }, [deviceList])

  const { query } = useLocation<{ productId: string; categoryId: string; subCategoryId: string }>()

  useEffect(() => {
    if (query?.productId) {
      form.setFieldsValue({
        productCode: [query.categoryId, query.subCategoryId, +query.productId],
      })
      fetchProductOptions({
        subCategoryId: query.subCategoryId,
        status: 1,
      })
      getQueryParams()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, form])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportRelDataLoading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={form} layout="inline">
          <Form.Item name="productCode">
            <Cascader
              options={options}
              placeholder="请选择产品类型"
              loadData={loadData}
              allowClear={false}
              style={{
                width: 200,
              }}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Input placeholder="输入设备名称/设备编码" style={{ width: 180 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>

      {productProperty ? (
        <Table
          order
          rowKey="id"
          bordered={true}
          columns={dataColumns}
          dataSource={dataSource}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          loading={loading}
        />
      ) : (
        <Row style={{ height: 'calc(100% - 140px)' }}>
          <Empty description="请选择需要查询的产品类型" />
        </Row>
      )}
      <Loading show={propertyLoading || (!productProperty && loading)} />
    </Main>
  )
}

export default DeviceData
