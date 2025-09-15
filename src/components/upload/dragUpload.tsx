/*
 * @Author: linqibin
 * @Date: 2022-01-20 14:14:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 10:40:26
 * @Description: 拖拽上传
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useImperativeHandle, useState } from 'react'
import { Upload } from 'antd'
import { useApi } from '@/hooks'
import { InboxOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
const DragUpload: React.ForwardRefRenderFunction<
  any,
  {
    module: any
    onSuccess?: () => void
    accept?: string
    disabled?: boolean
    params?: Record<string, any>
    onImport?: (file: any, onSuccess?: VoidFunction) => Promise<void>
  }
> = (
  {
    module,
    onSuccess,
    params,
    onImport,
    disabled = false,
    accept = 'application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  },
  ref,
) => {
  const { t } = useTranslation('components')
  const { useDispatchImportExcelApi } = useApi('Common')
  const { dispatchImportExcel } = useDispatchImportExcelApi()
  const [fileList, setFileList] = useState<any[]>([])
  const beforeUpload = useCallback((file) => {
    console.log(file)
  }, [])
  const handleCustomRequest = useCallback(
    async ({ file }) => {
      const { uid, name } = file
      const list = {
        uid,
        name,
        status: 'uploading',
      }
      setFileList([list])
      if (onImport) {
        await onImport(file, onSuccess)
      } else {
        await dispatchImportExcel(
          {
            data: {
              file,
              ...params,
            },
            module,
          },
          onSuccess,
        )
      }
      setFileList([
        {
          ...list,
          status: 'success',
        },
      ])
    },
    [dispatchImportExcel, module, onImport, onSuccess, params],
  )
  const handleClear = useCallback(() => {
    setFileList([])
  }, [])
  useImperativeHandle(ref, () => ({
    clear: handleClear,
  }))
  return (
    <Upload.Dragger
      maxCount={1}
      fileList={fileList}
      beforeUpload={beforeUpload}
      customRequest={handleCustomRequest}
      onRemove={() => setFileList([])}
      style={{
        height: 133,
      }}
      accept={accept}
      disabled={disabled}
    >
      <p className="ant-upload-drag-icon">
        <InboxOutlined />
      </p>
      <p>{t('$将文件拖拽至此处，或点击导入$')}</p>
    </Upload.Dragger>
  )
}
export default React.forwardRef(DragUpload)
