import { ButtonSeries, Button, Form } from '@/components'
import { useContext, useState } from 'react'
import DealTask from '../deal/index'
import { useApi } from '@/hooks'
// import { history } from 'umi'
import { DefaultValuesContext } from '../operate'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
// const moment = require('moment')
interface IProps {
  // 任务状态,0-未开始,1-待办,2-整改中,3-完成待审核,4-延期待审核,5-关闭待审核,6-已关闭,7-已完成
  taskStatus: number // 核查任务状态   不同状态显示不同按钮  执行不同逻辑
  taskId: number // 核查任务ID
  checkObjectId: number // 核查对象ID  任务整改  提交维修工单 需要
  checkObjectName: string // 核查对象Name 任务整改  提交维修工单 需要
  rectificationEndTime: string // 任务结束时间  任务延期 需要
  rectificationPermission: boolean
  followUp: number
  followUpName: string
}
const BtnGroup: React.FC<IProps> = ({
  taskStatus,
  taskId,
  checkObjectName,
  rectificationEndTime,
  checkObjectId,
  rectificationPermission,
  followUp,
  followUpName,
}) => {
  const navigate = useNavigate()
  const { reload, active } = useContext(DefaultValuesContext)
  const [visible, setVisible] = useState<boolean>(false)
  const [title, setTitle] = useState<string>('')
  const [dealForm] = Form.useForm()
  const {
    QualityCheck: { useQualityCheckApi },
  } = useApi('Facility')
  const { fetchHandleQualityCheck } = useQualityCheckApi()
  // 取消 处理表单
  const onCancel = () => {
    setVisible(false)
    dealForm.resetFields()
    dealForm.setFieldsValue({
      checkObjectName: checkObjectName,
      rectifyEndDateOld: dayjs(rectificationEndTime),
    })
  }
  // 提交 处理表单
  const onFinish = (values: any) => {
    if (!taskId) return
    const params = { ...values, checkTaskId: taskId }
    if (title === '任务关闭') {
      params.checkTaskStatus = 5
      params.taskTrajectoryName = '申请任务关闭'
      params.operatorRecord = '申请任务关闭'
    }
    if (title === '任务完成') {
      params.checkTaskStatus = 3
      params.taskTrajectoryName = '任务完成'
      params.operatorRecord = '申请任务完成'
      params.rewardByName = values?.rewardBy ? values?.rewardBy.label : undefined
      params.rewardBy = values?.rewardBy ? values?.rewardBy.value : undefined
      params.uploadPath = values?.uploadPath ? JSON.stringify(values?.uploadPath) : undefined
    }
    if (title === '任务整改') {
      params.checkTaskStatus = 2
      params.taskTrajectoryName = '任务整改'
      params.operatorRecord = '任务整改'
      params.followUpName = values?.followUp ? values?.followUp.label : undefined
      params.followUp = values?.followUp ? values?.followUp.value : undefined
      params.questionCategoryId = values?.questionCategoryId
        ? values?.questionCategoryId[values?.questionCategoryId.length - 1]
        : undefined
      params.rectifyEndDate = values.rectifyEndDate
        ? values.rectifyEndDate?.format('YYYY-MM-DD HH:mm:ss')
        : undefined
      params.rectifyInfo = values?.rectifyInfo ? JSON.stringify(values?.rectifyInfo) : undefined
      params.repairOrder = {
        addressDetail: values?.addressDetail,
        content: values?.content,
        orderSource: values?.orderSource,
        projectId: checkObjectId,
        projectName: checkObjectName,
        repairArea: values?.repairArea
          ? values?.repairArea[values?.repairArea.length - 1]
          : undefined,
        repairTypeName: values?.repairTypeId ? values?.repairTypeId.label : undefined,
        repairTypeId: values?.repairTypeId ? values?.repairTypeId.value : undefined,
      }
      params.isRepairWorkOrder = +values?.isRepairWorkOrder
      delete params.addressDetail
      delete params.checkObjectName
      delete params.orderSource
      delete params.repairArea
      delete params.repairTypeId
      delete params.content
    }
    if (title === '整改完成') {
      params.checkTaskStatus = 3
      params.taskTrajectoryName = '任务完成'
      params.operatorRecord = '申请任务完成'
      params.uploadPath = values?.uploadPath ? JSON.stringify(values?.uploadPath) : undefined
    }
    if (title === '任务派发') {
      params.checkTaskStatus = 2
      params.taskTrajectoryName = '任务派发'
      params.operatorRecord = '任务派发'
      params.followUpName = values?.followUp ? values?.followUp.label : undefined
      params.followUp = values?.followUp ? values?.followUp.value : undefined
      params.uploadPath = values?.uploadPath ? JSON.stringify(values?.uploadPath) : undefined
    }
    if (title === '延期') {
      params.checkTaskStatus = 4
      params.taskTrajectoryName = '任务延期'
      params.operatorRecord = '提交延期申请'
      params.rectifyDelayDate = values.rectifyDelayDate
        ? values.rectifyDelayDate?.format('YYYY-MM-DD HH:mm:ss')
        : undefined
      delete params.rectifyEndDateOld
    }
    console.log('非审核处理', params)
    fetchHandleQualityCheck.run(params, () => {
      setVisible(false)
      dealForm.resetFields()
      if (params.taskTrajectoryName === '催办') {
        reload?.()
      } else {
        navigate(`/facilities/quality/check?active=${active}`)
      }
    })
  }
  // 完成 OR 关闭
  const finishhORClose = () => {
    setTitle(taskStatus === 2 ? '整改完成' : '任务关闭')
    setVisible(true)
  }
  // 派发 OR 整改
  const pushORChange = () => {
    setTitle(taskStatus === 2 ? '任务派发' : '任务整改')
    setVisible(true)
  }
  // 延期 OR 完成
  const delayORFinish = () => {
    setTitle(taskStatus === 2 ? '延期' : '任务完成')
    setVisible(true)
  }
  // 催办
  const reminders = () => {
    setTitle('催办')
    onFinish({
      followUp,
      followUpName,
      checkTaskStatus: 2,
      taskTrajectoryName: '催办',
      operatorRecord: '催办',
    })
  }
  const renderBtnGroup = () => {
    if (taskStatus === 2) {
      if (rectificationPermission) {
        return (
          <>
            <Button type="primary" onClick={finishhORClose}>
              完成
            </Button>
            <Button type="primary" onClick={pushORChange}>
              派发
            </Button>
            <Button type="primary" onClick={delayORFinish}>
              延期
            </Button>
          </>
        )
      } else {
        return (
          <Button type="primary" onClick={reminders} loading={fetchHandleQualityCheck.loading}>
            催办
          </Button>
        )
      }
    } else {
      return (
        <>
          <Button onClick={finishhORClose}>关闭</Button>
          <Button onClick={pushORChange}>整改</Button>
          <Button type="primary" onClick={delayORFinish}>
            完成
          </Button>
        </>
      )
    }
  }
  return (
    <>
      <ButtonSeries showCount={3}>{renderBtnGroup()}</ButtonSeries>
      <DealTask
        title={title}
        visible={visible}
        form={dealForm}
        onCancel={onCancel}
        onFinish={onFinish}
        checkObjectName={checkObjectName}
        rectificationEndTime={rectificationEndTime}
        confirmLoading={fetchHandleQualityCheck.loading}
      />
    </>
  )
}
export default BtnGroup
