/*
 * @Author: linqibin
 * @Date: 2022-01-13 10:52:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 17:00:44
 * @Description: 切换机构树
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useState } from 'react'
import { TreeWithSearch, Icon } from '@/components'
import { Popover } from 'antd'
import { useApi } from '@/hooks'
import Cache from '@/utils/cache'
import cx from 'classnames'
import styles from './orgTree.module.less'

const OrgTree: React.FC<{
  orgTree: any
  curOrg: any
  updata?: () => void
  showIcon?: boolean
  className?: string
}> = ({ curOrg, orgTree, updata, className, showIcon = true }) => {
  const { useDispatchChangeOrgApi } = useApi('Common')
  const { dispatchChangeOrg } = useDispatchChangeOrgApi()

  // const [selectedOrg, setSelectedOrg] =
  //   useState<{ orgId: number; orgType: string; grandId: number }>()

  const [clicked, setClicked] = useState(false)

  // useEffect(() => {
  //   if (!selectedOrg?.orgId) {
  //     return
  //   }
  //   Cache.clear(/selectedCache/)
  //   dispatchChangeOrg(
  //     {
  //       orgId: selectedOrg.orgId,
  //       orgType: selectedOrg.orgType,
  //     },
  //     () => {
  //       if (window.location.pathname !== '/bi/IocCenter') {
  //         if (curOrg.grandId !== selectedOrg.grandId) {
  //           window.location.href = '/home'
  //         } else {
  //           window.location.reload()
  //         }
  //       } else {
  //         updata?.()
  //         setClicked(false)
  //       }
  //     },
  //   )
  // }, [curOrg.grandId, dispatchChangeOrg, selectedOrg?.grandId, selectedOrg?.orgId, selectedOrg?.orgType, updata])

  const handleOrgTreeSelect = useCallback(
    (_keys, e) => {
      const { node } = e
      // setSelectedOrg({
      //   orgId: node.orgId,
      //   orgType: node.orgType,
      //   grandId: node.grandId,
      // })
      if (!node.orgId) {
        return
      }

      Cache.clear(/selectedCache/)
      dispatchChangeOrg(
        {
          orgId: node.orgId,
          orgType: node.orgType,
        },
        () => {
          if (window.location.pathname !== '/bi/IocCenter') {
            if (curOrg.grandId !== node.grandId) {
              window.location.href = '/welcome'
            } else {
              window.location.reload()
            }
          } else {
            updata?.()
            setClicked(false)
          }
        },
      )
    },
    [curOrg.grandId, dispatchChangeOrg, updata],
  )

  const handleClickChange = useCallback((visible: boolean) => {
    setClicked(visible)
  }, [])

  return (
    <>
      {curOrg && (
        <div className={cx(styles['org-tree'], className)} title={curOrg.orgName}>
          <Popover
            placement="bottom"
            content={
              <TreeWithSearch
                treeData={orgTree}
                onSelect={handleOrgTreeSelect}
                //onSearch={handleChangeOrg}
                // enterButton="确定"
              />
            }
            trigger="click"
            open={clicked}
            onOpenChange={handleClickChange}
          >
            <span className={styles.org}>
              {/* <img className={styles.icon} src={icon} alt="" /> */}
              {showIcon ? (
                <>
                  <Icon className={styles.icon} name="location2" />
                  <span className={styles['org-name']}>{curOrg.orgName}</span>
                  <Icon name="dropdown" className={styles.arrow} />
                </>
              ) : (
                <>
                  <Icon name="dropdown" className={styles.arrow} />
                  <span className={styles['org-name']}>{curOrg.orgName}</span>
                </>
              )}
            </span>
          </Popover>
        </div>
      )}
    </>
  )
}
export default OrgTree
