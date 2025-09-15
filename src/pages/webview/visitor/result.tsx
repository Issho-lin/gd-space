/*
 * @Author: linqibin
 * @Date: 2024-05-31 17:48:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-19 17:24:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import QrCode from 'qrcode.react'
import styles from './result.vw.module.less'
import { useLocation } from '@hooks'
import type { ResInviteRecords } from '@/api/webview'
import { getTemPersonInfoApi } from '@/api/webview'
import { useNavigate } from 'react-router-dom'
import Empty from '@/assets/img/webview/empty.png'

const VisitorResult: React.FC = () => {
  const { query } = useLocation<{ personId: number; userId: string }>()

  const [data, setData] = useState<ResInviteRecords>()

  const navigate = useNavigate()

  useEffect(() => {
    document.title = '访客通行'
  }, [])

  const visitorData = useMemo(() => {
    if (!data) {
      return []
    }
    return [
      { label: '访客姓名', value: data.personName },
      { label: '访客手机', value: data.personPhone },
      { label: '被访人姓名', value: data.userName },
      {
        label: '人脸照片',
        value: data.fullPhotoPath,
        type: 'image',
      },
    ]
  }, [data])

  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (query.personId || query.userId) {
      getTemPersonInfoApi({ personId: query.personId, userId: query.userId }).then((res) => {
        console.log(res.data)
        if (res.code !== 200) {
          setErrorMsg(res.message)
          return
        }
        if (res.data.passType === 1) {
          navigate('/webview/visitor/overdue')
          return
        }
        if (!res.data.faceUrl) {
          navigate('/webview/visitor/invite?personId=' + res.data.personId)
          return
        }
        setData(res.data)
      })
    }
  }, [navigate, query.personId, query.userId])
  if (!data) {
    return (
      <div className={styles.empty}>
        <img src={Empty} className={styles.empty_icon} />
        <span className={styles.empty_desc}>{errorMsg}</span>
      </div>
    )
  }
  return (
    <div className={styles.page}>
      <div className={styles.top}>
        <div className={styles.project}>{data?.projectName}</div>
        <div className={styles.qrcode}>
          {data?.qrCode && <QrCode id="qrcode" size={140} value={data.qrCode} level="Q" />}
        </div>
        <div className={styles.pass_time}>
          <div className={styles.pass_time_label}>有效通行时间</div>
          <div className={styles.pass_time_value}>
            {data?.passStartTime} 至 {data?.passEndTime}
          </div>
        </div>
      </div>
      <div className={styles.card}>
        {visitorData.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <div key={index} className={styles.card_item}>
            <span className={styles.card_item_label}>{item.label}</span>
            {item.type === 'image' ? (
              <img className={styles.card_item_image} src={item.value} />
            ) : (
              <span className={styles.card_item_value}>{item.value}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
export default VisitorResult
