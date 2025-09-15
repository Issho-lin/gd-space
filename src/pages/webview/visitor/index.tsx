/*
 * @Author: linqibin
 * @Date: 2024-06-14 10:14:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-19 15:09:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cameraUrl from '@/assets/img/webview/camera.png'
import styles from './index.vw.module.less'
import type { ChangeEvent } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { fileToBase64 } from '@/utils/file'
import { Button } from '@components'
import { showToast } from '../components/toast'
import type { ResInviteRecords } from '@/api/webview'
import { getTemPersonInfoApi, inviteVisitorApi } from '@/api/webview'
import { useApi, useLocation } from '@hooks'
import { TEMPORARY_USER_TYPES_MAP } from './const'
import dayjs from 'dayjs'
import { Common } from '@api'
import { useNavigate } from 'react-router-dom'

const VisitorInvite: React.FC = () => {
  const { query } = useLocation<{ personId: number }>()

  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()

  useEffect(() => {
    document.title = '访客邀请'
  }, [])

  const uploader = useRef<HTMLInputElement>(null)
  const onChooseFile = () => {
    uploader.current?.click()
  }

  const [file, setFile] = useState<File>()
  const [dataUrl, setDataUrl] = useState<string>()

  const navigate = useNavigate()

  const onBeforeUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files)
    if (e.target.files?.length) {
      setFile(e.target.files[0])
      const base64 = await fileToBase64(e.target.files[0])
      setDataUrl(base64 as string)
    }
  }

  const [data, setData] = useState<ResInviteRecords>()

  const passTime = useMemo(() => {
    if (!data) {
      return '--'
    }
    return data.passTime
      ?.split('~')
      ?.map((item) => dayjs(item).format('YYYY/M/D HH:mm'))
      ?.join('~')
  }, [data])

  const visitorData = useMemo(() => {
    if (!data) {
      return []
    }
    return [
      { label: '姓名', value: data.personName },
      { label: '手机号', value: data.personPhone },
      { label: '人员类型', value: TEMPORARY_USER_TYPES_MAP.get(data.personType) ?? '--' },
      { label: '有效时间', value: passTime },
    ]
  }, [data, passTime])
  const visitedData = useMemo(() => {
    if (!data) {
      return []
    }
    return [
      { label: '被访人姓名', value: data.userName },
      // { label: '手机号', value: '13813800000' },
    ]
  }, [data])

  const [loading, setLoading] = useState(false)

  const onSubmit = async () => {
    if (!file) {
      showToast({
        title: '请上传人脸图片',
        duration: 1500,
      })
      return
    }
    setLoading(true)
    const url = await dispatchUploadFile(
      {
        file,
      },
      { __NO_SURVEY__: true, loading: false },
      Common.appUploadUrl,
    )

    // console.log(res)
    if (!data || !url) {
      return
    }
    const res = await inviteVisitorApi({
      faceUrl: url,
      userId: data.visitorId,
      ownerId: data.userId,
      phone: data.personPhone,
      passTime: [data.passStartTime, data.passEndTime],
      personType: data.personType,
      visitorName: data.personName,
      projectId: data.projectId,
      projectName: data.projectName,
      fromShare: true,
    })
    setLoading(false)
    if (res.code === 200) {
      navigate('/webview/visitor/result?personId=' + query.personId)
    }
  }

  useEffect(() => {
    if (query.personId) {
      getTemPersonInfoApi({ personId: query.personId }).then((res) => {
        console.log(res.data)
        if (res.code === 200) {
          setData(res.data)
        }
      })
    }
  }, [query.personId])

  return (
    <div className={styles.page}>
      <p className={styles.desc}>为了保障园区安全，请提供真实信息以供物业管理中心验证</p>
      <h3 className={styles.title}>访客信息</h3>
      <div className={styles.card}>
        <div className={styles.camera} onClick={onChooseFile}>
          <img className={styles.camera_trigger} src={dataUrl || cameraUrl} />
          <input ref={uploader} type="file" accept="image/*" hidden onChange={onBeforeUpload} />
        </div>
        {visitorData.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <div className={styles.card_item} key={index}>
            <span className={styles.card_item_label}>{item.label}</span>
            <span className={styles.card_item_value}>{item.value}</span>
          </div>
        ))}
      </div>
      <h3 className={styles.title}>被访人信息</h3>
      <div className={styles.card}>
        {visitedData.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <div className={styles.card_item} key={index}>
            <span className={styles.card_item_label}>{item.label}</span>
            <span className={styles.card_item_value}>{item.value}</span>
          </div>
        ))}
      </div>
      <Button onClick={onSubmit} className={styles.button} type="primary" loading={loading}>
        立即生成
      </Button>
    </div>
  )
}
export default VisitorInvite
