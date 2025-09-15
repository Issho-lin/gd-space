/*
 * @Author: linqibin
 * @Date: 2024-04-30 10:14:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 16:55:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/detail'
import { steps } from './const'
import type { FormInstance } from 'antd'
import { Modal, Row, Steps, message } from 'antd'
import { useMemo, useState } from 'react'
import { Button } from '@components'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import FirstStep from './firstStep'
import SecondStep from './secondStep'
import styles from './create.module.less'
import type { ReqAddQuotaPlan } from '@/api/energy/quota'
import DiffModal from './diff'
import { useApi } from '@hooks'

interface IProps {
  title: string
  form: FormInstance
  defaultCalendarList?: ReqAddQuotaPlan['energyQuotaCalendarList']
  defaultInfo?: any
  operateType: number
  quotaPlanId?: string
  approveStatus?: number
  planStatus?: number
}
const items = steps.map((item) => ({ key: item, title: item }))

const CreateQuotaPlan: React.FC<IProps> = ({
  title,
  form,
  defaultCalendarList,
  defaultInfo,
  operateType,
  quotaPlanId,
  approveStatus,
  planStatus,
}) => {
  const { t } = useTranslation('energy')
  const navigate = useNavigate()
  const { useQuotaCalendarApi, useQuotaPlanApi } = useApi('EnergyQuota')
  const { getQuotaCalendar, calendarLoading } = useQuotaCalendarApi()
  const { addQuotaPlan, addLoading, updateQuotaPlan, updateLoading } = useQuotaPlanApi()
  const [disabled, setDisabled] = useState(false)

  // const [firstForm] = Form.useForm()

  const [current, setCurrent] = useState(0)

  const onNext = () => {
    form.submit()
  }

  const onPrev = () => {
    setCurrent((pre) => pre - 1)
  }

  const [firstParams, setFirstParams] = useState<any>()

  const [calendarList, setCalendarList] = useState<ReqAddQuotaPlan['energyQuotaCalendarList']>([])

  const onFirstFinish = (v) => {
    setCurrent((pre) => pre + 1)
    console.log(v, defaultInfo)
    setFirstParams({
      ...v,
    })
    if (
      defaultCalendarList &&
      defaultInfo &&
      defaultInfo.planDate === v.planDate &&
      defaultInfo.splitType === v.splitType &&
      +defaultInfo.totalEnergy === +v.totalEnergy
    ) {
      if (
        v.splitType === 0 ||
        (+v.weightFactor.weightFactorHoliday === +defaultInfo.weightFactorHoliday &&
          +v.weightFactor.weightFactorWeekday === +defaultInfo.weightFactorWeekday &&
          +v.weightFactor.weightFactorWeekend === +defaultInfo.weightFactorWeekend)
      ) {
        setCalendarList(defaultCalendarList.map((item) => ({ ...item })))
        return
      }
    }
    getQuotaCalendar({
      planStartDate: v.planStartDate,
      planEndDate: v.planEndDate,
      splitType: v.splitType,
      totalEnergy: v.totalEnergy,
      unit: v.unit,
      ...v.weightFactor,
      // energyQuotaCalendarList: defaultCalendarList,
    }).then(setCalendarList)
  }

  const [showDiff, setShowDiff] = useState(false)
  const [diffValue, setDiffValue] = useState<number>()

  const params = useMemo(() => {
    if (!firstParams) {
      return {}
    }
    const energyModelId = firstParams.energyModelId
    // const energyModelId = energyModelItems[0]
    const energyModelSubItemIds = firstParams.energyModelSubItemId
    const energyModelSubItemId = energyModelSubItemIds[energyModelSubItemIds.length - 1]
    const maxDeviationRange = firstParams.maxDeviationRange.max
    const minDeviationRange = firstParams.minDeviationRange.min
    const normalRangeEnd = firstParams.normalRange.max
    const normalRangeStart = firstParams.normalRange.min
    const seriousDeviationMaxRange = firstParams.seriousDeviationMaxRange.max
    const seriousDeviationMinRange = firstParams.seriousDeviationMinRange.min
    // const energyQuotaCalendarList = await getQuotaCalendar({
    //   energyQuotaCalendarList: calendarList,
    //   planStartDate: firstParams.planStartDate,
    //   planEndDate: firstParams.planEndDate,
    //   splitType: firstParams.splitType,
    //   totalEnergy: firstParams.totalEnergy,
    //   unit: firstParams.unit,
    //   ...firstParams.weightFactor,
    // })
    return {
      ...firstParams,
      energyModelId,
      energyModelSubItemId,
      maxDeviationRange,
      minDeviationRange,
      normalRangeStart,
      normalRangeEnd,
      seriousDeviationMinRange,
      seriousDeviationMaxRange,
      ...firstParams.weightFactor,
      energyModel: undefined,
      energyTypeName: undefined,
      planDate: undefined,
      weightFactor: undefined,
      normalRange: undefined,
      energyQuotaCalendarList: calendarList,
    }
  }, [calendarList, firstParams])

  const onAuto = () => {
    if (!firstParams) {
      return
    }
    const v = firstParams
    getQuotaCalendar({
      energyQuotaCalendarList: calendarList,
      planStartDate: v.planStartDate,
      planEndDate: v.planEndDate,
      splitType: v.splitType,
      totalEnergy: v.totalEnergy,
      unit: v.unit,
      ...v.weightFactor,
    }).then((res) => {
      setCalendarList(res)
      setShowDiff(false)
    })
  }

  const [messageApi, messageHolder] = message.useMessage()
  const [modal, modalHolder] = Modal.useModal()

  const callback = (hasDiff?: boolean) => {
    if (hasDiff) {
      setShowDiff(false)
      modal.info({
        title: '能耗定额计划编辑成功，返回管理页面以查看能耗计划详情',
        okText: '返回',
        centered: true,
        onOk: () => {
          navigate(-1)
        },
      })
    } else {
      setDisabled(true)
      messageApi.open({
        type: 'info',
        content: '计划生成成功',
        duration: 3,
        onClose: () => {
          navigate(-1)
        },
      })
    }
  }

  const onGenerate = (hasDiff?: boolean) => {
    // const params = await getParams()
    if (operateType === 1) {
      addQuotaPlan(params, () => {
        callback(hasDiff)
      })
    } else if (quotaPlanId) {
      updateQuotaPlan(
        {
          ...params,
          quotaPlanId,
          approveStatus,
          planStatus,
        },
        () => {
          callback(hasDiff)
        },
      )
    }
  }

  const onDone = () => {
    console.log(calendarList, firstParams)
    const planTotalEnergy = firstParams.totalEnergy
    const realTotalEnergy = calendarList.reduce(
      (a, b) => a + Number(b.modifiedEnergy ?? b.quotaEnergy),
      0,
    )
    const diffEnergy = realTotalEnergy - planTotalEnergy
    console.log(diffEnergy, planTotalEnergy, realTotalEnergy)
    if (Math.abs(diffEnergy) > 0.1) {
      setShowDiff(true)
      setDiffValue(diffEnergy)
    } else {
      onGenerate(false)
    }
  }

  return (
    <Main
      title={title}
      footer={
        <Row justify="end" style={{ width: '100%' }}>
          <Button disabled={addLoading || updateLoading || disabled} onClick={() => navigate(-1)}>
            {t('cancel', { ns: 'common' })}
          </Button>
          {current < steps.length - 1 && (
            <Button type="primary" onClick={onNext}>
              {t('quota.plan.step_next')}
            </Button>
          )}
          {current > 0 && (
            <>
              <Button
                style={{ margin: '0 8px' }}
                onClick={onPrev}
                disabled={addLoading || updateLoading || disabled}
              >
                {t('quota.plan.step_previous')}
              </Button>
            </>
          )}
          {current === steps.length - 1 && (
            <Button
              type="primary"
              onClick={onDone}
              loading={addLoading || updateLoading}
              disabled={disabled}
            >
              {t('quota.plan.step_done')}
            </Button>
          )}
        </Row>
      }
    >
      <div className={styles.step_box}>
        <Steps current={current} items={items} labelPlacement="vertical" />
      </div>
      <div className={styles.content}>
        <div style={{ display: current === 0 ? 'block' : 'none' }}>
          <FirstStep form={form} onFinish={onFirstFinish} operateType={operateType} />
        </div>
        <div style={{ display: current === 1 ? 'block' : 'none' }}>
          <SecondStep
            data={firstParams}
            calendarList={calendarList}
            onChangeCalendarList={setCalendarList}
          />
        </div>
      </div>
      <DiffModal
        visible={showDiff}
        unit={firstParams?.unit}
        value={diffValue}
        onAuto={onAuto}
        autoLoading={calendarLoading}
        onGenerate={() => onGenerate(true)}
        generateLoading={addLoading || updateLoading}
        onHandle={() => setShowDiff(false)}
        onCancel={() => setShowDiff(false)}
      />
      {messageHolder}
      {modalHolder}
    </Main>
  )
}
export default CreateQuotaPlan
