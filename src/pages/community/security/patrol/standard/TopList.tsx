/*
 * @Author: liuyue
 * @Date: 2022-04-06 10:04:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:17:56
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './topList.module.less'
import { Icon, Modal, Form, Message, FuncButton } from '@/components'
import { useState, useCallback, useEffect } from 'react'
import { topFormData } from './const'
import { useApi } from '@/hooks'
import { Input } from 'antd'

const TopList: React.FC<{
  setFristSelectId: (v: number) => void
  setFristSelectName: (v: string) => void
}> = ({ setFristSelectId, setFristSelectName }) => {
  const { useStandardPageAPi, useUpdataStandardAPi, useAddStandardAPi, useDeleteStandardApi } =
    useApi('SecurityStandard')
  const { firstList, fetchStandardPage } = useStandardPageAPi()
  const { dispatchUpdataStandard } = useUpdataStandardAPi()
  const { dispatchAddStandard, loading: addLoading } = useAddStandardAPi()
  const { dispatchDeleteStandard } = useDeleteStandardApi()
  const [hoverId, setHoverId] = useState<any>()

  const [selectId, setSelectId] = useState<number>()
  const [selectIdx, setSelectIdx] = useState(0)

  const [editId, setEditId] = useState<number>()
  const [editName, setEditName] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()

  //分类查询
  useEffect(() => {
    fetchStandardPage({ standLevel: 1 })
  }, [fetchStandardPage])

  useEffect(() => {
    if (!selectId) {
      setSelectId(firstList[0]?.value)
      setSelectIdx(0)
    }
  }, [firstList, selectId])

  //新增
  const onFinish = useCallback(
    (values) => {
      dispatchAddStandard({ ...values }, () => {
        fetchStandardPage({ standLevel: 1 })
        setShowModal(false)
      })
    },
    [dispatchAddStandard, fetchStandardPage],
  )

  //编辑
  const handleConfirm = useCallback(
    (e) => {
      e.stopPropagation()
      if (!editName || !editId) {
        return
      }
      dispatchUpdataStandard({ id: editId, standName: editName }, () => {
        setEditId(undefined)
        fetchStandardPage({ standLevel: 1 })
      })
    },
    [dispatchUpdataStandard, editId, editName, fetchStandardPage],
  )

  const [modal, contextHolder] = Modal.useModal()
  //删除
  const handleDelete = useCallback(
    (id: any, name: string, idx: number) => {
      modal.confirm({
        title: `确认删除${name}?`,
        centered: true,
        onOk: (close) => {
          if (id) {
            dispatchDeleteStandard(id, () => {
              fetchStandardPage({ standLevel: 1 })
              if (selectIdx === idx) {
                setSelectIdx(0)
                setSelectId(firstList[0]?.value)
              }
              close()
            })
          }
        },
      })
    },
    [dispatchDeleteStandard, fetchStandardPage, firstList, modal, selectIdx],
  )

  //传给二级场景的id和name
  useEffect(() => {
    if (selectId && firstList) {
      setFristSelectId(selectId)
      setFristSelectName(firstList.filter((item: any) => item.value === selectId)[0]?.label)
    }
  }, [firstList, selectId, setFristSelectId, setFristSelectName])

  return (
    <>
      <div className={styles.topList}>
        <ul className={styles.list}>
          {firstList.map((item: any, idx: number) => {
            return (
              <li
                className={item.value === selectId ? styles.active : ''}
                key={item.value}
                onMouseEnter={() => setHoverId(item.value)}
                onMouseLeave={() => setHoverId(undefined)}
                onClick={() => {
                  if (item.value) {
                    setSelectId(item.value)
                    setSelectIdx(idx)
                  }
                }}
              >
                {item.value !== editId ? (
                  <>
                    {item.label}
                    {item.value === hoverId && (
                      <div className={styles.oprate}>
                        <FuncButton
                          code={['edit', 'delete']}
                          render={{
                            edit: (
                              <div
                                className={styles.edit}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setEditId(item.value)
                                  setEditName(item.label)
                                }}
                              >
                                <span />
                                编辑
                                <span />
                              </div>
                            ),
                            delete: (
                              <div
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDelete(item.value, item.label, idx)
                                }}
                              >
                                <span />
                                删除
                                <span />
                              </div>
                            ),
                          }}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <Input
                    style={{ height: 29, paddingRight: 8, width: 150 }}
                    value={editName}
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                    onChange={(e) => setEditName(e.target.value)}
                    suffix={<Icon name="confirm" onClick={handleConfirm} />}
                  />
                )}
              </li>
            )
          })}

          <FuncButton
            code={['add']}
            render={{
              add: (
                <li
                  className={styles.add}
                  onClick={() => {
                    if (editId) {
                      Message.warning('请先保存未完成的编辑')
                      return
                    }
                    setShowModal(true)
                    form.resetFields()
                  }}
                >
                  +
                </li>
              ),
            }}
          />
        </ul>
      </div>
      <Modal
        title="新增管理分类"
        open={showModal}
        className={styles.topListModel}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={addLoading}
      >
        <Form
          form={form}
          data={topFormData}
          width={510}
          onFinish={onFinish}
          style={{ margin: 'auto' }}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        />
      </Modal>
      {contextHolder}
    </>
  )
}
export default TopList
