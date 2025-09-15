/*
 * @Author: linqibin
 * @Date: 2021-12-22 17:22:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 10:43:36
 * @Description: 导入
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { cloneElement, useCallback, useEffect, useRef, useState } from 'react'
import { Modal } from 'antd'
import { useApi } from '@/hooks'
import { Button, DragUpload } from '@/components'
import styles from './withImport.module.less'
import type { ExportExcelModuleType } from '@/api/common'

type PropsType = {
  module?: ExportExcelModuleType
  onSuccess?: () => void
  onCancel?: () => void
  icon?: string
  params?: any
  disabled?: boolean
  children?: React.ReactNode
  onClick?: () => void
  onDownload?: () => void
  onImport?: (file: any, onSuccess?: VoidFunction) => Promise<void>
}

const withImport = (
  node: React.ReactElement = (
    <Button type="primary" icon="import">
      导入
    </Button>
  ),
) => {
  return ({
    module,
    onSuccess,
    onCancel,
    children,
    disabled,
    params,
    onDownload,
    onImport,
    ...props
  }: PropsType & JSX.IntrinsicAttributes) => {
    const [showModal, setShowModal] = useState(false)
    const { useDispatchDownloadExcelTemplateApi } = useApi('Common')
    const { dispatchDownloadExcelTemplate } = useDispatchDownloadExcelTemplateApi()

    useEffect(() => {
      console.log(params)
    }, [params])

    const ref = useRef<any>(null)

    const onClick = useCallback(() => {
      if (props.onClick?.()) {
        return
      }
      setShowModal(true)
    }, [props])
    const handleDownload = useCallback(() => {
      if (onDownload) {
        onDownload()
        return
      }
      if (!module) {
        return
      }
      dispatchDownloadExcelTemplate(module)
    }, [dispatchDownloadExcelTemplate, module, onDownload])

    useEffect(() => {
      if (!showModal && ref.current) {
        ref.current.clear()
      }
    }, [showModal])
    return (
      <>
        {cloneElement(node, { ...props, onClick })}
        <Modal
          open={showModal}
          onCancel={() => {
            setShowModal(false)
            onCancel?.()
          }}
          title="导入"
          width={556}
          className={styles.modal}
          footer={null}
          maskClosable={false}
        >
          {children}
          <DragUpload
            ref={ref}
            module={module}
            params={params}
            disabled={disabled}
            onSuccess={() => {
              onSuccess?.()
              setShowModal(false)
            }}
            onImport={onImport}
          />
          <div className={styles.desc}>
            <p>导入说明：</p>
            <p>
              1、必须按正确的格式将数据填入模板 <a onClick={handleDownload}>（下载模板）</a>
            </p>
            <p>2、支持格式：xlsx、xls</p>
          </div>
        </Modal>
      </>
    )
  }
}

export default withImport
