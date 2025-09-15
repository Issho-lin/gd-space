/*
 * @Author: linqibin
 * @Date: 2024-06-19 19:11:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-19 19:42:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './info.module.less'
import { Table } from '@components'
import { useCallback, useEffect } from 'react'
import { useApi } from '@hooks'
import { Empty } from 'antd'
import { ExpressionKey } from './const'
import type { ResEnergyLossView } from '@/api/energy/overview'

interface IP {
  id?: string
  treeList: ResEnergyLossView[]
}
const Calculate: React.FC<IP> = ({ id, treeList }) => {
  const { useCommonApi } = useApi('EnergyGraph')
  const { configura, querySubitemConfiguraApi } = useCommonApi()

  const fetchConfigura = useCallback(() => {
    if (id === undefined) return
    querySubitemConfiguraApi.run({ subItemId: id })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    fetchConfigura()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const renderExpression = useCallback(() => {
    const rule = (str) => {
      const idx = treeList.findIndex((v) => v.id === str)
      if (['+', '-', '*', '/', '(', ')'].includes(str)) {
        return { type: ExpressionKey.OPERATOR, value: str }
      } else if ([',+,', ',-,', ',*,', ',/,', ',(,', ',),'].includes(str)) {
        return { type: ExpressionKey.OPERATOR, value: str.split(',')[1] }
      } else if (idx !== -1) {
        return { type: ExpressionKey.SUBITEM, value: treeList[idx].subItemName }
      } else {
        return { type: ExpressionKey.CUSTOM, value: str }
      }
    }
    const expressionArr = configura?.expression
      .split('#')
      .filter((v) => !!v)
      .map((v) => {
        const res = rule(v)
        return {
          type: res.type,
          val: res.value,
        }
      })
    return expressionArr?.map((v) => v.val).join(' ')
  }, [configura, treeList])

  return (
    <>
      <div className={styles.box} id="calculate">
        <div className={styles.header}>
          <div className={styles.title}>计量配置</div>
        </div>
        {configura?.statisticType === 1 ? (
          '取下级分项计量的总和'
        ) : configura?.statisticType === 2 ? (
          <Table
            rowKey="id"
            dataSource={configura?.equipmentVOList ?? []}
            pagination={false}
            columns={[
              { key: 'deviceName', title: '设备名称' },
              { key: 'calculateProportion', title: '计算比例', render: (v) => `${v}%` },
            ]}
          />
        ) : configura?.statisticType === 3 ? (
          renderExpression()
        ) : (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ marginTop: 50 }} />
        )}
      </div>
    </>
  )
}
export default Calculate
