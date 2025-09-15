/*
 * @Author: linqibin
 * @Date: 2024-10-31 17:25:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-11 15:34:56
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { CheckboxProps } from 'antd'
import { Button, Checkbox, Col, Row } from 'antd'
import styles from './index.module.less'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Empty, Search } from '@components'
import { type data } from './const'
import { useEffect, useImperativeHandle, useMemo, useState } from 'react'
import React from 'react'
import { useApi, useLocation } from '@hooks'
import { STADIUM_CATEGORY_TYPE_MAP } from '../../category/const'

const SecondStep: React.ForwardRefRenderFunction<any> = (_props, ref) => {
  const {
    ZoneStadium: { useStadiumCategoryApi },
  } = useApi('Zone')
  const { getStadiumCategory, records } = useStadiumCategoryApi()

  useEffect(() => {
    getStadiumCategory({})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const itemList = useMemo(() => {
    return records.map((item) => ({
      key: item.categoryId,
      title: item.categoryName,
      pid: item.categoryType,
      pName: STADIUM_CATEGORY_TYPE_MAP.get(item.categoryType) ?? '',
    }))
  }, [records])

  const [confirmKeys, setConfirmKeys] = useState<number[]>([])
  // 可选项
  const checkableList = useMemo(() => {
    return itemList.filter((item) => !confirmKeys.includes(item.key))
  }, [confirmKeys, itemList])
  // 可选列表转成树形结构
  const transformList = useMemo(() => {
    return checkableList.reduce((acc, item) => {
      // 查找是否已存在对应的父项
      let parent = acc.find((parentItem) => parentItem.key === item.pid)
      // 如果父项不存在，则创建新的父项并添加到结果数组中
      if (!parent) {
        parent = { title: item.pName, key: item.pid, children: [] }
        acc.push(parent)
      }
      // 添加子项到父项的 children 数组
      parent.children.push({ title: item.title, key: item.key })
      return acc
    }, [] as typeof data)
  }, [checkableList])

  const [checkedKeys, setCheckedKeys] = useState<Record<number, number[]>>({})

  const checkedKeysArray = useMemo(() => Object.values(checkedKeys).flat(), [checkedKeys])

  const indeterminate = useMemo(() => {
    return checkedKeysArray.length > 0 && checkedKeysArray.length < checkableList.length
  }, [checkableList.length, checkedKeysArray.length])

  const checkedAll = useMemo(() => {
    return checkedKeysArray.length > 0 && checkedKeysArray.length === checkableList.length
  }, [checkableList.length, checkedKeysArray.length])

  const onCheckAll: CheckboxProps['onChange'] = (e) => {
    setCheckedKeys(
      e.target.checked
        ? checkableList.reduce((a, b) => ({ ...a, [b.pid]: [...(a[b.pid] ?? []), b.key] }), {})
        : {},
    )
  }

  const subIndeterminates = useMemo(() => {
    return checkableList.reduce(
      (a, b) => ({
        ...a,
        [b.pid]:
          !!checkedKeys[b.pid]?.length &&
          checkedKeys[b.pid].length <
            (transformList.find((item) => item.key === b.pid)?.children.length ?? 0),
      }),
      {},
    )
  }, [checkableList, checkedKeys, transformList])

  const subCheckedAll = useMemo(() => {
    return checkableList.reduce(
      (a, b) => ({
        ...a,
        [b.pid]:
          !!checkedKeys[b.pid]?.length &&
          checkedKeys[b.pid].length ===
            (transformList.find((item) => item.key === b.pid)?.children.length ?? 0),
      }),
      {},
    )
  }, [checkableList, checkedKeys, transformList])

  const onCheckSubAll = (e, item: (typeof transformList)[0]) => {
    setCheckedKeys((pre) => {
      return e.target.checked
        ? { ...pre, [item.key]: item.children.map((c) => c.key) }
        : { ...pre, [item.key]: [] }
    })
  }

  // 已选项
  const checkedList = useMemo(() => {
    return itemList.filter((item) => confirmKeys.includes(item.key))
  }, [confirmKeys, itemList])

  const [cancelKeys, setCancelKeys] = useState<number[]>([])

  const cancelIndeterminate = useMemo(() => {
    return cancelKeys.length > 0 && cancelKeys.length < checkedList.length
  }, [cancelKeys.length, checkedList.length])

  const cancelCheckedAll = useMemo(() => {
    return cancelKeys.length > 0 && cancelKeys.length === checkedList.length
  }, [cancelKeys.length, checkedList.length])

  const onCancelCheckAll: CheckboxProps['onChange'] = (e) => {
    setCancelKeys(e.target.checked ? checkedList.map((item) => item.key) : [])
  }

  const onConfirm = () => {
    setConfirmKeys((pre) => [...pre, ...checkedKeysArray])
    setCheckedKeys({})
  }

  const onCancel = () => {
    setConfirmKeys((pre) => pre.filter((key) => !cancelKeys.includes(key)))
    setCancelKeys([])
  }

  const [searchKey, setSearchKey] = useState<string>()
  // 可选项搜索匹配
  const checkableTree = useMemo(() => {
    if (!searchKey) {
      return transformList
    }
    const trimmedKey = searchKey.trim()
    return transformList
      .map((item) => {
        // 如果父项匹配，返回父项和全部子项
        if (item.title.includes(trimmedKey) && item.children.length) {
          return item
        }
        // 如果父项不匹配，过滤出匹配的子项
        const filteredChildren = item.children?.filter((c) => c.title.includes(trimmedKey)) || []
        if (filteredChildren.length > 0) {
          return { ...item, children: filteredChildren }
        }
        return null
      })
      .filter((item) => item !== null)
  }, [searchKey, transformList])

  // const [visible, setVisible] = useState(false)

  // const onAdd = () => {
  //   setVisible(true)
  // }

  // const onEdit = (item: { key: number; title: string }) => {
  //   console.log(item)
  //   setVisible(true)
  // }

  // const [modal, contextHolder] = Modal.useModal()

  // const onDelete = (item: { key: number; title: string }) => {
  //   modal.confirm({
  //     title: `确定删除${item.title}？`,
  //     centered: true,
  //     onOk: () => {
  //       //
  //     },
  //   })
  // }
  const { query } = useLocation<{ venueId: string }>()

  const getValues = () => {
    return checkedList.map((item) => ({
      venueId: +query.venueId,
      categoryId: item.key,
      categoryName: item.title,
    }))
  }

  useImperativeHandle(ref, () => ({ getValues }))

  return (
    <>
      <Row style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Col span={24}>
          <div className={styles.second_step}>
            <div className={styles.second_step_left}>
              <div className={styles.title}>
                <Checkbox
                  indeterminate={indeterminate}
                  checked={checkedAll}
                  onChange={onCheckAll}
                  disabled={!checkableList.length}
                >
                  场馆项目设置
                </Checkbox>
                {/* <Button
                  type="primary"
                  shape="circle"
                  size="small"
                  icon={<Icon name="add" />}
                  onClick={onAdd}
                /> */}
              </div>
              <Search
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                style={{ margin: '20px auto 10px', display: 'block' }}
              />
              <div className={styles.scroll_view}>
                {checkableList.length > 0 ? (
                  checkableTree.map((item) => (
                    <div key={item.key}>
                      <div className={styles.sub_title}>
                        <Checkbox
                          indeterminate={subIndeterminates[item.key]}
                          checked={subCheckedAll[item.key]}
                          onChange={(e) => onCheckSubAll(e, item)}
                        >
                          {item.title}
                        </Checkbox>
                      </div>
                      <Checkbox.Group
                        value={checkedKeys[item.key]}
                        onChange={(v) =>
                          setCheckedKeys((pre) => {
                            pre[item.key] = v
                            return { ...pre }
                          })
                        }
                      >
                        <ul className={styles.list}>
                          {item.children.map((c) => (
                            <li key={c.key} className={styles.list_item}>
                              <Checkbox value={c.key}>{c.title}</Checkbox>
                              {/* <Space className={styles.action}>
                                <a>
                                  <Icon name="edit" onClick={() => onEdit(c)} />
                                </a>
                                <a>
                                  <Icon name="delete" onClick={() => onDelete(c)} />
                                </a>
                              </Space> */}
                            </li>
                          ))}
                        </ul>
                      </Checkbox.Group>
                    </div>
                  ))
                ) : (
                  <Empty style={{ marginTop: 60 }} />
                )}
              </div>
            </div>
            <div className={styles.second_step_center}>
              <Button
                type="primary"
                icon={<RightOutlined />}
                onClick={onConfirm}
                disabled={!checkedKeysArray.length}
              />
              <Button
                type="primary"
                icon={<LeftOutlined />}
                onClick={onCancel}
                disabled={!cancelKeys.length}
              />
            </div>
            <div className={styles.second_step_right}>
              <div className={styles.title}>
                <Checkbox
                  indeterminate={cancelIndeterminate}
                  checked={cancelCheckedAll}
                  onChange={onCancelCheckAll}
                  disabled={!checkedList.length}
                >
                  已选项目
                </Checkbox>
              </div>
              <div className={styles.scroll_view}>
                {checkedList.length > 0 ? (
                  <Checkbox.Group value={cancelKeys} onChange={setCancelKeys}>
                    <ul className={styles.list}>
                      {checkedList.map((item) => (
                        <li key={item.key} className={styles.list_item}>
                          <Checkbox value={item.key}>{item.title}</Checkbox>
                        </li>
                      ))}
                    </ul>
                  </Checkbox.Group>
                ) : (
                  <Empty style={{ marginTop: 100 }} />
                )}
              </div>
            </div>
          </div>
        </Col>
        {/* <Col span={8} style={{ paddingLeft: 80 }}>
          <div style={{ marginBottom: 20 }}>项目说明</div>
          <Input.TextArea rows={20} style={{ width: '100%' }} />
        </Col> */}
      </Row>
      {/* <Modal title="新增场馆项目" open={visible} onCancel={() => setVisible(false)}>
        <Form labelCol={{ span: 7 }} wrapperCol={{ span: 14 }}>
          <Form.Item label="场馆项目类型">
            <Select />
          </Form.Item>
          <Form.Item label="场馆项目名称">
            <Input />
          </Form.Item>
        </Form>
      </Modal> */}
      {/* {contextHolder} */}
    </>
  )
}
export default React.forwardRef(SecondStep)
