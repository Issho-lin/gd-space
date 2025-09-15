/*
 * @Author: linqibin
 * @Date: 2023-01-12 11:21:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-10 09:39:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { UploadOutlined } from '@ant-design/icons'
import { Button, message, Upload } from 'antd'
import { useEffect, useRef, useState } from 'react'
import host from '@/api/host'
import { getAuthorization, getUUID } from '@/utils/tool'
import styles from './UploadFile.module.less'
import type { UploadChangeParam } from 'antd/lib/upload'
import type { RcFile, UploadFile } from 'antd/lib/upload/interface'
import { Common } from '@/api'
import { compressor as fileCompressor } from '@/utils/file'
import { useTranslation } from 'react-i18next'
interface IP {
  value?: any
  onChange?: (v?: any) => void
  maxCount?: number
  uploadUrl?: string
  withName?: boolean
  mintype?: string[]
  maxSize?: number
  imagePath?: string
  showUploadList?: boolean
  accept?: string
  children?: React.ReactNode
  compressor?: number
}

// const mintype: string[] = []

const Uploader: React.FC<IP> = ({
  value,
  onChange,
  maxCount,
  uploadUrl = Common.uploadUrl,
  withName,
  mintype = [],
  maxSize = 200 * 1024 * 1024,
  imagePath,
  showUploadList = true,
  children,
  accept,
  compressor,
}) => {
  const { t } = useTranslation('components')
  const [fileList, setFileList] = useState<UploadFile<any>[]>([])
  const [isValid, setIsValid] = useState(false)
  const isChange = useRef(false)
  useEffect(() => {
    if (isChange.current) {
      return
    }
    if (!value) {
      setFileList([])
    } else {
      if (maxCount === 1) {
        setFileList([
          {
            uid: getUUID(),
            name: withName ? value.name ?? undefined : value,
            url: (imagePath ?? '') + (withName ? value.url ?? undefined : value),
            status: 'done',
            response: {
              data: withName ? value.url ?? undefined : value,
            },
          },
        ])
      } else {
        setFileList(
          value.map((item: any) => ({
            uid: getUUID(),
            name: withName ? item.name ?? undefined : item,
            status: 'done',
            url: (imagePath ?? '') + (withName ? item.url ?? undefined : item),
            response: {
              data: withName ? item.url ?? undefined : item,
            },
          })),
        )
      }
    }
  }, [imagePath, maxCount, value, withName])
  const handleChange = (info: UploadChangeParam<UploadFile<any>>) => {
    if (!isValid) {
      return
    }
    const { status, response } = info.file
    console.log(info)
    isChange.current = true
    setFileList(info.fileList)
    if (status === 'done') {
      if (response.code === 200) {
        if (maxCount === 1) {
          if (withName) {
            onChange?.({
              name: info.file.name,
              url: response.data,
            })
          } else {
            onChange?.(response.data)
          }
        } else {
          if (withName) {
            onChange?.(
              info.fileList.map((item) => ({
                name: item.name,
                url: item.response.data,
              })),
            )
          } else {
            onChange?.(info.fileList.map((item) => item.response.data))
          }
        }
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
    setTimeout(() => {
      isChange.current = false
    }, 500)
  }
  const onRemove = (file: UploadFile<any>) => {
    console.log(123)
    if (maxCount === 1) {
      onChange?.(undefined)
    } else {
      if (withName) {
        onChange?.(
          fileList
            .filter((p) => p.uid !== file.uid)
            .map((item) => ({
              name: item.name,
              url: item.response.data,
            })),
        )
      } else {
        onChange?.(fileList.filter((p) => p.uid !== file.uid).map((item) => item.response.data))
      }
    }
  }
  const beforeUpload = async (file: RcFile) => {
    console.log(file)
    const arr = file.name.split('.')
    const suffix = arr[arr.length - 1]
    const isValidType = mintype.length === 0 || mintype.includes(suffix)
    console.log(suffix, mintype)
    const isLt200M = file.size < maxSize
    setIsValid(isValidType && isLt200M)
    if (!isValidType) {
      message.info(t('$该文件格式不支持上传！$'))
      return false
    }
    if (!isLt200M) {
      message.warning(`文件大小不能超过${maxSize / 1024 / 1024}MB!`)
      return false
    }
    let _file = file
    if (compressor) {
      _file = (await fileCompressor(file, compressor)) as any
    }
    console.log(file, _file)
    return Promise.resolve(_file)
  }

  useEffect(() => {
    console.log(fileList)
  }, [fileList])
  return (
    <Upload
      maxCount={maxCount}
      className="file-uploader"
      action={host.env + uploadUrl}
      name="file"
      headers={getAuthorization()?.Authorization as any}
      onChange={handleChange}
      beforeUpload={beforeUpload}
      onRemove={onRemove}
      fileList={fileList}
      showUploadList={showUploadList}
      accept={accept}
    >
      {children ? (
        children
      ) : (
        <Button type="dashed" className={styles['upload-button']} icon={<UploadOutlined />}>
          {t('$上传文件$')}
        </Button>
      )}
    </Upload>
  )
}
export default Uploader
