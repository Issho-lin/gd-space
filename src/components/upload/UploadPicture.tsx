/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:10:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-20 16:57:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Common } from '@/api'
import { Icon } from '@/components'
import { PreviewImgModal } from '@/components/img/preview'
import { useApi } from '@/hooks'
import type { UploadFile } from 'antd'
import { message, Upload } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import { compressor as fileCompressor, fileToBase64 } from '@/utils/file'
// import { getUUID } from '@/utils/uuid'
import './UploadPicture.less'
// import { useTranslation } from 'react-i18next'
interface IP {
  value?: string[] | string
  onChange?: (value?: string[] | string) => void
  imagePath?: string
  maxCount?: number
  uploadUrl?: string
  accept?: string
  compressor?: number
  maxSize?: number
  mode?: 'simple' | 'multiple'
}
const Uploader: React.FC<IP> = ({
  value,
  onChange,
  imagePath,
  maxCount = 5,
  uploadUrl,
  compressor,
  maxSize = 5 * 1024 * 1024,
  accept = 'image/jpeg,image/jpg,image/png,image/x-icon,image/vnd.microsoft.icon',
  mode = 'multiple',
}) => {
  // const { t } = useTranslation('components')
  const [fileList, setFileList] = useState<any[]>([])
  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()
  const isChange = useRef(false)
  useEffect(() => {
    if (isChange.current) {
      return
    }
    if (!value) {
      setFileList([])
      return
    }
    if (!imagePath) {
      return
    }
    if (typeof value === 'string') {
      setFileList([
        {
          uid: value,
          name: value,
          status: 'done',
          url: imagePath + value,
          data: value,
        },
      ])
      return
    }
    setFileList(
      value.map((item) => ({
        uid: item,
        name: item,
        status: 'done',
        url: imagePath + item,
        data: item,
      })),
    )
  }, [imagePath, value])
  const beforeUpload = useCallback(
    (file) => {
      const acceptType = accept.split(',')
      if (!acceptType.includes(file.type)) {
        message.warning('不支持.' + file.name.split('.')[1] + '的文件格式')
        return false
      }
      const isLt5M = file.size < maxSize
      if (!isLt5M) {
        message.warning(`图片大小不能超过${maxSize / 1024 / 1024}MB!`)
      }
      return isLt5M
    },
    [accept, maxSize],
  )
  const customRequest = useCallback(
    async ({ file }) => {
      isChange.current = true
      let _file = file
      if (compressor) {
        _file = await fileCompressor(file, compressor)
      }
      const params =
        uploadUrl === Common.uploadUrl
          ? {
              file: _file,
              bucketId: 1,
            }
          : {
              file: _file,
            }
      const res = await dispatchUploadFile(
        params,
        {
          __NO_SURVEY__: true,
          loading: false,
        },
        uploadUrl,
      )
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
            if (mode === 'multiple') {
              onChange?.(list.map((li: { data: any }) => li.data))
            } else {
              onChange?.(list[0]?.data)
            }
          }, 300)
          return list
        })
      }
      setTimeout(() => {
        isChange.current = false
      }, 500)
    },
    [compressor, dispatchUploadFile, imagePath, mode, onChange, uploadUrl],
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
      if (mode === 'multiple') {
        onChange?.(list.map((item) => item.data))
      } else {
        onChange?.()
      }
      return list
    })
  }
  return (
    <>
      <Upload
        listType="picture-card"
        beforeUpload={beforeUpload}
        customRequest={customRequest}
        maxCount={mode === 'simple' ? 1 : maxCount}
        className="list-card-uploader"
        fileList={fileList}
        onPreview={onPreview}
        onRemove={onRemove}
        accept={accept}
      >
        {(mode === 'multiple' ? fileList.length < maxCount : fileList.length < 1) && (
          <Icon name="add" color="#c8dff2" size={18} />
        )}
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
