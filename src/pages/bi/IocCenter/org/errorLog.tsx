/*
 * @Author: liuyue
 * @Date: 2022-06-06 08:43:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-30 18:00:20
 * @Description: 异常记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './errorLog.vw.module.less'
import { errorLogList, errorLogcolumns } from './const'
import { Table } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import { useEmitter } from '../hooks/useOrgApi'
import { useUserResStore } from '@store/user'

const OrgErrorLog: React.FC<{ data: any }> = ({ data }) => {
  // const { curOrg } = useModel('useOrgRes')
  const curOrg = useUserResStore(state => state.curOrg)

  const { useIocAbnormalListApi } = useApi('IOC')
  const { fetchIocAbnormalList, abnormalList, setAbnormalList } = useIocAbnormalListApi()

  const [update] = useEmitter()

  useEffect(() => {
    if (!curOrg.orgId || curOrg.orgType === '0') {
      return
    }
    fetchIocAbnormalList({ orgId: curOrg.orgId, type: 1 })
  }, [curOrg.orgId, curOrg.orgType, fetchIocAbnormalList, update])

  useEffect(() => {
    if (data) {
      setAbnormalList(data)
    }
  }, [data, setAbnormalList])

  return (
    <div className={styles.errorLog}>
      {errorLogList.length >= 3 && (
        <Table
          columns={errorLogcolumns}
          dataSource={abnormalList}
          pagination={false}
          rowKey={(record) => {
            return record.eventTime.toString() + record.eventDesc.toString()
          }}
          scrollY={'8.25vw'}
        />
      )}

      {errorLogList.length < 3 && (
        <Table
          columns={errorLogcolumns}
          dataSource={abnormalList}
          pagination={false}
          rowKey={(record) => {
            return record.eventTime.toString() + record.eventDesc.toString()
          }}
        />
      )}
    </div>
  )
}
export default OrgErrorLog
