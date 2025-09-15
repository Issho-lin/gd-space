/*
 * @Author: linqibin
 * @Date: 2022-09-26 17:53:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:22:59
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import cx from 'classnames'
import styles from './h5.vw.module.less'
import { useLocation } from '@hooks'

const InvitationShare: React.FC = () => {
  const location = useLocation<{ personId: string }>()
  const { useTempInviteInfo } = useApi('AccessTemporary')
  const { fetchTempInviteInfo, tempInviteInfo } = useTempInviteInfo()

  const [personId, setPersonId] = useState<any>()

  const isMobile = useMemo(() => {
    return /Mobi|Android|iPhone/i.test(navigator.userAgent)
  }, [])

  useEffect(() => {
    const { personId: pid } = location.query
    setPersonId(pid)
  }, [location.query])

  useEffect(() => {
    if (personId) {
      fetchTempInviteInfo({ personId })
    }
  }, [fetchTempInviteInfo, personId])

  const dataFormat = useCallback((passTime) => {
    return (
      dayjs(passTime?.split('~')?.[0]).format('YYYY/MM/DD HH:mm') +
      '~' +
      dayjs(passTime?.split('~')?.[1]).format('YYYY/MM/DD HH:mm')
    )
  }, [])

  return (
    <div className={cx(styles.share, { [styles.pc]: !isMobile })}>
      {/* <h3 className={styles.header}>访客邀请</h3> */}
      <div className={styles.main}>
        <div className={styles.title}>访客通行证</div>
        {JSON.stringify(tempInviteInfo) !== '{}' && (
          <div className={styles.content}>
            <div>
              尊敬的来宾,
              <br />
              您已预约于：
              <br />
              {dataFormat(tempInviteInfo?.passTime)}，<br />
              到访{tempInviteInfo?.projectName}
              {tempInviteInfo?.buildName}， <br />
              届时凭此密码：
              <span className={styles.strong}>{tempInviteInfo?.password}</span> &nbsp;进入。
              <br />
              期待您的光临！
            </div>
            <div className={styles.small}>
              <div className={styles.item}>
                <span className={styles.label}> 受邀人：</span>
                <span>
                  {tempInviteInfo?.personName}&nbsp;(
                  {tempInviteInfo?.personPhone})
                </span>
              </div>
              {/* <div className={styles.item}>
                <span className={styles.label}> 邀请人：</span>
                <span>
                  {tempInviteInfo?.userName}&nbsp;(
                  {tempInviteInfo?.userMobile})
                </span>
              </div> */}
            </div>
          </div>
        )}
        {JSON.stringify(tempInviteInfo) === '{}' && <div className={styles.noData}>暂无数据</div>}
      </div>
    </div>
  )
}
export default InvitationShare
