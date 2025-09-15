/*
 * @Author: linqibin
 * @Date: 2022-07-28 11:18:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 16:58:17
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import { getURLParameters } from '@/utils/urls'
import { decrypta } from './const'
import { Base64 } from 'js-base64'
import { useApi, useLocation } from '@/hooks'
import styles from './preview.module.less'

const FilePreview: React.FC = () => {
  const { useGetDownloadInfoApi } = useApi('FileManage')
  const { getDownloadInfo, downloadCount } = useGetDownloadInfoApi()

  const { search } = useLocation()
  const [src, setSrc] = useState('')
  useEffect(() => {
    try {
      const { host, url, id } = getURLParameters(search)
      const _url = decrypta(url)
      console.log(_url, id, search)
      const base64 = Base64.encode(_url)
      setSrc(`${host}/onlinePreview?url=${encodeURIComponent(base64)}`)
      getDownloadInfo({ fileId: id })
    } catch (err) {}
  }, [getDownloadInfo, search])
  return (
    <div className={styles.container} style={{ width: '100vw', height: '100vh' }}>
      {!!src && <iframe src={src} frameBorder="0" width="100%" height="100%" />}
      <div className={styles['download-info']}>下载次数：{downloadCount}</div>
    </div>
  )
}
export default FilePreview
