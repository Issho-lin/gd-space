/*
 * @Author: linqibin
 * @Date: 2024-04-30 14:29:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-28 11:04:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withCard'
import styles from './detail.module.less'
import { Back, Button, Descriptions, SubTitle, Modal } from '@components'
import { useTranslation } from 'react-i18next'
import { APPROVAL_TYPE_MAP, approvalInfoColumns } from './const'
import { Form, Input, Row } from 'antd'
import TimeLine from './timeLine'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@hooks'
import { SPLIT_MODE_MAP } from '../quota/plan/const'
import ViewCalendar from '../quota/plan/ViewCalendar'
import type { ResApprovalPages } from '@/api/energy/approval'
import dayjs from 'dayjs'

const ApprovalDetail: React.FC = () => {
  const { t } = useTranslation('energy')

  const { id } = useParams<{ id: string }>()

  const { query } = useLocation<{ queryType: string; approvalId: string }>()

  const { useApprovalApi } = useApi('EnergyApproval')
  const {
    getApprovalInfo,
    approvalInfo,
    approveOperation,
    approvalRevoke,
    getApprovalLog,
    approvalLogs,
    confirmLoading,
  } = useApprovalApi()

  useEffect(() => {
    if (!query.approvalId) {
      return
    }
    getApprovalLog({ approvalId: +query.approvalId })
  }, [getApprovalLog, query.approvalId])

  useEffect(() => {
    console.log(id)
    if (!id || !query.approvalId) return
    getApprovalInfo({ quotaPlanId: +id, approvalId: +query.approvalId })
  }, [getApprovalInfo, id, query.approvalId])

  const basicInfo = useMemo(() => {
    const record = history.state?.usr as ResApprovalPages
    if (!record) {
      return null
    }
    return {
      approvalTypeName: APPROVAL_TYPE_MAP.get(record.approvalType),
      initiatorName: record.initiatorName,
      initiationTime: dayjs(record.initiationTime).format('YYYY-MM-DD HH:mm:ss'),
      approvalSpendTime: record.approvalSpendTime,
      rejectRemark: record.rejectRemark,
      approvalStatus: record.approvalStatus,
      isRevoke: record.isRevoke,
      isApproved: record.isApproved,
      handlingMethod: record.handlingMethod,
    }
  }, [])

  const planInfoColumns = useMemo(() => {
    return [
      { key: 'createTime', label: t('approval.create_time') },
      { key: 'createName', label: t('approval.creator') },
      { key: 'updateTime', label: t('approval.last_update_time') },
      { key: 'updateName', label: t('approval.last_updator') },
      { key: 'planName', label: t('approval.plan_name') },
      { key: 'energyModelName', label: t('approval.model_name') },
      { key: 'planDate', label: t('approval.plan_time') },
      {
        key: 'totalEnergy',
        label: t('approval.energy_total') + (approvalInfo?.unit ? `（${approvalInfo.unit}）` : ''),
      },
      { key: 'splitTypeName', label: t('approval.split_mode') },
      { key: 'biasRange', label: t('approval.bias_rang') },
    ]
  }, [approvalInfo?.unit, t])

  const planInfo = useMemo(() => {
    return {
      createTime: approvalInfo?.createTime,
      createName: approvalInfo?.createName,
      updateName: approvalInfo?.updateName,
      updateTime: approvalInfo?.updateTime,
      planName: (
        <span
          style={{
            color:
              typeof approvalInfo?.oldPlanName === 'string' &&
              approvalInfo?.planName !== approvalInfo?.oldPlanName
                ? 'red'
                : 'inherit',
          }}
        >
          {approvalInfo
            ? `${approvalInfo.planName}` +
              (typeof approvalInfo.oldPlanName === 'string' &&
              approvalInfo.planName !== approvalInfo.oldPlanName
                ? `（原：${approvalInfo.oldPlanName}）`
                : '')
            : ''}
        </span>
      ),
      energyModelName: approvalInfo?.energyModelSubItemName?.split('/')?.[0],
      planDate: (
        <span
          style={{
            color: typeof approvalInfo?.oldPlanDate === 'string' ? 'red' : 'inherit',
          }}
        >
          {approvalInfo
            ? `${approvalInfo.planStartDate}~${approvalInfo.planEndDate}` +
              (typeof approvalInfo.oldPlanDate === 'string'
                ? `（原：${approvalInfo.oldPlanDate}）`
                : '')
            : '--'}
        </span>
      ),
      totalEnergy: (
        <span
          style={{
            color:
              typeof approvalInfo?.oldTotalEnergy === 'string' &&
              approvalInfo?.oldTotalEnergy !== approvalInfo?.totalEnergy
                ? 'red'
                : 'inherit',
          }}
        >
          {approvalInfo
            ? `${approvalInfo.totalEnergy}` +
              (typeof approvalInfo?.oldTotalEnergy === 'string' &&
              approvalInfo.oldTotalEnergy !== approvalInfo.totalEnergy
                ? `（原：${approvalInfo.oldTotalEnergy}）`
                : '')
            : '--'}
        </span>
      ),
      splitTypeName: (
        <span
          style={{
            color:
              typeof approvalInfo?.oldSplitType === 'number' &&
              approvalInfo?.splitType !== approvalInfo?.oldSplitType
                ? 'red'
                : 'inherit',
          }}
        >
          {approvalInfo
            ? `${SPLIT_MODE_MAP.get(approvalInfo.splitType)}` +
              (typeof approvalInfo?.oldSplitType === 'number' &&
              approvalInfo.oldSplitType !== approvalInfo.splitType
                ? `（原：${SPLIT_MODE_MAP.get(approvalInfo.oldSplitType)}）`
                : '')
            : '--'}
        </span>
      ),
      biasRange: (
        <span
          style={{
            color: typeof approvalInfo?.oldDeviationRange === 'string' ? 'red' : 'inherit',
          }}
        >
          {`正常范围：${
            approvalInfo
              ? `${approvalInfo?.normalRangeStart}% ~ ${approvalInfo?.normalRangeEnd}%`
              : '--'
          }；偏差范围：${
            approvalInfo
              ? `${approvalInfo?.minDeviationRange}% ~ ${approvalInfo?.normalRangeStart}%，${approvalInfo?.normalRangeEnd}% ~ ${approvalInfo?.maxDeviationRange}%`
              : '--'
          }；严重偏差范围：${
            approvalInfo
              ? `负无限 ~ ${approvalInfo?.minDeviationRange}%，${approvalInfo?.maxDeviationRange}% ~ 正无限`
              : '--'
          }。`}
          <br />
          {typeof approvalInfo?.oldDeviationRange === 'string'
            ? `（原：${approvalInfo.oldDeviationRange}）`
            : ''}
        </span>
      ),
    }
  }, [approvalInfo])

  const [modal, contextHolder] = Modal.useModal()

  const navigate = useNavigate()

  const onPassOrReject = async (approvalStatus: number, rejectRemark?: string) => {
    if (!query.approvalId || !id) {
      return
    }
    await approveOperation(
      {
        approvalStatus,
        approvalId: +query.approvalId,
        quotaPlanId: +id,
        rejectRemark,
      },
      () => {
        // getApprovalInfo({ quotaPlanId: +id })
        // getApprovalLog({ approvalId: +query.approvalId })
        navigate('/lighting/energyManage/approval?queryType=' + query.queryType)
      },
    )
  }

  const onPass = () => {
    modal.confirm({
      title: '您确定需要通过吗？',
      centered: true,
      onOk: async () => {
        await onPassOrReject(1)
      },
    })
  }

  const [showReject, setShowReject] = useState(false)
  const [form] = Form.useForm()

  const onReject = () => {
    setShowReject(true)
  }

  const onSubmitReject = async (value: any) => {
    await onPassOrReject(2, value.remark)
    setShowReject(false)
  }

  const onRepeal = () => {
    modal.confirm({
      title: '您确定需要撤销吗？',
      centered: true,
      onOk: async () => {
        if (!query.approvalId || !id) {
          return
        }
        await approvalRevoke({ approvalId: +query.approvalId }, () => {
          // getApprovalInfo({ quotaPlanId: +id })
          // getApprovalLog({ approvalId: +query.approvalId })
          navigate('/lighting/energyManage/approval?queryType=' + query.queryType)
        })
      },
    })
  }

  const onLink = () => {
    navigate(
      `/lighting/energyManage/quota-plan/3?projectId=${approvalInfo?.projectId}&projectName=${approvalInfo?.projectName}&quotaPlanId=${approvalInfo?.quotaPlanId}&approvalId=${query.approvalId}&pre=true`,
    )
  }

  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-detail']}
    >
      <div className={styles.left}>
        <div className={styles.tool}>
          <Back
            dir="rtl"
            text={t('approval.detail')}
            onBack={() => {
              navigate('/lighting/energyManage/approval?queryType=' + query.queryType)
            }}
          />
          {query.queryType === '0' &&
            ((basicInfo?.approvalStatus === 0 && basicInfo?.handlingMethod === 1) ||
              (!basicInfo?.isApproved && basicInfo?.handlingMethod === 2)) && (
              <Button.Group>
                <Button onClick={onReject}>{t('approval.reject')}</Button>
                <Button onClick={onPass}>{t('approval.pass')}</Button>
              </Button.Group>
            )}
          {query.queryType === '1' &&
            basicInfo?.approvalStatus === 0 &&
            basicInfo.isRevoke === 0 && <Button onClick={onRepeal}>{t('approval.repeal')}</Button>}
        </div>
        <div className={styles['detail-list']}>
          <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>
            {t('approval.approval_info')}
          </SubTitle>
          <Descriptions style={{ marginBottom: 40 }}>
            {approvalInfoColumns.map((item, index) => (
              <Descriptions.Item
                span={index < approvalInfoColumns.length - 1 ? 8 : 16}
                key={item.key}
                label={item.label}
              >
                {basicInfo?.[item.key] ?? '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
          <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>
            <Row justify="space-between" style={{ width: '100%' }}>
              {t('approval.plan_info')}
              <a style={{ fontWeight: 500 }} onClick={onLink}>
                {t('approval.view_detail')}
              </a>
            </Row>
          </SubTitle>
          <Descriptions style={{ marginBottom: 40 }}>
            {planInfoColumns.map((item, index) => (
              <Descriptions.Item
                span={index < planInfoColumns.length - 1 ? 8 : 24}
                key={item.key}
                label={item.label}
              >
                {planInfo[item.key] ?? '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
          <SubTitle style={{ fontSize: 14, marginBottom: 16 }}>{t('approval.calendar')}</SubTitle>
          {!!approvalInfo && (
            <ViewCalendar
              value={approvalInfo.energyQuotaCalendarList}
              startDate={approvalInfo.planStartDate}
              endDate={approvalInfo.planEndDate}
              unit={approvalInfo.unit}
            />
          )}
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>审批轨迹</div>
        <TimeLine approvalLogs={approvalLogs} />
      </div>
      {contextHolder}
      <Modal
        title="提示"
        open={showReject}
        onCancel={() => setShowReject(false)}
        onOk={() => form.submit()}
        confirmLoading={confirmLoading}
      >
        <Form form={form} layout="vertical" onFinish={onSubmitReject}>
          <Form.Item name="remark" rules={[{ required: true }]} label="审核备注">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  )
}
export default ApprovalDetail
