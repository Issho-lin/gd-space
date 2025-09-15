/*
 * @Author: liuyue
 * @Date: 2023-06-12 15:16:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 17:43:03
 * @Description: 资产编码
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button } from 'antd'
import Canvas from './canvas'
import styles from './index.module.less'
import { useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import { ruleMap } from './const'
import Main from '@/layouts/main'

const Code: React.FC = () => {
  const {
    AssetCode: { useAssetNumberRule },
  } = useApi('Facility')
  const { assetNumberRule, fetchAssetNumberRule } = useAssetNumberRule()

  useEffect(() => {
    fetchAssetNumberRule()
  }, [fetchAssetNumberRule])

  const ruleStr = useMemo(() => {
    const arr = assetNumberRule?.rule

    const _ruleStr = arr?.map((item: string) => {
      if (item === 'SERIALNUMBER') {
        return `流水号${assetNumberRule?.serialNumber}位`
      }
      if (item === '-') {
        return '-'
      }
      return ruleMap.find((rule) => rule.value === item)?.label
    })

    return _ruleStr?.join('') || ''
  }, [assetNumberRule])

  const [isEdit, setIsEdit] = useState(false)
  return (
    <Main>
      <div className={styles.code}>
        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.tip}>编码规则预览字段释义</div>
            {ruleStr}
          </div>
          <Button type="primary" onClick={() => setIsEdit(true)}>
            编辑规则
          </Button>
        </div>
        <Canvas
          visible={isEdit}
          onCancel={() => setIsEdit(false)}
          fetchAssetNumberRule={fetchAssetNumberRule}
          assetNumberRule={assetNumberRule}
        />
      </div>
    </Main>
  )
}

export default Code
