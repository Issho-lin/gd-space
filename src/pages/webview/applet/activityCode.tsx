/*
 * @Author: linqibin
 * @Date: 2024-12-03 10:10:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-24 17:57:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import QrCode from 'qrcode.react'
import styles from './activityCode.vw.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getEnrollInfoApi, type ResEnrollInfo } from '@/api/webview'
import { useLocation } from '@hooks'
import { APPROVE_STATUS_MAP } from '@/pages/zone/activity/applicants/const'
import dayjs from 'dayjs'

const ActivityCode: React.FC = () => {
  const [enrollInfo, setEnrollInfo] = useState<ResEnrollInfo>()
  const { query } = useLocation<{ enrollId: string; mobile: string }>()

  const getInfo = useCallback(async () => {
    if (!query.enrollId) {
      return
    }
    const res = await getEnrollInfoApi({ enrollId: +query.enrollId })
    if (res.code === 200) {
      setEnrollInfo(res.data)
    }
  }, [query])

  useEffect(() => {
    getInfo()
  }, [getInfo])

  const qrcodeInfo = useMemo(() => {
    if (!enrollInfo?.personInfoList) {
      return ''
    }
    const person = enrollInfo.personInfoList.find((item) => `${item.id}` === `${query.mobile}`)
    if (!person) {
      return ''
    }
    return person.qrCodeInfo
  }, [enrollInfo, query.mobile])

  return (
    <div className={styles['activity-code-layout']}>
      <div className={styles.card}>
        <div className={styles.card_item}>
          <div className={styles.label}>活动名称</div>
          <div className={styles.value} style={{ fontWeight: 550 }}>
            {enrollInfo?.activityName}
          </div>
        </div>
        <div className={styles.card_item}>
          <div className={styles.label}>报名时间</div>
          <div className={styles.value}>
            {enrollInfo?.createTime
              ? dayjs(enrollInfo.createTime).format('YYYY.MM.DD HH:mm:ss')
              : '--'}
          </div>
        </div>
        <div className={styles.card_item}>
          <div className={styles.label}>报名状态</div>
          <div className={styles.value} style={{ color: '#69C589' }}>
            {enrollInfo?.approveStatus ? APPROVE_STATUS_MAP.get(+enrollInfo.approveStatus) : '--'}
          </div>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.title}>活动二维码</div>
        {!!qrcodeInfo && (
          <div className={styles.qrcode}>
            <QrCode id="qrcode" size={175} value={qrcodeInfo} level="L" />
          </div>
        )}
        {!!enrollInfo && (
          <div className={styles.activity_time}>
            活动时间：
            {dayjs(enrollInfo.activityStartTime).format('YYYY.MM.DD HH:mm')} ~{' '}
            {dayjs(enrollInfo.activityEndTime).format('YYYY.MM.DD HH:mm')}
          </div>
        )}
      </div>
    </div>
  )
}
export default ActivityCode
