import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import type { Dayjs } from 'dayjs'
import { Regs } from '@/utils/check'
import { PLAN_TYPE_OPTIONS, range } from './const'
import { Form, Modal, Select } from '@/components'
import type { InspectionPath } from '@/api/facility'
import { useCallback, useEffect, useState } from 'react'
import type { FormInstanceType } from '@/components/form/type'
import { EXECUTION_CYCLE_OPTIONS } from '../const'
import { Input, Radio, Row, Col, DatePicker, Checkbox, TimePicker, Space, Card } from 'antd'
import TreeTransfer from './treeTransfer '
type PropsType = {
  visible: boolean
  form: FormInstanceType
  onClose: () => void
  onFinish: (v: any) => void
  initIsAlways: boolean
  inspectionPathId?: number
  id?: number
  initTargetKeys?: { pointId: number; stdItemId: number }[]
  confirmLoading?: boolean
}
export type DataSourceType = {
  checkid: string
  id: number
  index: number
  name: string
}
export type DataNode = {
  title: string
  key: string
  id: number
  isLeaf: boolean
  pointId?: number
  pointType?: number
  checkable?: boolean
  selectable?: boolean
  children?: DataNode[]
}
const AddForm: React.FC<PropsType> = ({
  id,
  visible,
  onClose,
  form,
  onFinish,
  initTargetKeys,
  initIsAlways,
  inspectionPathId,
  confirmLoading
}) => {
  const [pathOptions, setPathOptions] = useState<{ label: string; value: number }[]>([])
  const [pathId, setPathId] = useState<number>()
  const [treeData, setTreeData] = useState<DataNode[]>([])
  const [startTime, setStartTime] = useState<Dayjs | null>()
  const [endDate, setEndDate] = useState<string>('')
  const [endTime, setEndTime] = useState<Dayjs | null>()
  const [startDate, setStartDate] = useState<string>('')
  const [isAlways, setIsAlways] = useState<boolean>(false)
  const [loadedKeys, setLoadedKeys] = useState<string[]>([])
  const [targetKeys, setTargetKeys] = useState<string[]>([])
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const {
    InspectionType: { useInspectionTypeApi },
    InspectionPath: { useInspectionPathApi },
  } = useApi('Facility')
  const { typeOptions, queryTypeApi } = useInspectionTypeApi()
  const { queryInspectionPathList, queryInspectionPathDetailApi } = useInspectionPathApi()
  const onChangePath = (p: number) => {
    if (p !== pathId) {
      setTargetKeys([])
      setTreeData([])
      setLoadedKeys([])
    }
  }
  const initPathPoint = useCallback(() => {
    if (!pathId) return
    queryInspectionPathDetailApi({ id: pathId }, (data) => {
      const _treeDate = data?.inspectionPathPoints?.map((item) => {
        return {
          title: item.pointName,
          key: `${item.id}`,
          id: item.id,
          pointId: item.pointId,
          pointType: item.pointType,
          children: item.itemsStdList.map((_item) => ({
            title: _item.stdName,
            id: _item.id,
            key: `${item.id}_${_item.id}`,
            isLeaf: true,
          })),
          isLeaf: false,
          checkable: false,
          selectable: false,
        }
      })
      setTreeData(_treeDate)
    })
  }, [queryInspectionPathDetailApi, pathId])

  const onChange = (keys: string[]) => {
    setTargetKeys(keys)
  }
  useEffect(() => {
    if (initTargetKeys) {
      const _pathId = form.getFieldValue('inspectionPathId')
      setPathId(_pathId)
      const _targetKeys = initTargetKeys.map((item) => `${item.pointId}_${item.stdItemId}`)
      setTargetKeys(_targetKeys)
    }
  }, [initTargetKeys, form, inspectionPathId])
  useEffect(() => {
    queryTypeApi({ bussType: 1, businessType: 1 })
  }, [queryTypeApi])
  useEffect(() => {
    queryInspectionPathList((list: InspectionPath.ResInspectionPathList[]) =>
      setPathOptions((list ?? []).map((item) => ({ label: item.pathName, value: item.id }))),
    )
  }, [queryInspectionPathList])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!pathId) return
    initPathPoint()
  }, [pathId, initPathPoint])
  useEffect(() => {
    setTargetKeys([])
    setTreeData([])
    setLoadedKeys([])
    setPathId(undefined)
  }, [form, visible])
  useEffect(() => {
    setIsAlways(initIsAlways)
  }, [initIsAlways])

  useEffect(() => {
    if (!startDate || !endDate) return
    const startVal = dayjs(startDate).valueOf()
    const endVal = dayjs(endDate).valueOf()
    if (startVal > endVal) {
      form.setFieldsValue({
        startDate: dayjs(endDate),
        endDate: dayjs(startDate),
      })
      setStartDate(endDate)
      setEndDate(startDate)
    }
  }, [startDate, endDate, form])
  useEffect(() => {
    if (!startTime || !endTime) return
    const startVal = startTime.valueOf()
    const endVal = endTime.valueOf()
    if (startVal > endVal) {
      form.setFieldsValue({
        startTime: endTime,
        endTime: startTime,
      })
      setStartTime(endTime)
      setEndTime(startTime)
    }
  }, [startTime, endTime, form])
  const disabledDateStart = (cur: Dayjs) => {
    if (endDate) {
      return cur > dayjs(endDate) || cur < dayjs().subtract(1, 'day')
    } else {
      return cur < dayjs().subtract(1, 'day')
    }
  }

  const disabledDateEnd = useCallback(
    (cur) => {
      if (startDate) {
        return cur < dayjs(startDate).add(1, 'day')
      } else {
        return cur < dayjs()
      }
    },
    [startDate],
  )
  const disabledRangeTime = useCallback(() => {
    if (startTime) {
      const startHours = +startTime.format('HH')
      const startMinutes = +startTime.format('mm')
      const disabledHours = () => {
        return range(0, 24).splice(0, startHours)
      }
      const disabledMinutes = (selectedHour: number) => {
        if (startHours === selectedHour) {
          return range(0, 60).splice(0, startMinutes)
        }
        return []
      }
      return { disabledHours, disabledMinutes }
    }
    return {
      disabledHours: () => [],
      disabledMinutes: () => [],
    }
  }, [startTime])
  const onFormFinish = useCallback(
    (values: any) => {
      const keys = targetKeys.map((item) => item.split('_'))
      // const stdItemList = keys.map(([parentKey, childKey]) => {
      //   const parentData = treeData.find((data) => data.id === +parentKey)
      //   const childData = (parentData?.children ?? []).find(
      //     (data) => data.id === +childKey,
      //   ) as DataNode
      //   return { pointId: childData?.id, stdItemId: parentData?.id }
      // })
      // console.log({ keys, stdItemList })
      console.log(values)

      const project = values?.projectId
      const params = {
        ...values,
        projectId: project?.key,
        stdItemList: keys.map(([pointId, stdItemId]) => ({
          stdItemId: +stdItemId,
          pointId: +pointId,
        })),
        projectName: project?.label,
        isAlways: values.isAlways?.[0] ? 1 : 0,
        startDate: dayjs(values.startDate).format('YYYY-MM-DD'),
        endDate: dayjs(values.endDate).format('YYYY-MM-DD'),
        startTime: dayjs(values.startTime).format('HH:mm:ss'),
        endTime: dayjs(values.endTime).format('HH:mm:ss'),
      }
      console.log('新增OR编辑巡检计划', params)
      onFinish(params)
    },
    [onFinish, targetKeys],
  )
  return (
    <Modal
      open={visible}
      onCancel={() => {
        onClose()
      }}
      onOk={() => form.submit()}
      width={780}
      title={id ? '编辑巡检计划' : '新增巡检计划'}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFormFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
        initialValues={{ planType: 1, isAlways: [false] }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="projectId"
              label="项目名称"
              rules={[{ required: true, message: '必填项' }]}
            >
              <Select
                disabled={id !== undefined}
                placeholder="请选择项目"
                labelInValue
                options={projectOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="planName"
              label="巡检计划名称"
              rules={[
                { required: true, message: '必填项' },
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 30, message: '最长30个字符' },
              ]}
            >
              <Input autoComplete="off" placeholder="请输入巡检计划名称" />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="planType"
              label="巡检计划类型"
              rules={[{ required: true, message: '必填项' }]}
            >
              <Radio.Group options={PLAN_TYPE_OPTIONS} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="inspectionPathId"
              label="巡检路线"
              rules={[{ required: true, message: '必填项' }]}
            >
              <Select
                placeholder="请选择巡检路线"
                options={pathOptions}
                onSelect={setPathId}
                onChange={onChangePath}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              name="stdItemTypeId"
              label="巡检项类型"
              rules={[{ required: true, message: '必填项' }]}
            >
              <Select placeholder="请选择巡检项类型" options={typeOptions} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="预计工时"
              name="expectWorkingHours"
              rules={[
                { required: true, message: '必填项' },
                { pattern: Regs.number, message: '请填写数字' },
                { max: 9, message: '最长9个字符' },
              ]}
            >
              <Input
                autoComplete="off"
                addonAfter="分"
                maxLength={9}
                placeholder="请输入预计工时"
              />
            </Form.Item>
          </Col>
        </Row>
        <Card style={{ marginBottom: 10 }}>
          <TreeTransfer
            loadedKeys={loadedKeys}
            dataSource={treeData}
            targetKeys={targetKeys}
            onChange={onChange}
          />
        </Card>
        <Form.Item
          label="执行周期"
          name="executeCycle"
          rules={[{ required: true, message: '必填项' }]}
        >
          <Select placeholder="请选择执行周期" options={EXECUTION_CYCLE_OPTIONS} />
        </Form.Item>
        <Form.Item shouldUpdate={(prev, cur) => prev.executeCycle !== cur.executeCycle} noStyle>
          {({ getFieldValue }) => {
            const cyc = getFieldValue('executeCycle')
            if (cyc === 1) {
              return (
                <>
                  <Row justify="space-between">
                    <Col span={24}>
                      <Form.Item label="生效周期" labelCol={{ span: 4 }} wrapperCol={{ span: 24 }}>
                        <Space>
                          <Form.Item
                            name="startDate"
                            rules={[{ required: true, message: '请选择开始日期' }]}
                          >
                            <DatePicker
                              style={{ width: '200px' }}
                              onChange={(_date, dateString) => setStartDate(dateString)}
                              disabledDate={disabledDateStart}
                              placeholder="请选择开始日期"
                            />
                          </Form.Item>
                          <Form.Item
                            name="endDate"
                            rules={[{ required: !isAlways, message: '请选择结束日期' }]}
                          >
                            <DatePicker
                              disabled={isAlways}
                              style={{ width: '200px' }}
                              onChange={(_date, dateString) => setEndDate(dateString)}
                              disabledDate={disabledDateEnd}
                              placeholder="请选择结束日期"
                            />
                          </Form.Item>
                          <Form.Item name="isAlways" wrapperCol={{ offset: 1 }}>
                            <Checkbox.Group onChange={(e) => setIsAlways(!!e[0])}>
                              <Checkbox value={true}>永不过期</Checkbox>
                            </Checkbox.Group>
                          </Form.Item>
                        </Space>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="space-between">
                    <Col span={24}>
                      <Form.Item label="执行时间" labelCol={{ span: 4 }}>
                        <Space>
                          <Form.Item
                            name="startTime"
                            rules={[{ required: true, message: '请选择执行开始时间段' }]}
                          >
                            <TimePicker
                              format="HH:mm"
                              onChange={(date) => setStartTime(date)}
                              style={{ width: '200px' }}
                              placeholder="请选择执行开始时间段"
                            />
                          </Form.Item>
                          <Form.Item
                            name="endTime"
                            rules={[{ required: true, message: '请选择执行结束时间段' }]}
                          >
                            <TimePicker
                              format="HH:mm"
                              disabledTime={disabledRangeTime}
                              style={{ width: '200px' }}
                              onChange={(date) => setEndTime(date)}
                              placeholder="请选择执行结束时间段"
                            />
                          </Form.Item>
                        </Space>
                      </Form.Item>
                    </Col>
                  </Row>
                </>
              )
            }
            if (cyc === 2) {
              return (
                <>
                  <Row justify="space-between">
                    <Col span={24}>
                      <Form.Item label="生效周期" labelCol={{ span: 4 }} wrapperCol={{ span: 24 }}>
                        <Space>
                          <Form.Item
                            name="startDate"
                            rules={[{ required: true, message: '请选择开始日期' }]}
                          >
                            <DatePicker
                              style={{ width: '200px' }}
                              onChange={(_date, dateString) => setStartDate(dateString)}
                              disabledDate={disabledDateStart}
                              placeholder="请选择开始日期"
                            />
                          </Form.Item>
                          <Form.Item
                            name="endDate"
                            rules={[{ required: !isAlways, message: '请选择结束日期' }]}
                          >
                            <DatePicker
                              style={{ width: '200px' }}
                              disabled={isAlways}
                              onChange={(_date, dateString) => setEndDate(dateString)}
                              disabledDate={disabledDateEnd}
                              placeholder="请选择结束日期"
                            />
                          </Form.Item>
                          <Form.Item name="isAlways" wrapperCol={{ offset: 1 }}>
                            <Checkbox.Group onChange={(e) => setIsAlways(!!e[0])}>
                              <Checkbox value={true}>永不过期</Checkbox>
                            </Checkbox.Group>
                          </Form.Item>
                        </Space>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="space-between">
                    <Col span={24}>
                      <Form.Item label="执行时间" labelCol={{ span: 4 }}>
                        <Space>
                          <Form.Item
                            name="startTime"
                            rules={[{ required: true, message: '请选择执行开始时间段' }]}
                          >
                            <TimePicker
                              format="HH:mm"
                              onChange={(date) => setStartTime(date)}
                              style={{ width: '200px' }}
                              placeholder="请选择执行开始时间段"
                            />
                          </Form.Item>
                          <Form.Item
                            name="endTime"
                            rules={[{ required: true, message: '请选择执行结束时间段' }]}
                          >
                            <TimePicker
                              format="HH:mm"
                              disabledTime={disabledRangeTime}
                              style={{ width: '200px' }}
                              onChange={(date) => setEndTime(date)}
                              placeholder="请选择执行结束时间段"
                            />
                          </Form.Item>
                        </Space>
                      </Form.Item>
                    </Col>
                  </Row>
                </>
              )
            }
            return null
          }}
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
