/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:10:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:09:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { PreviewImgModal } from '@/components/img/preview'
import { useApi } from '@/hooks'
import { fileToBase64 } from '@/utils/file'
import { message, Upload } from 'antd'
import type { UploadFile } from 'antd/lib/upload/interface'
import { useCallback, useEffect, useState } from 'react'
// import { getUUID } from '@/utils/uuid'
import './upload.less'

interface IP {
  value?: string[]
  onChange?: (value: string[]) => void
  imagePath: string
  maxCount?: number
}

const Uploader: React.FC<IP> = ({ value, onChange, imagePath, maxCount = 5 }) => {
  const [fileList, setFileList] = useState<any[]>([])

  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()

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

  const customRequest = useCallback(
    async ({ file }) => {
      const res = await dispatchUploadFile({ file, bucketId: 1 })
      if (!res) {
        return
      }
      const base64 = await fileToBase64(file)

      if (typeof base64 === 'string') {
        setFileList((pre: any) => {
          const list = [
            ...pre,
            {
              uid: file.uid,
              name: file.name,
              status: 'done',
              url: imagePath ? imagePath + res : base64,
              data: res,
            },
          ]
          setTimeout(() => {
            onChange?.(list.map((li: { data: any }) => li.data))
          }, 500)
          return list
        })
      }
    },
    [dispatchUploadFile, imagePath, onChange],
  )

  //   useEffect(() => {
  //     const values = fileList.map((item) => item.data || '')
  //     onChange?.(values)
  //   }, [fileList, onChange])

  const [showPreview, setShowPreview] = useState(false)
  const [previewSrc, setPreviewSrc] = useState('')

  const onPreview = (file: UploadFile<any>) => {
    if (!file.url) {
      return
    }
    console.log(file)
    setShowPreview(true)
    setPreviewSrc(file.url)
  }

  const onRemove = (file: UploadFile<any>) => {
    setFileList((pre) => {
      const list = pre.filter((p) => p.uid !== file.uid)
      onChange?.(list.map((item) => item.data))
      return list
    })
  }
  return (
    <>
      <Upload
        listType="picture-card"
        beforeUpload={beforeUpload}
        customRequest={customRequest}
        maxCount={maxCount}
        className="list-card-uploader"
        fileList={fileList}
        onPreview={onPreview}
        onRemove={onRemove}
        accept="image/jpeg,image/jpg,image/png,image/x-icon,image/vnd.microsoft.icon"
      >
        {fileList.length < maxCount && <Icon name="add" color="#c8dff2" size={18} />}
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
