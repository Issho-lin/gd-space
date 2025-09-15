/*
 * @Author: liuyue
 * @Date: 2024-12-26 09:20:47
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-23 15:12:15
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@hooks'
import Header from './header'
import styles from './index.module.less'
import { useCallback, useEffect, useState } from 'react'
import Card from './card'
import { banner, caseTypeOp } from './const'
import Detail from './detail'
import Tree from './tree'
import { Empty, Icon } from '@components'

const CaseCenterBy3D: React.FC = () => {
  const { useBsCaseApi, useCsCaseApi } = useApi('CaseCenterBy3D')
  const { bsCaseList, fetchListBsCase } = useBsCaseApi()

  const { csCaseList, fetchListCsCase } = useCsCaseApi()

  const [caseType, setCaseType] = useState('-1')
  const [caseTypeName, setCaseTypeName] = useState('全部')

  const [detailShow, setDetailShow] = useState(false)
  const [detailInfo, setDetailInfo] = useState()
  const [detailIsCs, setDetailIsCs] = useState(false)

  const [isCs, setIsCs] = useState(false)
  const [isHome, setIsHome] = useState(true)
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['home'])

  const featchCaseList = useCallback(() => {
    if (!isCs || !!isHome) {
      fetchListBsCase({ caseType: caseType === '-1' ? undefined : caseType })
    }
    if (isCs || !!isHome) {
      fetchListCsCase({ caseType: caseType === '-1' ? undefined : caseType })
    }
  }, [caseType, fetchListBsCase, fetchListCsCase, isCs, isHome])

  useEffect(() => {
    featchCaseList()
  }, [featchCaseList])

  const gotoDetail = useCallback((item, type) => {
    setDetailShow(true)
    setDetailInfo(item)
    setDetailIsCs(type === 'cs')
  }, [])

  const onCloseDetail = useCallback(() => {
    setDetailShow(false)
    setDetailInfo(undefined)
    setDetailIsCs(false)
  }, [])

  const onFilter = useCallback(
    (key) => {
      setIsHome(key === 'home')

      if (key !== 'home') {
        setIsCs(key?.split('-')?.[0] === 'cs')
        setCaseType(key?.split('-')?.[1])
        setCaseTypeName(
          caseTypeOp?.filter((item) => item.value === key?.split('-')?.[1])?.[0]?.label,
        )
      } else {
        setCaseType('-1')
        setCaseTypeName('全部')
      }
      onCloseDetail()
    },
    [onCloseDetail],
  )

  const goHome = useCallback(() => {
    setIsHome(true)
    setIsCs(false)
    setCaseType('-1')
    setCaseTypeName('全部')
    setSelectedKeys(['home'])
    onCloseDetail()
  }, [onCloseDetail])

  return (
    <div className={styles.caseCenterBy3D}>
      <Header featchCaseList={featchCaseList} />

      <div className={styles.content}>
        <div className={styles.tree}>
          <Tree onFilter={onFilter} selectedKeys={selectedKeys} setSelectedKeys={setSelectedKeys} />
        </div>
        {!detailShow && isHome && (
          <div className={styles.main}>
            {
              <div className={styles.home}>
                <div className={styles.banner}>
                  <div className={styles.info}>
                    {banner.split('\n').map((line, index) => (
                      // eslint-disable-next-line react/no-array-index-key
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                </div>
                <div className={styles.title}>CS推流案例</div>

                <div className={styles.list}>
                  {csCaseList?.length !== 0 &&
                    csCaseList?.map((item) => {
                      return <Card item={item} key={item.id} gotoDetail={gotoDetail} type={'cs'} />
                    })}

                  {csCaseList?.length === 0 && <Empty />}
                </div>

                <div className={styles.title}>BS推流案例</div>

                <div className={styles.list}>
                  {bsCaseList?.length !== 0 &&
                    bsCaseList?.map((item) => {
                      return <Card item={item} key={item.id} gotoDetail={gotoDetail} type={'bs'} />
                    })}

                  {bsCaseList?.length === 0 && <Empty />}
                </div>
              </div>
            }
          </div>
        )}

        {!detailShow && !isHome && (
          <div className={styles.main}>
            <div className={styles.home}>
              <div className={styles.header}>
                <div className={styles.title}>{caseTypeName}</div>
                <div className={styles.back} onClick={goHome}>
                  <Icon color="#2F88FD" size={14} name="backBy3D" />
                  &nbsp; 返回首页
                </div>
              </div>

              <div className={styles.list}>
                {(isCs ? csCaseList : bsCaseList)?.length !== 0 &&
                  (isCs ? csCaseList : bsCaseList)?.map((item) => {
                    return (
                      <Card
                        item={item}
                        key={item.id}
                        gotoDetail={gotoDetail}
                        type={isCs ? 'cs' : 'bs'}
                      />
                    )
                  })}

                {(isCs ? csCaseList : bsCaseList)?.length === 0 && <Empty />}
              </div>
            </div>
          </div>
        )}
        <Detail visible={detailShow} data={detailInfo} isCs={detailIsCs} goHome={goHome} />
      </div>
    </div>
  )
}

export default CaseCenterBy3D
