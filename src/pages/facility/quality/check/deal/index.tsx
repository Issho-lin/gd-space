/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 16:35:47
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Modal, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import CloseTask from './closeTask'
import ApprovalTask from './approvalTask'
import FinishTask from './finishTask'
import RectifyTask from './rectifyTask'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import FinishRectifyTask from './finishRectifyTask'
import FollowTask from './followTask'
import DelayTask from './delayTask'
import dayjs from 'dayjs'
// const moment = require('moment')
interface IProps {
  title: string
  form: FormInstanceType
  visible: boolean
  checkObjectName?: string
  rectificationEndTime?: string
  onCancel?: () => void
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}
const DealTask: React.FC<IProps> = ({
  visible,
  onCancel,
  onFinish,
  form,
  title,
  checkObjectName,
  rectificationEndTime,
  confirmLoading
}) => {
  const { useStaffWithUserList } = useApi('Staff')
  const { fetchStaffList, staffList } = useStaffWithUserList()
  useEffect(() => {
    fetchStaffList({ pageNum: 1, pageSize: 100000 })
  }, [fetchStaffList])
  // 初始化 Form 数据
  useEffect(() => {
    form.setFieldsValue({
      checkObjectName: checkObjectName,
      rectifyEndDateOld: dayjs(rectificationEndTime),
    })
  }, [checkObjectName, form, rectificationEndTime])
  const handleFinish = (values: any) => {
    const params = { ...values }
    onFinish?.(params)
  }
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={title}
      onOk={() => form.submit()}
      width={760}
      confirmLoading={confirmLoading}
    >
      <Form
        layoutMode="vertical"
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 24 } }}
        onFinish={handleFinish}
        initialValues={{
          closeReason: 0,
          isQualified: 1,
          orderSource: 3,
          isRepairWorkOrder: false,
        }}
      >
        {title && title === '任务派发' && <FollowTask staffList={staffList} />}
        {title && title === '整改完成' && <FinishRectifyTask />}
        {title && title === '任务整改' && <RectifyTask staffList={staffList} />}
        {title && title === '任务完成' && <FinishTask staffList={staffList} />}
        {title && title === '任务关闭' && <CloseTask />}
        {title && title === '延期' && <DelayTask />}
        {title && title === '审核' && <ApprovalTask />}
      </Form>
    </Modal>
  )
}
export default DealTask
