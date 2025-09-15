/*
 * @Author: linqibin
 * @Date: 2023-01-12 11:21:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 10:36:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { UploadOutlined } from '@ant-design/icons'
import { Button, message, Upload } from 'antd'
import { useEffect, useState } from 'react'
import host from '@/api/host'
import { getAuthorization, getUUID } from '@/utils/tool'
import { VideoType, AudioType, DocsType, ImageType } from './const'
import styles from './upload.module.less'
import type { UploadChangeParam } from 'antd/lib/upload'
import type { RcFile, UploadFile } from 'antd/lib/upload/interface'

interface IP {
  value?: string
  onChange?: (v?: string) => void
}

const mintype = [...VideoType, ...AudioType, ...DocsType, ...ImageType]

const Uploader: React.FC<IP> = ({ value, onChange }) => {
  const [fileList, setFileList] = useState<UploadFile<any>[]>([])
  const [isValid, setIsValid] = useState(false)

  useEffect(() => {
    console.log(value)
    if (!value) {
      setFileList([])
    } else {
      setFileList((pre) => {
        if (!pre.length) {
          return [
            {
              name: value,
              uid: getUUID(),
              status: 'done',
            },
          ]
        }
        return pre
      })
    }
  }, [value])

  const handleChange = (info: UploadChangeParam<UploadFile<any>>) => {
    if (!isValid) {
      return
    }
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

  const onRemove = () => {
    onChange?.(undefined)
  }

  const beforeUpload = (file: RcFile) => {
    console.log(file)
    const arr = file.name.split('.')
    const suffix = arr[arr.length - 1].toLocaleUpperCase()
    const isValidType = mintype.includes(suffix)
    console.log(suffix, mintype)
    const isLt200M = file.size < 200 * 1024 * 1024
    setIsValid(isValidType && isLt200M)
    if (!isValidType) {
      message.info('该文件格式不支持上传！')
      return false
    }
    if (!isLt200M) {
      message.warning('文件大小不能超过200MB!')
      return false
    }
    return true
  }

  return (
    <Upload
      maxCount={1}
      className="media-uploader"
      action={`${host.env}/platform/ibms/mediaInfoManage/upload`}
      name="file"
      headers={getAuthorization()?.Authorization as any}
      onChange={handleChange}
      beforeUpload={beforeUpload}
      onRemove={onRemove}
      fileList={fileList}
    >
      <Button type="dashed" className={styles['upload-button']} icon={<UploadOutlined />}>
        上传文件
      </Button>
    </Upload>
  )
}
export default Uploader
