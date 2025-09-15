/*
 * @Author: liuyue
 * @Date: 2022-04-21 12:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 16:04:16
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './rightList.module.less'
import { Modal, Form, Button, FuncButton, Loading } from '@/components'
import { useState, useCallback, useEffect } from 'react'
import { rightFormData } from './const'
import { useApi } from '@/hooks'

const RightList: React.FC<{
  fristSelectName?: string
  secondSelectId?: number
  secondSelectName?: string
}> = ({ fristSelectName, secondSelectId, secondSelectName }) => {
  const { useStandardPageAPi, useUpdataStandardAPi, useAddStandardAPi, useDeleteStandardApi } =
    useApi('SecurityStandard')
  const { lastList, setLastList, fetchStandardPage, loading } = useStandardPageAPi()

  const { dispatchUpdataStandard, loading: updateLoading } = useUpdataStandardAPi()
  const { dispatchAddStandard, loading: addLoading } = useAddStandardAPi()
  const { dispatchDeleteStandard } = useDeleteStandardApi()

  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()

  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState<any>(undefined)

  //分类查询
  useEffect(() => {
    if (secondSelectId) {
      fetchStandardPage({ standLevel: 3, parentId: secondSelectId })
    }
    //二级没有内容时
    if (secondSelectId === -1) {
      setLastList([])
    }
  }, [fetchStandardPage, secondSelectId, setLastList])

  //新增
  const handleAdd = useCallback(() => {
    if (fristSelectName || secondSelectName) {
      form.setFieldsValue({
        fristName: fristSelectName,
        secondName: secondSelectName,
        standDesc: undefined,
      })
    }
    setShowModal(true)
  }, [form, fristSelectName, secondSelectName])

  const onFinish = useCallback(
    (values) => {
      if (isEdit) {
        dispatchUpdataStandard({ standDesc: values.standDesc, id: editId }, () => {
          fetchStandardPage({ standLevel: 3, parentId: secondSelectId })
          setShowModal(false)
          setEditId(undefined)
        })
      } else {
        dispatchAddStandard({ standDesc: values.standDesc, parentId: secondSelectId }, () => {
          fetchStandardPage({ standLevel: 3, parentId: secondSelectId })
          setShowModal(false)
        })
      }
    },
    [
      dispatchAddStandard,
      dispatchUpdataStandard,
      editId,
      fetchStandardPage,
      isEdit,
      secondSelectId,
    ],
  )

  const [modal, contextHolder] = Modal.useModal()

  //删除
  const handleDelete = useCallback(
    (id: any) => {
      modal.confirm({
        title: '确认删除该标准?',
        centered: true,
        onOk: (close) => {
          if (id) {
            dispatchDeleteStandard(id, () => {
              fetchStandardPage({ standLevel: 3, parentId: secondSelectId })
              close()
            })
          }
        },
      })
    },
    [dispatchDeleteStandard, fetchStandardPage, modal, secondSelectId],
  )

  //编辑
  const handleUpdata = useCallback(
    (id: number, name: string) => {
      if (fristSelectName || secondSelectName) {
        form.setFieldsValue({
          fristName: fristSelectName,
          secondName: secondSelectName,
          standDesc: name,
        })
      }
      setShowModal(true)
      setIsEdit(true)
      setEditId(id)
    },
    [form, fristSelectName, secondSelectName],
  )

  const onOprate = (type: string, item: any) => {
    if (type === 'edit') {
      handleUpdata(item.id, item.standDesc)
    } else {
      handleDelete(item.id)
    }
  }

  return (
    <>
      <div className={styles.rightList}>
        <div className={styles.top}>
          <div className={styles.title}>稽查标准</div>
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" onClick={handleAdd} icon="add" disabled={secondSelectId === -1}>
                  新增标准
                </Button>
              ),
            }}
          />
        </div>
        <div className={styles.list}>
          {lastList.map((item: any, idx: number) => {
            return (
              <div className={styles.listItem} key={item.id}>
                <div className={styles.info}>
                  <div className={styles.num}>{idx + 1}</div>
                  {item.standDesc}
                </div>

                <div className={styles.oprate}>
                  <FuncButton
                    code={['edit', 'delete']}
                    render={{
                      edit: <a onClick={() => onOprate('edit', item)}>编辑</a>,
                      delete: (
                        <a onClick={() => onOprate('delete', item)} className={styles.opratelink}>
                          删除
                        </a>
                      ),
                    }}
                  />
                </div>
              </div>
            )
          })}
          <Loading show={loading}/>
        </div>
      </div>
      <Modal
        title={isEdit ? '编辑稽查标准' : '新增稽查标准'}
        open={showModal}
        className={styles.topListModel}
        onCancel={() => {
          setShowModal(false)
          if (isEdit) {
            setIsEdit(false)
            setEditId(undefined)
          }
        }}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={addLoading || updateLoading}
      >
        <Form
          form={form}
          data={rightFormData}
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
export default RightList
