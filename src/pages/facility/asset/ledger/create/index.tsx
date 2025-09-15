/*
 * @Author: linqibin
 * @Date: 2023-06-07 16:32:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-21 17:27:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Cascader, Col, Input, message, Row, Space, InputNumber } from 'antd'
import { Button, ButtonSeries, Form, UploadPicture, Select, SubTitle, Table } from '@/components'
import MainWithCard from '@/layouts/withCard'
import { useNavigate, useParams } from 'react-router-dom'
import { useApi, useColumn, useLocation } from '@/hooks'
import Title from '../title'
import { _deviceColumns, useColumns, PurchaseModeOptions } from './const'
import AddDevice from './DeviceSelect'
import AddSparePart from './addSparePart'
import styles from './index.module.less'
import { useEffect, useMemo, useState } from 'react'
import type { ResDevice, ResSparePart, ResMaterialStock } from '@/api/facility/asset/ledger'
import { AssetLedger } from '@/api/facility'
import ExtraFields from './extraFields'

interface IP {
  defaultValues?: any
}

const CreateAssetLedger: React.FC<IP> = ({ defaultValues }) => {
  const { operate } = useParams<{ operate: string }>()
  const {
    query: { id },
  } = useLocation<{ id: number }>()

  const navigate = useNavigate()

  const [form] = Form.useForm()
  const [extraForm] = Form.useForm()

  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  // 项目id
  const [projectId, setProjectId] = useState<number>()

  // 资产分类
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { getAssetClassifyTree, assetClassifyTree } = useAssetClassifyApi()

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])

  // 资产品牌
  const {
    AssetBrand: { useAssetBrandList },
  } = useApi('Facility')
  const { queryAssetBrandList, assetBrandList } = useAssetBrandList()

  useEffect(() => {
    queryAssetBrandList()
  }, [queryAssetBrandList])

  // 资产状态
  const {
    AssetStatus: { useAssetStatusList },
  } = useApi('Facility')
  const { fetchAssetStatusList, assetStatusList } = useAssetStatusList()

  useEffect(() => {
    fetchAssetStatusList()
  }, [fetchAssetStatusList])

  // 空间位置
  const {
    Common: { useProBuildTreeApi },
  } = useApi('Integration')
  const { fetchProBuildTree, proBuildTree } = useProBuildTreeApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchProBuildTree({
      projectId,
    })
  }, [fetchProBuildTree, projectId])

  const spaceOptions = useMemo(() => {
    return (
      proBuildTree?.[0]?.children.map((item) => ({ label: item.title, value: item.dataId })) ?? []
    )
  }, [proBuildTree])

  // 扩展字段
  const {
    AssetClassify: { useAssetClassifyExtraFields },
  } = useApi('Facility')
  const { getExtraFieldByClassificationId, extraFields } = useAssetClassifyExtraFields()

  // const extendedFieldsMap = useMemo(() => {
  //   const map = new Map()
  //   extraFields.forEach((item) => {
  //     map.set(item.code, item.name)
  //   })
  //   return map
  // }, [extraFields])

  // 新增物联设备标记
  const [showAddDevice, setShowAddDevice] = useState(false)
  const [showAddSparePart, setShowAddSparePart] = useState(false)

  const [deviceSource, setDeviceSource] = useState<ResDevice[]>([])
  const [sparePartSource, setSparePartSource] = useState<ResMaterialStock[]>([])

  // 点击新增物联设备
  const onAddDevice = () => {
    if (!projectId) {
      message.info('请先选择所属项目')
      return
    }
    setShowAddDevice(true)
  }
  // 点击新增备品备件
  const onAddSparePart = () => {
    if (!projectId) {
      message.info('请先选择所属项目')
      return
    }
    setShowAddSparePart(true)
  }
  /** 编辑-已关联设备表 */
  const relatedMap = useMemo(() => {
    const relatedList = defaultValues?.relatedDeviceList || []
    return new Map<number, number>([
      ...relatedList.map((item: any) => [item.id, item.assetLedgerRelatedId]),
    ])
  }, [defaultValues?.relatedDeviceList])

  // 添加物联设备
  const onSubmitDevice = (value: ResDevice[]) => {
    setDeviceSource(
      value.map((item) => ({
        ...item,
        isRelated: relatedMap.has(item.id),
        assetLedgerRelatedId: relatedMap.get(item.id) ?? 0,
      })),
    )
    setShowAddDevice(false)
  }
  // 添加备品备件
  const onSubmitSparePart = (value: ResMaterialStock[]) => {
    const keys = sparePartSource.map((item) => item.materialId)
    const newItem = value.filter((item) => !keys.includes(item.materialId))
    const res = newItem.map((item) => ({
      ...item,
      id: 0,
      demandQuantity: 1,
      replaceCycleUnit: '天',
      storehouseStockInfoId: item.id,
    }))
    setSparePartSource((p) => [...p, ...res])
    setShowAddSparePart(false)
  }
  // 删除关联设备
  const onDelete = (type: string, record: ResDevice) => {
    if (type !== 'delete') {
      return
    }
    setDeviceSource((list) => list.filter((item) => item.id !== record.id))
  }
  // 物联设备表格配置
  const [deviceColumns] = useColumn({
    _columns: _deviceColumns,
    actions: ['delete'],
    admin: true,
    fixed: 'right',
    width: 100,
    onClick: onDelete,
  })
  // 删除备品备件
  const onDeleteSparePart = (actionType: string, record: ResSparePart) => {
    if (actionType === 'delete') {
      setSparePartSource((list) => list.filter((item) => item.materialId !== record.materialId))
    }
  }
  // 设置更换周期
  const onChangeCycle = (n: number, record: ResSparePart) => {
    setSparePartSource((list) =>
      list.map((item) => {
        if (item.materialId === record.materialId) {
          return { ...record, replaceCycle: n }
        }
        return item
      }),
    )
  }
  // 设置需求数量
  const onChangeCount = (n: number, record: ResSparePart) => {
    setSparePartSource((list) =>
      list.map((item) => {
        if (item.materialId === record.materialId) {
          return { ...record, demandQuantity: n }
        }
        return item
      }),
    )
  }
  const onChangeCycleUnit = (unit: string, record: ResSparePart) => {
    console.log({ unit, record })
    setSparePartSource((list) =>
      list.map((item) => {
        if (item.id === record.id) {
          return { ...record, replaceCycleUnit: unit }
        }
        return item
      }),
    )
  }
  // 备品备件表格配置
  const [sparePartColumns] = useColumns(
    onDeleteSparePart,
    onChangeCycle,
    onChangeCount,
    onChangeCycleUnit,
  )
  // 修改项目
  const onChangeProject = (value: number) => {
    setProjectId(value)
    form.setFieldsValue({
      space: undefined,
    })
    setDeviceSource([])
  }

  // const onChangeStatus = (v: number) => {
  //   fetchStatusConfig({ assetStatusId: v })
  // }

  // 新增编辑台账
  const {
    AssetLedger: { useAssetLedgerApi },
  } = useApi('Facility')
  const { addAssetLedger, updateAssetLedger } = useAssetLedgerApi()

  const onFinish = async (values: any) => {
    const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
    const spaceName = spaceOptions.find((item) => item.value === values.space)?.label
    const brandName = assetBrandList.find((item) => item.value === values.brandId)?.label
    const assetStatusName = assetStatusList.find(
      (item) => item.value === values.assetStatusId,
    )?.label
    const params = {
      ...values,
      projectName,
      brandName,
      classificationId: values.classificationIds[values.classificationIds.length - 1],
      classificationParentId: values.classificationIds[0],
      classificationIds: undefined,
      spaceName,
      assetStatusName,
      assetImage: values.assetImage?.length ? JSON.stringify(values.assetImage) : '',
      relatedDeviceList: deviceSource.map((item) => ({
        deviceId: item.id,
        deviceName: item.deviceName,
        deviceNumber: item.deviceId,
        id: item.assetLedgerRelatedId,
      })),
      relatedSparePartsList: sparePartSource.map((item) => ({
        id: item?.id,
        materialId: item.materialId,
        materialCode: item.materialCode,
        replaceCycle: item.replaceCycle,
        replaceCycleUnit: item.replaceCycleUnit,
        demandQuantity: item.demandQuantity,
        // @ts-ignore
        storehouseStockInfoId: item.storehouseStockInfoId,
      })),
    }
    console.log(params)
    const extendedFields = extraForm.getFieldsValue()

    const validate = await extraForm.validateFields()

    console.log(validate)

    const extendedInfo: any[] =
      extraFields?.map((item) => {
        const value = extendedFields?.[item.code]
        console.log(value)
        if (typeof value === 'object' && value !== null) {
          return {
            [item.code]: value?.label ?? '',
            name: item.name,
            id: value.id,
            type: item.type,
          }
        }
        return {
          [item.code]: value
            ? value.replaceAll(defaultValues?.imagePath, '').replaceAll('null', '')
            : '',
          name: item.name,
          type: item.type,
        }
      }) ?? []

    console.log(extendedFields, extendedInfo)
    // if (extendedInfo) {
    //   return
    // }

    if (`${operate}` === '2' && id) {
      updateAssetLedger.run(
        {
          id,
          ...params,
          extendedInfo: JSON.stringify(extendedInfo),
          auditStatus: defaultValues.auditStatus,
          relatedSparePartsList: params.relatedSparePartsList.map((item: any) => ({
            ...item,
            id: item.id ? item.id : 0,
          })),
        },
        () => {
          navigate('/facilities/asset/ledger')
        },
      )
      return
    }
    addAssetLedger.run(
      {
        ...params,
        extendedInfo: JSON.stringify(extendedInfo),
      },
      () => {
        navigate('/facilities/asset/ledger')
      },
    )
  }

  const onChangeClassification = (value: number[]) => {
    if (!value.length) {
      return
    }
    getExtraFieldByClassificationId({
      classificationId: value[value.length - 1],
    })
  }

  const onSave = () => {
    form.submit()
    extraForm.submit()
  }

  useEffect(() => {
    if (`${operate}` !== '2') {
      return
    }
    if (!defaultValues) {
      return
    }
    if (defaultValues.baseInfo) {
      console.log(defaultValues.baseInfo)
      form.setFieldsValue(defaultValues.baseInfo)
      setProjectId(defaultValues.baseInfo.projectId)
      const classificationIds = defaultValues.baseInfo.classificationIds
      if (classificationIds?.length) {
        getExtraFieldByClassificationId({
          classificationId: classificationIds[classificationIds.length - 1],
        })
      }
    }
    if (defaultValues.extendedInfo) {
      console.log(defaultValues.extendedInfo)
      extraForm.setFieldsValue(defaultValues.extendedInfo)
    }
    setDeviceSource(defaultValues.relatedDeviceList ?? [])
    setSparePartSource(defaultValues.relatedSparePartsVOList ?? [])
  }, [defaultValues, extraForm, form, getExtraFieldByClassificationId, operate])

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <SubTitle>{`${operate}` === '1' ? '新增' : '编辑'}设备台账</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button
              type="primary"
              onClick={onSave}
              loading={addAssetLedger.loading || updateAssetLedger.loading}
            >
              保存
            </Button>
          </ButtonSeries>
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <Title name="基本信息" />
        <Form
          form={form}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
          style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
          onFinish={onFinish}
        >
          <Row>
            <Col span={12}>
              <Form.Item label="所属项目" name="projectId" rules={[{ required: true }]}>
                <Select
                  options={projectOptions}
                  onChange={onChangeProject}
                  placeholder="请选择项目"
                  disabled={`${operate}` === '2'}
                />
              </Form.Item>
              <Form.Item label="资产分类" name="classificationIds" rules={[{ required: true }]}>
                <Cascader
                  options={assetClassifyTree as any}
                  fieldNames={{ value: 'id' }}
                  placeholder="请选择资产分类"
                  allowClear={false}
                  onChange={onChangeClassification as any}
                  disabled={`${operate}` === '2'}
                />
              </Form.Item>
              <Form.Item label="品牌" name="brandId">
                <Select options={assetBrandList} placeholder="请选择品牌" allowClear />
              </Form.Item>
              <Form.Item label="资产状态" name="assetStatusId" rules={[{ required: true }]}>
                <Select
                  options={assetStatusList}
                  placeholder="请选择资产状态"
                  disabled={`${operate}` === '2'}
                  // onChange={onChangeStatus}
                />
              </Form.Item>
              <Form.Item label="购置方式" name="purchaseMode" rules={[{ required: true }]}>
                <Select options={PurchaseModeOptions} placeholder="请选择购置方式" />
              </Form.Item>
              <Form.Item label="详细位置" name="location">
                <Input placeholder="请输入详细位置" maxLength={200} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="设备资产名称" name="deviceName" rules={[{ required: true }]}>
                <Input placeholder="请输入资产名称" maxLength={50} />
              </Form.Item>
              <Form.Item label="资产设备编号" name="deviceNumber">
                <Input placeholder="系统自动生成" disabled />
              </Form.Item>
              <Form.Item label="型号" name="modelNumber">
                <Input placeholder="请输入型号" maxLength={50} />
              </Form.Item>
              <Form.Item label="价格" name="cost">
                <InputNumber
                  placeholder="请输入价格（元）"
                  style={{ width: '100%' }}
                  maxLength={9}
                />
              </Form.Item>
              <Form.Item label="所在位置" name="space">
                <Select options={spaceOptions} placeholder="请选择所在位置" allowClear />
              </Form.Item>
              <Form.Item label="备注" name="remark">
                <Input placeholder="请填写备注" maxLength={200} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="资产图片" labelCol={{ span: 3 }} wrapperCol={{ span: 20 }}>
                <Space>
                  <Form.Item name="assetImage" noStyle>
                    <UploadPicture
                      maxCount={3}
                      uploadUrl={AssetLedger.AssetLedgerUploadUrl}
                      imagePath={defaultValues?.imagePath}
                    />
                  </Form.Item>
                  <span className={styles.help}>
                    资产图片 支持jpg，jpeg，png格式，最多可上传3张
                  </span>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
        {!!extraFields?.length && (
          <>
            <Title name="扩展信息" />
            <Form
              // form={form}
              form={extraForm}
              layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
              style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
            >
              <Row>
                {extraFields.map((item) => (
                  <Col span={12} key={item.id}>
                    <Form.Item
                      label={item.name}
                      name={item.code}
                      rules={[{ required: item.isNull === 1 }]}
                    >
                      <ExtraFields item={item} />
                    </Form.Item>
                  </Col>
                ))}
              </Row>
            </Form>
          </>
        )}
        <Title name="关联备品备件">
          <Button type="primary" icon="add" onClick={onAddSparePart}>
            新增
          </Button>
        </Title>
        <div style={{ margin: '10px auto 40px', maxWidth: 1280 }}>
          <Table
            rowKey="materialId"
            columns={sparePartColumns}
            dataSource={sparePartSource}
            pagination={false}
            scrollY={300}
          />
          <AddSparePart
            visible={showAddSparePart}
            onCancel={() => setShowAddSparePart(false)}
            projectId={projectId}
            onSubmit={onSubmitSparePart}
            selectedKeys={sparePartSource.map((item) => item.materialId)}
          />
        </div>
        <Title name="关联物联设备">
          <Button type="primary" icon="add" onClick={onAddDevice}>
            新增
          </Button>
        </Title>
        <div style={{ margin: '10px auto 40px', maxWidth: 1280 }}>
          {/* <Row justify="end" style={{ marginBottom: 10 }}>
            <Button type="primary" icon="add" onClick={onAdd}>
              新增
            </Button>
          </Row> */}
          <Table
            rowKey="id"
            columns={deviceColumns}
            dataSource={deviceSource}
            pagination={false}
            scrollY={300}
          />
          <AddDevice
            visible={showAddDevice}
            onCancel={() => setShowAddDevice(false)}
            projectId={projectId}
            onSubmit={onSubmitDevice}
            multiple={true}
            selectedList={deviceSource}
            // selectedKeys={deviceSource.map((item) => item.id)}
          />
        </div>
      </div>
    </MainWithCard>
  )
}

export default CreateAssetLedger
