/*
 * @Author: liuyue
 * @LastEditTime: 2024-12-20 11:53:56
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-27 15:16:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { fileToText } from '@/utils/file'
import { Button, Upload } from 'antd'
import { message } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import styles from './license.module.less'
import { useApi } from '@hooks'
interface IP {
  visible: boolean
  onFinish: () => void
}
const License: React.FC<IP> = ({ visible, onFinish }) => {
  const { useLincenseApi } = useApi('Login')
  const { exportLincense, importLincense, validLincense } = useLincenseApi()

  //上传
  const [isUpdataOk, setIsUpdataOk] = useState(false)
  const [fileName, setFileName] = useState('')
  const [importData, setImportData] = useState('')
  const beforeUpload = useCallback((file: any) => {
    console.log(file)
    const isLt500M = file.size < 1 * 1024 * 1024
    if (!isLt500M) {
      message.warning('仅支持最大1M的文件上传')
      return false
    }

    //判断是否是json文件
    const name = file.name
    const isLic = name?.split('.')[name?.split('.')?.length - 1] === 'lic'
    if (!isLic) {
      message.warning('请上传lic文件')
    }
    return isLic
  }, [])
  const handleCustomRequest = useCallback(async ({ file }) => {
    const content = await fileToText(file)
    setFileName(file.name)
    setImportData(content)
    setIsUpdataOk(true)
  }, [])
  useEffect(() => {
    if (!visible) {
      setFileName('')
      setIsUpdataOk(false)
      setImportData('')
    }
  }, [visible])

  //导入
  const onSave = useCallback(async () => {
    await importLincense(
      {
        data: importData,
      },
      () => onFinish(),
    )
  }, [importData, importLincense, onFinish])
  return (
    <div className={styles.license}>
      <div className={styles.title}>请进行License认证</div>

      <div className={styles.content}>
        <div className={styles.step1}>导出机器码</div>
        <div className={styles.step2}>导入License授权文件</div>
      </div>

      <div className={styles.btns}>
        <div className={styles.fileName}>{fileName || '--'}</div>
        <div className={styles.spance}>
          <Button className="ant-btn ant-btn-primary" onClick={exportLincense}>
            导出
          </Button>
          <Button className="ant-btn ant-btn-primary">
            <Upload
              className="license-uploader"
              beforeUpload={beforeUpload}
              customRequest={handleCustomRequest}
              listType="picture-card"
              showUploadList={false}
            >
              导入
            </Upload>
          </Button>
        </div>
      </div>
      <Button className="ant-btn ant-btn-primary" disabled={!importData} onClick={onSave}>
        保存
      </Button>
    </div>
  )
}
export default License
