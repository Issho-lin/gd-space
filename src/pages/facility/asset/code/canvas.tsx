/* eslint-disable react/no-array-index-key */
/*
 * @Author: liuyue
 * @Date: 2023-06-12 15:16:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 09:15:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal } from '@/components'
import styles from './canvas.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import cx from 'classnames'
import { Input, InputNumber, message } from 'antd'
import { ruleMap } from './const'
import { useApi } from '@/hooks'

const Canvas: React.FC<{
  visible: boolean
  onCancel: () => void
  assetNumberRule: any
  fetchAssetNumberRule: () => void
}> = ({ visible, onCancel, assetNumberRule, fetchAssetNumberRule }) => {
  const {
    AssetCode: { useAssetNumberRule },
  } = useApi('Facility')
  const { updateNumberRule } = useAssetNumberRule()

  const [ruleList, setRuleList] = useState<any[]>([])
  const [currentRule, setCurrentRule] = useState<any>(null)

  const [isAdd, setIsAdd] = useState<boolean>(false)
  const [isDrag, setIsDrag] = useState<boolean>(false)
  const [sourseIdx, setSourseIdx] = useState<any>()

  const ruleStr = useMemo(() => {
    const _ruleList = [...ruleList]
    const _ruleStr = _ruleList.map((item) => {
      if (item.value === 'SERIALNUMBER') {
        return `流水号${item.number}位`
      }
      return item.label
    })

    return _ruleStr.join('')
  }, [ruleList])

  const onDragOver = (e: any) => {
    e.preventDefault()
  }

  const resetData = () => {
    setIsAdd(false)
    setIsDrag(false)
    setCurrentRule(undefined)
    setSourseIdx(undefined)
  }

  const ondrop = (e: any) => {
    const type = e.target.getAttribute('class')

    if (isAdd) {
      if (type === 'content') {
        setRuleList([...ruleList, currentRule])
      } else {
        //目标元素的索引
        const targetIdx = type.split(' ')[1]

        //插入当前元素
        const _ruleList = [...ruleList]
        _ruleList.splice(targetIdx, 0, currentRule)
        setRuleList(_ruleList)
      }
    }

    if (isDrag && (sourseIdx || sourseIdx === 0)) {
      if (type === 'content') {
        //把下标为sourseIdx得放到最后一个
        const _ruleList = [...ruleList]
        const temp = _ruleList[sourseIdx]
        _ruleList.splice(sourseIdx, 1)
        _ruleList.push(temp)
        setRuleList(_ruleList)
      } else {
        //拖拽排序 两者交换位置
        const targetIdx = type.split(' ')[1]
        const _ruleList = [...ruleList]
        const temp = _ruleList[sourseIdx]

        _ruleList[sourseIdx] = _ruleList[targetIdx]
        _ruleList[targetIdx] = temp
        setRuleList(_ruleList)
      }
    }

    //重置数据
    resetData()
  }

  const onDragStart = (v: any) => {
    if (!v) return
    setIsAdd(true)
    setCurrentRule(v)
  }

  const deleteRule = (idx: any) => {
    const _ruleList = [...ruleList]
    _ruleList.splice(idx, 1)
    setRuleList(_ruleList)
  }

  const onRuleDragStart = (v: any, idx: number) => {
    if (!v) return
    setIsDrag(true)
    setCurrentRule(v)
    setSourseIdx(idx)
  }

  useEffect(() => {
    if (!visible) {
      resetData()
      setRuleList([])
    } else {
      //回显规则
      const rule = assetNumberRule?.rule

      if (rule && rule instanceof Array && rule?.length > 0) {
        const serialNumber = assetNumberRule?.serialNumber
        const _ruleList = rule.map((item: string) => {
          if (item === 'SERIALNUMBER') {
            return {
              label: '流水号',
              value: 'SERIALNUMBER',
              number: serialNumber,
            }
          }
          if (item === '-') {
            return {
              label: '-',
              value: '-',
            }
          }
          return ruleMap.find((ruleMapItem) => ruleMapItem.value === item)
        })
        setRuleList(_ruleList)
      }
    }
  }, [assetNumberRule?.rule, assetNumberRule?.serialNumber, visible])

  const onSerialNumberChange = (e: any, defaultValue: string) => {
    const _ruleList = [...ruleList]
    _ruleList.forEach((item) => {
      if (item.value === 'SERIALNUMBER') {
        item.number = defaultValue
          ? e && e > 0 && e < 10
            ? e
            : defaultValue
          : e
      }
    })
    setRuleList(_ruleList)
  }

  const onRulesFinish = useCallback(() => {
    if (ruleList.length === 0) return message.error('请设置规则')

    const rule = ruleList?.map((item) => item.value)
    const a = rule
      ?.join('')
      ?.split('-')
      ?.filter((item) => item === '')

    if (a.length > 0 || rule[0] === '-' || rule[rule.length - 1] === '-') {
      return message.error('不支持多个连续连接符 - ，或者连接符在第一个或者最后一个')
    }

    const serialNumber = ruleList.find((item) => item.value === 'SERIALNUMBER')?.number
    updateNumberRule.run(
      {
        id: assetNumberRule?.id,
        rule,
        serialNumber,
      },
      () => {
        onCancel()
        fetchAssetNumberRule()
      },
    )
  }, [assetNumberRule?.id, fetchAssetNumberRule, onCancel, ruleList, updateNumberRule])

  return (
    <Modal
      open={visible}
      title={'编辑规则'}
      width={1110}
      onCancel={onCancel}
      onOk={onRulesFinish}
      confirmLoading={updateNumberRule.loading}
    >
      <div className={styles.canvas}>
        <div className={styles.left}>
          <div className={styles.top}>
            <div className={styles.title}>字段</div>
            <div className={styles.info}>
              {ruleMap.map((item, idx) => {
                return (
                  <div
                    className={cx(
                      styles.item,
                      ruleList.findIndex((v) => v.value === item.value) > -1 ? styles.disable : '',
                    )}
                    key={idx}
                    draggable={ruleList.findIndex((v) => v.value === item.value) === -1}
                    onDragStart={() => onDragStart(item)}
                  >
                    {item.label}
                  </div>
                )
              })}
            </div>
          </div>
          <div className={styles.bottom}>
            <div className={styles.title}>连接符</div>
            <div className={styles.info}>
              <div
                className={styles.item}
                draggable="true"
                onDragStart={() => onDragStart({ label: '-', value: '-' })}
              >
                -
              </div>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.top}>
            <div className={styles.title}>规则设置</div>
            <div className={styles.tip}>
              将左侧编码内容拖入虚线框，机房编码将按照下列顺序生成，可拖动排序
            </div>
          </div>

          <div className={'content'} onDragOver={onDragOver} onDrop={ondrop}>
            {ruleList.map((item: any, idx) => {
              return (
                <div
                  className={cx('item', idx.toString())}
                  key={idx}
                  draggable={true}
                  onDragStart={() => onRuleDragStart(item, idx)}
                >
                  <div className={'delete'} onClick={() => deleteRule(idx)}>
                    x
                  </div>
                  {item.value !== 'SERIALNUMBER' && item.label}
                  {item.value === 'SERIALNUMBER' && (
                    <div className={cx('serial', idx.toString())}>
                      流水号
                      <InputNumber
                        // type="number"
                        placeholder="请选择"
                        value={item?.number}
                        max={9}
                        min={1}
                        onChange={(e) => onSerialNumberChange(e, '')}
                        onBlur={(e) => onSerialNumberChange(e, '3')}
                        className={idx.toString()}
                        maxLength={1}
                        size="small"
                        style={{ margin: '0 6px', width: 60 }}
                      />
                      位
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className={styles.preview}>
            <div className={styles.tip}>编码规则预览字段释义</div>
            <div className={styles.info}>{ruleStr}</div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default Canvas
