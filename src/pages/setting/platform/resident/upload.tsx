/*
 * @Author: linqibin
 * @Date: 2022-04-01 15:41:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 08:59:33
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Upload } from '@/components'
import styles from './form.module.less'
import { useTranslation } from 'react-i18next'
const FaceUploader: React.FC<{
  showImgPath?: string
  onSuccess?: (res: string, url: string) => void
}> = ({ showImgPath, onSuccess }) => {
  const { t } = useTranslation('platform')
  return (
    <div className={styles['upload-container']}>
      <Upload
        size={110}
        style={{
          backgroundColor: '#F2F2F2',
          border: '1px solid #D9D9D9',
        }}
        text={<span className={styles['upload-text']}>{t('$打开人脸采集$')}</span>}
        onSuccess={onSuccess}
        imgUrl={showImgPath}
      />
      <div className={styles['upload-desc']}>
        <span>{t('$采集要求：$')}</span>
        <span>{t('$1、人脸完整显示在视频区域$')}</span>
        <span>{t('$2、人脸正对视频区域$')}</span>
      </div>
    </div>
  )
}
export default FaceUploader
