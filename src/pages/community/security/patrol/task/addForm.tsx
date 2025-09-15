/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:50:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 09:31:51
 * @Description: 智能巡更-巡更任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './addForm.module.less'
import { Icon, ButtonSeries, Button, Form, Back } from '@/components'
import { useMemo, useCallback, useState, useEffect, useRef } from 'react'
import { buildTaskFormData, taskTypeOption } from './const'
import { Input, Select, DatePicker, Radio, TimePicker, Space } from 'antd'
import Equipment from './equipment'
import Executive from './executive'
import TimeMore from './timeMore'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import cx from 'classnames'

const { RangePicker } = DatePicker

const AddForm: React.FC<{
  visibility: boolean
  onCancel: () => void
  projectOptions: any[]
  taskType: string
  updataList: () => void
  isEdit?: boolean
  defaultData?: any
  updataDetail?: () => void
}> = ({
  visibility,
  onCancel,
  projectOptions,
  taskType,
  updataList,
  isEdit,
  defaultData,
  updataDetail,
}) => {
  const { useAddTaskAPi, useUpdateTaskAPi } = useApi('SecurityTask')
  const { dispatchAddTask, loading: addLoading } = useAddTaskAPi() //创建
  const { dispatchUpdateTask, loading: editLoading } = useUpdateTaskAPi() //编辑

  const excutiveRef = useRef<any>(null)
  const equipmentRef = useRef<any>(null)
  const timeMoreRef = useRef<any>(null)

  const [addForm] = Form.useForm()
  const [projectId, setProjectId] = useState(undefined)
  const [cycleType, setCycleType] = useState(0)

  const [devices, setDevices] = useState([])
  const [personList, setPersonList] = useState([])

  const onOk = useCallback(() => {
    addForm.submit()
  }, [addForm])

  //关闭重置
  const onTaskCancel = useCallback(() => {
    if (!isEdit) {
      addForm.resetFields()
      setProjectId(undefined)
      setCycleType(0)
      excutiveRef.current?.reset()
      equipmentRef.current?.reset()
      timeMoreRef.current?.reset()
    }
    onCancel()
  }, [addForm, isEdit, onCancel])

  //校验规则-抓图时段/ 截取时长 正整数
  const validateCheckTime = useCallback(() => {
    const regexp = /^[1-9]+[0-9]*$/
    const v = addForm.getFieldValue('checkTime')
    if (!v) {
      return Promise.reject(new Error('请输入' + taskTypeOption[taskType]?.checkTimeLabel))
    } else if (!regexp.test(v)) {
      return Promise.reject(new Error('请输入正整数'))
    } else {
      return Promise.resolve()
    }
  }, [addForm, taskType])

  //表单数据
  const taskFormData = useMemo(() => {
    return buildTaskFormData({ projectOptions, taskType, validateCheckTime })
  }, [projectOptions, taskType, validateCheckTime])

  const handleFieldChange = useCallback((key, e) => {
    if (key === 'projectId') {
      setProjectId(e.value)
      excutiveRef.current?.reset()
      equipmentRef.current?.reset()
    }

    if (key === 'cycleType') {
      setCycleType(e.target.value)
      timeMoreRef.current?.reset()
    }
  }, [])

  //完成并提交数据
  const onFinish = useCallback(
    (values) => {
      console.log(values, 'values')

      const { name, effectTime, modeType, dataWeeks, dataMoon, checkTime, dataDay, timeList } =
        values

      //生效时间
      const [startTime, endTime] =
        effectTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []
      //周期时间
      const [cycleStartTime, cycleEndTime] =
        dataDay?.map((item: string) => dayjs(item).format('HH:mm')) || []
      //抓图时段
      const timeLists: any[] = []
      timeList?.forEach((item: any, idx: number) => {
        const [startTimes, endTimes] =
          item.period?.map((items: string) => dayjs(items).format('HH:mm')) || []
        timeLists[idx] = {
          startTime: startTimes,
          endTime: endTimes,
        }
      })

      const taskInfo = {
        type: taskType === 'picture' ? 0 : 1, //任务类型
        projectId: values.projectId.value,
        projectName: values.projectId.label,
        name,
        startTime: startTime + ' 00:00:00',
        endTime: endTime + ' 23:59:59',
        modeType, //生成方式
        cycleConfig: {
          id: defaultData?.cycleInfo?.id,
          cycleType,
          cycleDay:
            cycleType === 1
              ? dataWeeks.toString()
              : cycleType === 2
              ? dataMoon.toString()
              : undefined,
          startTime: cycleStartTime,
          endTime: cycleEndTime,
          checkTime,
          timeList: timeLists,
        },
        devices, //设备
        personList, //执行人员
        id: defaultData?.id,
      }

      console.log(taskInfo, 'taskInfo')

      if (isEdit) {
        dispatchUpdateTask(taskInfo, () => {
          onTaskCancel()
          updataList()
          updataDetail?.()
        })
      } else {
        delete taskInfo.id
        delete taskInfo.cycleConfig.id
        dispatchAddTask(taskInfo, () => {
          onTaskCancel()
          updataList()
        })
      }
    },
    [
      cycleType,
      defaultData,
      devices,
      dispatchAddTask,
      dispatchUpdateTask,
      isEdit,
      onTaskCancel,
      personList,
      taskType,
      updataDetail,
      updataList,
    ],
  )

  //创建时的默认值
  useEffect(() => {
    if (visibility && !isEdit) {
      addForm?.setFieldsValue({ modeType: 1, cycleType: 0 })
    }
  }, [addForm, isEdit, visibility])

  const changeDevices = useCallback((v) => {
    setDevices(v)
  }, [])

  const changePersonList = useCallback((v) => {
    setPersonList(v)
  }, [])

  //编辑获取默认值
  const FormInfo = useMemo(() => {
    if (defaultData) {
      const { projectName, name, startTime, endTime, modeType, cycleInfo } = defaultData

      //抓图时段
      const timeLists: any[] = []
      cycleInfo?.timeList?.forEach((item: any, idx: number) => {
        timeLists[idx] = {
          period: [dayjs(item.startTime, 'HH:mm'), dayjs(item.endTime, 'HH:mm')],
        }
      })

      const info = {
        projectId: {
          key: defaultData.projectId,
          label: projectName,
          value: defaultData.projectId,
        },
        name,
        effectTime: [dayjs(startTime, 'YYYY-MM-DD'), dayjs(endTime, 'YYYY-MM-DD')],
        modeType,
        cycleType: cycleInfo?.cycleType,
        checkTime: cycleInfo?.checkTime,
        timeList: timeLists,
      }
      return info
    }
  }, [defaultData])

  //编辑设置默认值
  useEffect(() => {
    if (isEdit) {
      addForm?.setFieldsValue({
        ...FormInfo,
      })

      setCycleType(defaultData.cycleInfo?.cycleType)
      setProjectId(defaultData.projectId)
    } else {
      addForm?.resetFields()
    }
  }, [FormInfo, addForm, defaultData, isEdit])

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current < dayjs().endOf('day')
  }, [])

  const projectItem = useMemo(() => {
    return projectOptions.find((item) => item.value === projectId)?.extra
  }, [projectOptions, projectId])

  useEffect(() => {
    console.log('projectItem', projectItem)
  }, [projectItem])

  return (
    <div
      className={cx(
        styles['security-task-add'],
        { [styles.video]: taskType === 'video' },
        { [styles.edit]: isEdit === true },
      )}
      style={{ display: visibility ? 'block' : 'none' }}
    >
      <div className={styles.top}>
        <div className={styles.title}>
          <Back
            text={`创建${taskType === 'video' ? '视频' : '图片'}巡更任务`}
            onBack={onTaskCancel}
          />
        </div>
        <ButtonSeries>
          <Button onClick={onTaskCancel}>取消</Button>
          <Button type="primary" onClick={onOk} loading={addLoading}>
            确定
          </Button>
        </ButtonSeries>
      </div>
      <div className={styles.editTop}>
        <div className={styles.title}>
          {/* <div className={styles.gotoLayer} onClick={() => onTaskCancel()} />
          <span>编辑巡更任务</span> */}
          <Back text="编辑巡更任务" onBack={onTaskCancel} />
        </div>
        <Icon
          name="close"
          size={18}
          onClick={() => {
            onTaskCancel()
          }}
          className={styles['right-close']}
        />
      </div>
      <div className={styles.taskForm}>
        <Form
          form={addForm}
          layout={{ labelCol: { span: 4 }, wrapperCol: { span: 14 } }}
          onFinish={onFinish}
          style={{ margin: 'auto' }}
        >
          {taskFormData?.map((item) => {
            switch (item.field) {
              case 'INPUT':
                return (
                  <Form.Item
                    key={item.key}
                    name={[item.name]}
                    label={item.label}
                    rules={item.rules}
                    extra={item.name === 'checkTime' ? '秒' : ''}
                  >
                    <Input
                      placeholder={`请输入${item.label}`}
                      style={{ width: 334 }}
                      {...item.props}
                    />
                  </Form.Item>
                )
              case 'SELECT':
                return (
                  <Form.Item
                    key={item.key}
                    name={[item.name]}
                    label={item.label}
                    rules={item.rules}
                  >
                    <Select
                      placeholder={`请选择${item.label}`}
                      labelInValue
                      onChange={(e) => handleFieldChange(item.name, e)}
                      style={{ width: 334 }}
                    >
                      {item.options?.map((o: any) => (
                        <Select.Option key={o.value} value={o.value}>
                          {o.label}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                )
              case 'DATEPICKER':
                return (
                  <Form.Item
                    key={item.key}
                    name={[item.name]}
                    label={item.label}
                    rules={item.rules}
                  >
                    <RangePicker style={{ width: 334 }} disabledDate={disabledDate} />
                  </Form.Item>
                )
              case 'RADIO':
                return (
                  <Form.Item
                    key={item.key}
                    name={[item.name]}
                    label={item.label}
                    rules={item.rules}
                  >
                    <Radio.Group onChange={(e) => handleFieldChange(item.name, e)}>
                      {item.option?.map((i) => {
                        return (
                          <Radio value={i.value} key={i.value} disabled={i.disable}>
                            {i.label}
                          </Radio>
                        )
                      })}
                    </Radio.Group>
                  </Form.Item>
                )
              case 'TIMEORANGE':
                return (
                  <Form.List name="timeList" initialValue={[{}]} key={item.key}>
                    {(fields, { add, remove }) => (
                      <>
                        {fields.map(({ key, name, ...restField }, index) => {
                          return (
                            <Form.Item
                              key={key}
                              label={
                                <span style={{ opacity: index > 0 ? 0 : 1 }}>{item.label}</span>
                              }
                              className={fields.length === index + 1 ? 'timeList-last' : ''}
                              colon={index === 0}
                            >
                              <Form.Item
                                noStyle
                                {...restField}
                                name={[name, 'period']}
                                rules={item.rules}
                              >
                                <TimePicker.RangePicker format={'HH:mm'} style={{ width: 334 }} />
                              </Form.Item>

                              <Space style={{ alignItems: 'center' }}>
                                {fields.length > 1 && (
                                  // <MinusCircleOutlined
                                  //   className="dynamic-delete-button"
                                  //   onClick={() => remove(name)}
                                  // />
                                  <span className="dynamic-add-button" onClick={() => remove(name)}>
                                    -
                                  </span>
                                )}
                                {index === fields.length - 1 && (
                                  <span className="dynamic-add-button" onClick={() => add()}>
                                    +
                                  </span>
                                )}
                              </Space>
                            </Form.Item>
                          )
                        })}
                        {/* <Form.Item
                          colon={false}
                          className={fields.length > 1 ? 'timeList-more' : 'timeList-one'}
                          label={<span style={{ opacity: 0 }}>添加时段</span>}
                        >
                          <span className="dynamic-add-button" onClick={() => add()}>+</span>
                        </Form.Item> */}
                      </>
                    )}
                  </Form.List>
                )
              case 'EQUIPMENT':
                return (
                  <Form.Item
                    key={item.key}
                    colon={false}
                    label={<span style={{ opacity: 0 }}>选择时间</span>}
                  >
                    <Equipment
                      ref={equipmentRef}
                      projectId={projectId}
                      changeDevices={changeDevices}
                      form={addForm}
                      defaultInfo={defaultData?.deviceList}
                      isEdit={isEdit}
                    />
                  </Form.Item>
                )
              case 'EXECUTIVE':
                return (
                  <Form.Item key={item.key} label={item.label}>
                    <Executive
                      ref={excutiveRef}
                      projectItem={projectItem}
                      changePersonList={changePersonList}
                      defaultInfo={defaultData?.executorList}
                      isEdit={isEdit}
                    />
                  </Form.Item>
                )
              case 'TIMEMORE':
                return (
                  <Form.Item
                    key={item.key}
                    colon={false}
                    label={<span style={{ opacity: 0 }}>选择时间</span>}
                  >
                    <TimeMore
                      cycleType={cycleType}
                      form={addForm}
                      defaultInfo={defaultData?.cycleInfo}
                      isEdit={isEdit}
                      ref={timeMoreRef}
                    />
                  </Form.Item>
                )
              case 'SPAN':
                return (
                  <Form.Item
                    key={item.key}
                    colon={false}
                    label={<span className="form-span-text">{item.label}</span>}
                  >
                    <div />
                  </Form.Item>
                )
              default:
                break
            }
          })}
        </Form>
      </div>
      <div className={styles.editFooter}>
        <ButtonSeries>
          <Button onClick={onTaskCancel}>取消</Button>
          <Button type="primary" onClick={onOk} loading={editLoading}>
            确定
          </Button>
        </ButtonSeries>
      </div>
    </div>
  )
}
export default AddForm
