/*
 * @Author: liuyue
 * @Date: 2023-01-16 10:03:07
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-13 15:56:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Select, Drawer, SubTitle, Button } from '@/components'
import type { FormInstance } from 'antd'
import { Input, Row, message } from 'antd'
import { useCallback, useEffect, useState } from 'react'
// import type { RadioChangeEvent } from 'antd'
import styles from './addModel.module.less'
// import { useApi } from '@/hooks'
import Program from './Program'
import dayjs from 'dayjs'
import Media from './Media'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: FormInstance
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  edit?: boolean
  projectOptions: any
  mediaOptions: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onCancel, showModal, edit, projectOptions, onOk, confirmLoading }) => {
  //区域
  // const { useFetchFloorTreeApi } = useApi('Common')
  // const { buildingOptions, fetchFloorTreeOptions } = useFetchFloorTreeApi()
  const [selProject, setSelProject] = useState()
  const [dateChoose, setDateChoose] = useState<string>('day')

  const onProjectChange = useCallback((value) => {
    setSelProject(value)
  }, [])

  // useEffect(() => {
  //   if (selProject) {
  //     fetchFloorTreeOptions({ projectId: selProject })
  //   }
  // }, [fetchFloorTreeOptions, selProject])

  //表单提交
  const onFormFinish = useCallback(
    (values) => {
      if (!values.device?.devicePaths?.length) {
        return message.info('请选择设备')
      }
      if (!values.device?.programId) {
        return message.info('请选择媒体内容')
      }

      console.log(values)
      const strategyContent: { dateChoose: any; chooseData: any; param: any }[] = []
      values.strategyContent?.forEach((item: any) => {
        strategyContent.push({
          dateChoose: values.dateChoose,
          chooseData:
            values.dateChoose === 'week'
              ? item.chooseData1
              : values.dateChoose === 'custom'
              ? item.chooseData2.map((d: any) => dayjs(d).format('YYYY-MM-DD'))
              : [],
          param: item.params.map((p: any) => ({
            start: dayjs(p.param?.[0]).format('HH:mm:ss'),
            end: dayjs(p.param?.[1]).format('HH:mm:ss'),
          })),
        })
      })
      console.log(strategyContent)
      onFinish({
        projectId: values.projectId,
        projectName: projectOptions?.filter((item: any) => item.value === values.projectId)?.[0]
          ?.label,
        mediaId: values.mediaId,
        buildingId: values.buildingId?.join(','),
        planName: values.planName,
        // planType: values.planType,
        remarks: values.remarks,
        strategyContent: JSON.stringify(strategyContent),
        devicePaths: JSON.stringify(values.device?.devicePaths),
        programId: values.device?.programId,
        programName: values.device?.programName,
        programType: values.device?.programType,
        deviceId: values.device?.devicePaths
          ?.filter((item: string) => item.startsWith('device-'))
          ?.map((item: string) => item.replace('device-', '')),
        // startTimeVal: values['startTimeVal_' + values.planType],
        // startTimeType: values['startTimeType_' + values.planType],
        // endTimeVal: values['endTimeVal_' + values.planType],
        // endTimeType: values['startTimeType_' + values.planType],
      })
    },
    [onFinish, projectOptions],
  )

  const onModelCancel = useCallback(() => {
    onCancel()
  }, [onCancel])

  //计划执行方案
  // const [planType, setPlanType] = useState()

  // const onChange = useCallback((e: RadioChangeEvent) => {
  //   setPlanType(e.target.value)
  // }, [])

  // useEffect(() => {
  //   form?.setFieldsValue({ planType: planType })
  // }, [form, planType])

  useEffect(() => {
    //新增初始值
    // if (showModal && !edit) {
    //   form?.setFieldsValue({
    //     planType: 1,
    //   })
    //   // setPlanType(1)
    // }

    //编辑
    if (edit && showModal) {
      setSelProject(form?.getFieldValue('projectId'))
      // setPlanType(form?.getFieldValue('planType'))
      setDateChoose(form?.getFieldValue('dateChoose'))
    }
  }, [edit, form, showModal])

  useEffect(() => {
    if (showModal && projectOptions.length && !edit) {
      const pid = projectOptions[0]?.value
      form?.setFieldsValue({ projectId: pid })
      setSelProject(pid)
    }
  }, [edit, form, projectOptions, showModal])

  useEffect(() => {
    if (!showModal) {
      setSelProject(undefined)
      setDateChoose('day')
      form?.resetFields()
    }
  }, [form, showModal])

  return (
    <Drawer
      open={showModal}
      // onClose={onOk}
      onClose={onModelCancel}
      title="返回"
      width={930}
      footer={
        <Row justify="center">
          <Button style={{ padding: '10px 50px', marginLeft: 0 }} onClick={onModelCancel}>
            取消
          </Button>
          <Button type="primary" style={{ padding: '10px 50px', marginLeft: 12 }} onClick={onOk} loading={confirmLoading}>
            确定
          </Button>
        </Row>
      }
    >
      <SubTitle style={{ marginBottom: 30, marginTop: 32 }}>新增计划</SubTitle>
      <Form
        form={form}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
        onFinish={onFormFinish}
        className={styles['add-form']}
        width={772}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['projectId']}
          label={'项目名称'}
          rules={[{ required: true, message: '请选择项目名称' }]}
          colon={false}
        >
          <Select
            placeholder={'请选择项目名称'}
            options={projectOptions}
            disabled={edit}
            onChange={onProjectChange}
          />
        </Form.Item>

        <Form.Item
          name={['planName']}
          label={'计划名称'}
          rules={[{ required: true, message: '请输入分组名称' }]}
          colon={false}
        >
          <Input placeholder={'请输入分组名称'} maxLength={100} />
        </Form.Item>
        <Form.Item
          name={['remarks']}
          label={'计划描述'}
          rules={[{ required: false }]}
          colon={false}
        >
          <Input placeholder={'请输入计划描述'} maxLength={200} />
        </Form.Item>
        <Program dateChoose={dateChoose} onDateChooseChange={setDateChoose} />
        <Form.Item
          name="device"
          colon={false}
          labelCol={{ span: 1 }}
          wrapperCol={{ span: 23 }}
          label={<span style={{ opacity: 0 }}>设备</span>}
          // rules={[
          //   {
          //     validator(_, value) {
          //       if (!value?.devicePaths?.length) {
          //         return Promise.reject(new Error('请选择设备'))
          //       }
          //       if (!value?.programId) {
          //         return Promise.reject(new Error('请选择媒体内容'))
          //       }
          //       return Promise.resolve()
          //     },
          //   },
          // ]}
        >
          <Media projectId={selProject} />
        </Form.Item>
        {/* <Form.Item
          name={['buildingId']}
          label={'发布区域'}
          rules={[{ required: true }]}
          colon={false}
        >
          <Select placeholder={'请选择发布区域'} options={buildingOptions} mode="multiple" />
        </Form.Item>

        <Form.Item name={['mediaId']} label={'播放文件'} rules={[{ required: true }]} colon={false}>
          <Select placeholder={'请选择播放文件'} options={mediaOptions} />
        </Form.Item> */}
      </Form>
    </Drawer>
  )
}

export default AddModel
