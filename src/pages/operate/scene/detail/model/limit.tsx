/*
 * @Author: linqibin
 * @Date: 2023-04-19 10:05:01
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-25 11:23:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useContext, useMemo } from 'react'
import Tree from './tree'
import styles from './limit.module.less'
import { LimitCtx } from './context'
import { Weekdays } from '../const'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree } from './generate'

const LimitModel: React.FC = () => {
  const { mode } = useContext(ModeContext)
  const { limitTimeList, limitProductList } = useContext(LimitCtx)
  // 场景模板-构建产品树
  const productTree = useMemo(() => {
    if (mode === 'scene') {
      return []
    }
    return generateProductTree(limitProductList)
  }, [mode, limitProductList])
  // 场景-构建设备树
  const deviceTree = useMemo(() => {
    if (mode === 'template') {
      return []
    }
    return generateDeviceTree(limitProductList)
  }, [limitProductList, mode])

  return (
    <>
      <div className={styles['limit-model']}>
        {limitProductList.length > 0 && (
          <div className={styles.device}>
            <h3 className={styles.title}>{mode === 'scene' ? '设备' : '产品'}</h3>
            {(mode === 'scene' ? deviceTree : productTree)?.map((item) => (
              <div key={item.key} className={styles.tree}>
                <Tree treeData={[item]} />
              </div>
            ))}
          </div>
        )}
        {limitProductList.length > 0 && limitTimeList.length > 0 && (
          <div className={styles.divider} />
        )}
        {limitTimeList.length > 0 && (
          <div className={styles.time}>
            <h3 className={styles.title}>时间</h3>
            <div className={styles['time-tags']}>
              {limitTimeList.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <span key={idx} className={styles.tag}>
                  {item.limitStartTime}~{item.limitEndTime}{' '}
                  {item.timeType === 1
                    ? '每天'
                    : item.timeType === 2
                    ? item.timeWeek
                        ?.split(',')
                        .sort((a, b) => +a - +b)
                        .map((o) => Weekdays[+o - 1])
                        .join(',')
                    : `${item.startTime}~${item.endTime}`}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
export default LimitModel
