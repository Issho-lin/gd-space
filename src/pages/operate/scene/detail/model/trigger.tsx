/*
 * @Author: linqibin
 * @Date: 2023-04-18 16:54:53
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-13 18:01:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useContext, useMemo } from 'react'
import Tree from './tree'
import { TriggerCtx } from './context'
import styles from './trigger.module.less'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree } from './generate'

// const parseRunTime = (cronExp: string) => {
//   console.time()
//   const times = cronjsMatcher.getFutureMatches(cronExp, {
//     matchCount: 10,
//     timezone: 'Asia/Shanghai',
//     hasSeconds: true,
//   })
//   console.log(times)
//   console.timeEnd()
//   return times.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss'))
// }

const TriggerModel: React.FC = () => {
  const { mode } = useContext(ModeContext)
  const { triggerTimeList, triggerProductList } = useContext(TriggerCtx)

  // 场景模板-构建产品树
  const productTree = useMemo(() => {
    if (mode === 'scene') {
      return []
    }
    return generateProductTree(triggerProductList)
  }, [mode, triggerProductList])

  // 场景管理-构建设备树
  const deviceTree = useMemo(() => {
    if (mode === 'template') {
      return []
    }
    return generateDeviceTree(triggerProductList)
  }, [mode, triggerProductList])

  // const [runTimes, setRunTimes] = useState<string[]>([])
  // const [showRunTimes, setShowRunTimes] = useState(false)
  // 查看最近10次运行时间
  // const onCheckRunTime = (value: string) => {
  //   setShowRunTimes(true)
  //   const res = parseRunTime(value)
  //   setRunTimes(res)
  // }

  return (
    <>
      <div className={styles['trigger-model']}>
        {triggerProductList.length > 0 && (
          <div className={styles.device}>
            <h3 className={styles.title}>{mode === 'scene' ? '设备' : '产品'}</h3>
            {(mode === 'scene' ? deviceTree : productTree)?.map((item) => (
              <div key={item.key} className={styles.tree}>
                <Tree treeData={[item]} />
              </div>
            ))}
          </div>
        )}
        {triggerProductList.length > 0 && triggerTimeList.length > 0 && (
          <div className={styles.divider} />
        )}
        {triggerTimeList.length > 0 && (
          <div className={styles.time}>
            <h3 className={styles.title}>时间</h3>
            <div className={styles['time-tags']}>
              {triggerTimeList.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <span key={idx} className={styles.tag}>
                  {item.triggerTime}
                </span>
              ))}
              {/* <a onClick={() => onCheckRunTime(triggerTimeList[0].triggerTime)}>
                查看最近10次运行时间
              </a> */}
            </div>
          </div>
        )}
      </div>
      {/* <Modal
        title="时间触发器-最近10次运行时间"
        open={showRunTimes}
        onCancel={() => setShowRunTimes(false)}
        footer={null}
      >
        <Input.TextArea rows={10} readOnly value={runTimes.join('\n')} />
      </Modal> */}
    </>
  )
}
export default TriggerModel
