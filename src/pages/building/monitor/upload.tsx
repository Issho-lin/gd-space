/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:10:04
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-06 17:57:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { PreviewImgModal } from '@/components/img/preview'
import { message, Upload } from 'antd'
import type { UploadChangeParam, UploadFile } from 'antd/lib/upload/interface'
import { useCallback, useEffect, useState } from 'react'
// import { getUUID } from '@/utils/uuid'
import host from '@/api/host'
import { getAuthorization } from '@/utils/tool'
import './upload.less'

interface IP {
  value?: string[]
  onChange?: (value: string[]) => void
}

const Uploader: React.FC<IP> = ({ value, onChange }) => {
  const [fileList, setFileList] = useState<any[]>([])

  useEffect(() => {
    if (!value) {
      setFileList([])
      return
    }
  }, [value])

  const beforeUpload = useCallback((file) => {
    const isLt5M = file.size < 5 * 1024 * 1024
    if (!isLt5M) {
      message.warning('图片大小不能超过5MB!')
    }
    return isLt5M
  }, [])

  const [showPreview, setShowPreview] = useState(false)
  const [previewSrc, setPreviewSrc] = useState('')

  const onPreview = (file: UploadFile<any>) => {
    console.log(file)
    if (!file.thumbUrl) {
      return
    }
    setShowPreview(true)
    setPreviewSrc(file.thumbUrl)
  }

  const onRemove = (file: UploadFile<any>) => {
    setFileList((pre) => {
      const list = pre.filter((p) => p.uid !== file.uid)
      onChange?.(list.map((item) => item.data))
      return list
    })
  }

  const handleChange = (info: UploadChangeParam<UploadFile<any>>) => {
    const { status, response } = info.file
    console.log(info)
    setFileList(info.fileList)
    if (status === 'done') {
      if (response.code === 200) {
        onChange?.(response.data)
        message.success(response.message)
      } else {
        message.info(response.message)
        setFileList((pre) =>
          pre.map((item) => ({
            ...item,
            status: 'error',
          })),
        )
      }
    }
  }
  return (
    <>
      <Upload
        listType="picture-card"
        beforeUpload={beforeUpload}
        action={`${host.env}/account/file/upload`}
        name="file"
        headers={getAuthorization()?.Authorization as any}
        maxCount={1}
        className="list-card-uploader"
        fileList={fileList}
        onChange={handleChange}
        onPreview={onPreview}
        onRemove={onRemove}
        accept="image/jpeg,image/jpg,image/png,image/x-icon,image/vnd.microsoft.icon"
      >
        {fileList.length === 0 && <Icon name="add" color="#c8dff2" size={18} />}
      </Upload>
      <PreviewImgModal
        visible={showPreview}
        onCancel={() => setShowPreview(false)}
        src={previewSrc}
      />
    </>
  )
}
export default Uploader
