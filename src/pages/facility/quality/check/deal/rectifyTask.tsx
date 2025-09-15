import { Form, UploadPicture, Button } from '@/components'
import { useApi } from '@/hooks'
import { CheckTaskUploadUrl } from '@/api/facility/quality/check'
import { PlusOutlined } from '@ant-design/icons'
import { WORK_LEVEL_OPTIONS } from '../const'
import dayjs from 'dayjs'
// const moment = require('moment')
import {
  Radio,
  Input,
  Space,
  Select,
  DatePicker,
  InputNumber,
  Switch,
  Row,
  Col,
  TreeSelect,
  Cascader,
} from 'antd'
import { useCallback, useEffect, useState } from 'react'
interface IProps {
  staffList: any[]
}
const RectifyTask: React.FC<IProps> = ({ staffList }) => {
  // 报修区域
  const [areaOptions, setAreaOptions] = useState<any>([])
  // 问题分类树
  const {
    QualityCfg: { useQualityQuestionApi },
    WorkOrderRepair: { useRepairTypeList },
  } = useApi('Facility')
  const { useFetchFloorTreeApi, useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { questionClassifyTree, getQuestionClassifyTree } = useQualityQuestionApi()
  const { fetchFloorTreeOptions } = useFetchFloorTreeApi()
  const { repairTypeList } = useRepairTypeList()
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
  useEffect(() => {
    getQuestionClassifyTree({})
  }, [getQuestionClassifyTree])
  const loadFloor = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      if (targetOption.level !== 1) {
        return
      }
      targetOption.loading = true
      const res = await fetchFloorTreeOptions({
        projectId: targetOption.value,
      })
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
      }
      setAreaOptions((pre: any) => [...pre])
    },
    [fetchFloorTreeOptions],
  )
  return (
    <>
      <Row justify="space-between">
        <Col span={11}>
          <Form.Item label="核查对象" name="checkObjectName">
            <Input disabled />
          </Form.Item>
        </Col>
        <Col span={11}>
          <Form.Item
            label="问题分类"
            name="questionCategoryId"
            rules={[{ required: true, message: '请选择问题分类' }]}
          >
            <Cascader
              placeholder="请选择问题分类"
              fieldNames={{ label: 'classificationName', value: 'id' }}
              options={questionClassifyTree}
              allowClear={false}
            />
          </Form.Item>
        </Col>
      </Row>
      <Row justify="space-between">
        <Col span={11}>
          <Form.Item
            label="截止日期"
            name="rectifyEndDate"
            rules={[{ required: true, message: '请选择截止日期' }]}
          >
            <DatePicker
              format="YYYY年MM月DD日"
              style={{ width: '100%' }}
              disabledDate={(cur) => cur < dayjs().startOf('day')}
            />
          </Form.Item>
        </Col>
        <Col span={11}>
          <Form.Item
            label="跟进人"
            name="followUp"
            rules={[{ required: true, message: '请选择跟进人' }]}
          >
            <Select
              fieldNames={{ label: 'employeeName', value: 'employeeId' }}
              labelInValue
              options={staffList}
              placeholder="请选择跟进人"
            />
          </Form.Item>
        </Col>
      </Row>
      <Row justify="space-between">
        <Col span={11}>
          <Form.Item label="扣罚分值" name="deductPointsScore">
            <InputNumber max={100} min={0} placeholder="请输入扣罚分值" style={{ width: '100%' }} />
          </Form.Item>
        </Col>
        <Col span={11}>
          <Form.Item label="发起维修工单" name="isRepairWorkOrder">
            <Switch />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item
        shouldUpdate={(prev, cur) => prev.isRepairWorkOrder !== cur.isRepairWorkOrder}
        noStyle
      >
        {({ getFieldValue }) => {
          const isRepairWorkOrder = getFieldValue('isRepairWorkOrder')
          if (isRepairWorkOrder) {
            return (
              <>
                <Row justify="space-between">
                  <Col span={11}>
                    <Form.Item label="起单来源" name="orderSource">
                      <Radio.Group disabled>
                        {/* <Radio value={1}>内部</Radio>
                    <Radio value={2}>客户</Radio> */}
                        <Radio value={3}>品质核查</Radio>
                      </Radio.Group>
                    </Form.Item>
                  </Col>
                  <Col span={11}>
                    <Form.Item
                      label="报修区域"
                      name="repairArea"
                      rules={[{ required: true, message: '请选择报修区域' }]}
                    >
                      <Cascader
                        placeholder="请选择报修区域"
                        options={areaOptions}
                        loadData={loadFloor}
                        allowClear={false}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row justify="space-between">
                  <Col span={11}>
                    <Form.Item
                      label="详细地址"
                      name="addressDetail"
                      rules={[{ required: true, message: '请输入详细地址' }]}
                    >
                      <Input
                        autoComplete="off"
                        placeholder="请输入详细地址"
                        maxLength={200}
                        showCount
                      />
                    </Form.Item>
                  </Col>
                  <Col span={11}>
                    <Form.Item
                      label="维修种类"
                      name="repairTypeId"
                      rules={[{ required: true, message: '请选择维修种类' }]}
                    >
                      <TreeSelect
                        labelInValue
                        placeholder="请选择维修种类"
                        treeData={repairTypeList}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row justify="space-between">
                  <Col span={11}>
                    <Form.Item
                      label="维修等级"
                      name="workLevel"
                      rules={[{ required: true, message: '请选择维修等级' }]}
                    >
                      <Select options={WORK_LEVEL_OPTIONS} placeholder="请选择维修等级" />
                    </Form.Item>
                  </Col>
                </Row>
                <Row justify="space-between">
                  <Col span={24}>
                    <Form.Item
                      label="维修内容"
                      rules={[{ required: true, message: '请输入维修内容' }]}
                      name="content"
                    >
                      <Input.TextArea
                        placeholder="请输入维修内容"
                        rows={4}
                        maxLength={200}
                        showCount
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </>
            )
          } else {
            return null
          }
        }}
      </Form.Item>
      <div
        style={{
          color: '#757171',
        }}
      >
        整改信息
      </div>
      <Form.List name="rectifyInfo">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Space key={key} direction="vertical" style={{ display: 'flex' }}>
                <Row justify="space-between">
                  <Col span={22}>
                    <Form.Item {...restField} label={'描述' + key + 1} name={[name, 'info']}>
                      <Input.TextArea rows={4} placeholder="请输入描述" maxLength={500} showCount />
                    </Form.Item>
                  </Col>
                  <Col span={1} offset={1}>
                    <a onClick={() => remove(name)}>删除</a>
                  </Col>
                </Row>
                <Form.Item label={'图片'}>
                  <Space direction="vertical">
                    <span>目前支持的文件类型为jpg、png，限制上传4张</span>
                    <Form.Item name={[name, 'pics']} noStyle>
                      <UploadPicture
                        maxCount={4}
                        uploadUrl={CheckTaskUploadUrl}
                        accept="image/jpeg,image/jpg,image/png"
                      />
                    </Form.Item>
                  </Space>
                </Form.Item>
              </Space>
            ))}
            <Form.Item>
              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                添加
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
    </>
  )
}
export default RectifyTask
