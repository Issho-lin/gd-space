/*
 * @Author: linqibin
 * @Date: 2023-08-01 17:08:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:52:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi, useLocation } from '@/hooks'
import type { FormInstance } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useState } from 'react'
import CreateSupplier from './create'

const EditSupplier: React.FC = () => {
  const { query } = useLocation()

  const {
    AssetSupplier: { useAssetSupplierDetail },
  } = useApi('Facility')
  const { supplierDetail } = useAssetSupplierDetail(+query.id)

  const [imagePath, setImagePath] = useState<string>()

  const getForm = useCallback(
    (form: FormInstance) => {
      setImagePath(supplierDetail?.imagePath)
      form.setFieldsValue({
        ...supplierDetail,
        filePath: supplierDetail?.filePath ? [supplierDetail.filePath] : undefined,
        contactss: supplierDetail?.supplierContactsList,
        contracts: supplierDetail?.supplierContractLit.map((item) => ({
          ...item,
          contractStartDate: item.contractStartDate ? dayjs(item.contractStartDate) : undefined,
          contractEndDate: item.contractEndDate ? dayjs(item.contractEndDate) : undefined,
          contractFiles:
            !item.fileName && !item.filePath
              ? undefined
              : {
                  name: item.fileName,
                  url: item.filePath,
                },
        })),
      })
    },
    [supplierDetail],
  )

  return <CreateSupplier action="edit" getForm={getForm} id={+query.id} imagePath={imagePath} />
}
export default EditSupplier
