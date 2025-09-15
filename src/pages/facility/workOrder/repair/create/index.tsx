/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:13:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select, SubTitle, UploadFile } from '@/components'
import MainWithCard from '@/layouts/withCard'
import { Cascader, Col, Divider, Input, Radio, Row, TreeSelect } from 'antd'
import { useNavigate } from 'react-router-dom'
import SelectDevice from './selectDevice'
import styles from './index.module.less'
import { useApi, useLocation } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { AssetLedger } from '@/api/facility'
import { WORK_LEVEL_OPTIONS } from '@/pages/operate/const'

const mintype = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx']

const AddRepairWorkOrder: React.FC = () => {
  const {
    query: { id },
  } = useLocation<{ id: number }>()

  const navigate = useNavigate()

  const {
    WorkOrderRepair: { useRepairTypeList, useRepairOrderApi },
  } = useApi('Facility')
  const { repairTypeList } = useRepairTypeList()
  const { addRepairOrderApi } = useRepairOrderApi()

  const { useFetchFloorTreeApi, useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchFloorTreeOptions } = useFetchFloorTreeApi()

  const [areaOptions, setAreaOptions] = useState<any>([])

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (projectOptions) {
      setAreaOptions(
        projectOptions?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 1,
        })),
      )
    }
  }, [projectOptions])

  const loadFloor = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      console.log(targetOption)
      if (targetOption.level !== 1) {
        return
      }
      targetOption.loading = true
      const res = await fetchFloorTreeOptions({
        projectId: targetOption.value,
      })
      targetOption.loading = false

      console.log(res)

      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
      }
      setAreaOptions((pre: any) => [...pre])
    },
    [fetchFloorTreeOptions],
  )

  const [form] = Form.useForm()

  const [repairAreaId, setRepairAreaId] = useState<number[]>([])
  const [repairAreaName, setRepairAreaName] = useState<string[]>()

  const onChangeArea = (value: any, selectedOptions: any) => {
    console.log(value, selectedOptions)
    if (repairAreaId[0] !== value[0]) {
      form.setFieldsValue({
        deviceList: [],
      })
    }
    setRepairAreaId(value)
    setRepairAreaName(selectedOptions.map((item: any) => item.label))
  }

  const [repairTypeName, setRepairTypeName] = useState<string>()
  const onChangeRepairType = (_v: any, opt: any) => {
    setRepairTypeName(opt[0])
  }

  const onFinish = (values: any) => {
    const params = {
      projectId: values.repairArea[0],
      projectName: repairAreaName?.[0],
      repairArea: repairAreaName?.join('/'),
      addressDetail: values.addressDetail,
      orderSource: values.orderSource,
      repairTypeId: values.repairTypeId,
      repairTypeName,
      workLevel: values.workLevel,
      content: values.content,
      attachmentList: values.attachmentList?.map((item: any) => ({
        fileName: item.name,
        filePath: item.url,
      })),
      deviceAddRequestList: values.deviceList.map((item: any) => ({
        id: item.id,
        deviceNumber: item.deviceNumber,
        deviceName: item.deviceName,
      })),
    }
    console.log(params)
    addRepairOrderApi.run(params as any, () => {
      navigate(-1)
    })
  }

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <SubTitle>{id ? '编辑' : '新增'}维修工单</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button type="primary" onClick={() => form.submit()} loading={addRepairOrderApi.loading}>
              保存
            </Button>
          </ButtonSeries>
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <Form
          form={form}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
          style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
        >
          <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>维修信息</SubTitle>
          <Row>
            <Col span={24}>
              <Form.Item
                label="起单来源"
                name="orderSource"
                rules={[{ required: true, message: '请选择起单来源' }]}
                labelCol={{ span: 3 }}
                initialValue={1}
              >
                <Radio.Group>
                  <Radio value={1}>内部</Radio>
                  {/* <Radio value={2}>客户</Radio> */}
                </Radio.Group>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="报修区域"
                name="repairArea"
                rules={[{ required: true, message: '请选择报修区域' }]}
              >
                <Cascader
                  options={areaOptions}
                  loadData={loadFloor}
                  allowClear={false}
                  onChange={onChangeArea}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="详细地址"
                name="addressDetail"
                rules={[{ required: true, message: '请输入详细地址' }]}
              >
                <Input maxLength={200} showCount />
              </Form.Item>
            </Col>
          </Row>
          <Divider type="horizontal" />
          <SubTitle style={{ fontSize: 15, marginTop: 40, marginBottom: 20 }}>维修内容</SubTitle>
          <Row>
            <Col span={12}>
              <Form.Item
                label="维修种类"
                name="repairTypeId"
                rules={[{ required: true, message: '请选择维修种类' }]}
              >
                <TreeSelect treeData={repairTypeList} onChange={onChangeRepairType} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="workLevel"
                label="维修等级"
                rules={[{ required: true, message: '请选择维修等级' }]}
              >
                <Select options={WORK_LEVEL_OPTIONS} />
              </Form.Item>
            </Col>
            {!!repairAreaId?.length && (
              <Col span={24}>
                <Form.Item
                  label="关联设备"
                  labelCol={{ span: 3 }}
                  wrapperCol={{ span: 21 }}
                  name="deviceList"
                >
                  <SelectDevice projectId={repairAreaId[0]} />
                </Form.Item>
              </Col>
            )}
            <Col span={24}>
              <Form.Item
                label="维修内容"
                rules={[{ required: true, message: '请输入维修内容' }]}
                labelCol={{ span: 3 }}
                wrapperCol={{ span: 21 }}
                name="content"
              >
                <Input.TextArea rows={6} maxLength={200} showCount />
              </Form.Item>
              <Form.Item
                label="上传附件"
                labelCol={{ span: 3 }}
                wrapperCol={{ span: 21 }}
                name="attachmentList"
              >
                <UploadFile
                  maxCount={3}
                  withName={true}
                  uploadUrl={AssetLedger.AssetLedgerUploadUrl}
                  mintype={mintype}
                  maxSize={2 * 1024 * 1024}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
    </MainWithCard>
  )
}
export default AddRepairWorkOrder
