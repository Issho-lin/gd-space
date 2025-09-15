/*
 * @Author: liuyue
 * @Date: 2023-01-16 10:03:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:53:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Modal, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Input, Switch } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import BindModal from './bind'
import styles from './addModel.module.less'
import { addColumns } from './const'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  edit?: boolean
  editInfo?: any
  treeProjectId?: number
  confirmLoading?: boolean
}> = ({
  onFinish,
  form,
  onOk,
  onCancel,
  showModal,
  edit,
  editInfo,
  treeProjectId,
  confirmLoading,
}) => {
  const {
    Parameter: { useStatisticalIndexApi },
  } = useApi('Buildings')
  const {
    pageInUpdateList,
    fetchPageInUpdateList,
    dispatchUpdateStatisticalIndex,
    pageInUpdateLoading,
  } = useStatisticalIndexApi()

  useEffect(() => {
    if (!treeProjectId || !editInfo?.id) {
      return
    }
    fetchPageInUpdateList({
      pageSize: 10000,
      pageNum: 1,
      projectId: treeProjectId,
      id: editInfo.id,
    })
  }, [editInfo, fetchPageInUpdateList, treeProjectId])

  const [devIdList, setDevIdList] = useState<any[]>([])
  const [devList, setDevList] = useState<any[]>([])

  const onFormFinish = useCallback(
    (values) => {
      onFinish({
        ...values,
        projectId: treeProjectId,
        devIdList,
        runningFlag: values.runningFlag ? 1 : 0,
      })
    },
    [devIdList, onFinish, treeProjectId],
  )

  const onModelCancel = useCallback(() => {
    onCancel()
    setDevIdList([])
    setDevList([])
  }, [onCancel])

  const onIsOk = useCallback(() => {
    onOk?.()
  }, [onOk])

  useEffect(() => {
    if (!showModal) {
      setDevIdList([])
      setDevList([])
    }
  }, [showModal])

  useEffect(() => {
    setDevList(pageInUpdateList || [])
    setDevIdList([
      ...pageInUpdateList.map((item: any) => {
        return item.id
      }),
    ])
  }, [pageInUpdateList])

  const bindedDevIds = useMemo(() => {
    return devList.map((item: any) => {
      return item.id
    })
  }, [devList])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'delete') {
        if (edit) {
          const formValues = form.getFieldsValue()
          if (!treeProjectId || !editInfo.id) {
            return
          }

          dispatchUpdateStatisticalIndex.run(
            {
              ...formValues,
              projectId: treeProjectId,
              devIdList: [...devIdList.filter((item: any) => item !== record.id)],
              runningFlag: formValues.runningFlag ? 1 : 0,
              id: editInfo.id,
            },
            () => {
              setDevList([...devList.filter((item: any) => item.id !== record.id)])
              setDevIdList([...devIdList.filter((item: any) => item !== record.id)])
            },
          )
        } else {
          setDevList([...devList.filter((item: any) => item.id !== record.id)])
          setDevIdList([...devIdList.filter((item: any) => item !== record.id)])
        }
        return
      }
    },
    [devIdList, devList, dispatchUpdateStatisticalIndex, edit, editInfo?.id, form, treeProjectId],
  )

  const [columns] = useColumn({
    _columns: addColumns,
    actions: ['delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })

  //关联设备
  const [addShow, setAddShow] = useState(false)
  const handleAdd = () => {
    setAddShow(true)
  }
  const onAddCancel = useCallback(() => {
    setAddShow(false)
  }, [])

  const onAddOk = useCallback(
    (values) => {
      if (edit) {
        const formValues = form.getFieldsValue()
        if (!treeProjectId || !editInfo.id) {
          return
        }

        dispatchUpdateStatisticalIndex.run(
          {
            ...formValues,
            projectId: treeProjectId,
            devIdList: values.devIdList,
            runningFlag: formValues.runningFlag ? 1 : 0,
            id: editInfo.id,
          },
          () => {
            setDevIdList(values.devIdList)
            setDevList(values.selDevList)
          },
        )
      } else {
        setDevIdList(values.devIdList)
        setDevList(values.selDevList)
      }

      setAddShow(false)
    },
    [dispatchUpdateStatisticalIndex, edit, editInfo?.id, form, treeProjectId],
  )

  const [runningFlag, setRunningFlag] = useState(false)

  useEffect(() => {
    setRunningFlag(editInfo?.runningFlag === 1 ? true : false)
  }, [editInfo, form])

  //校验规则
  const validateDevList = useCallback(() => {
    if (devList.length === 0) {
      return Promise.reject(new Error('请关联统计设备'))
    } else {
      return Promise.resolve()
    }
  }, [devList])
  return (
    <>
      <Modal
        open={showModal}
        onOk={onIsOk}
        onCancel={onModelCancel}
        title={edit ? '编辑配置' : '新增配置'}
        width={800}
        confirmLoading={confirmLoading}
        centered
      >
        <Form
          form={form}
          layout={{ labelCol: { span: 5 }, wrapperCol: { span: 16 } }}
          onFinish={onFormFinish}
          className={styles['add-form']}
          width={700}
          style={{ margin: 'auto' }}
        >
          <Form.Item
            key={1}
            name={['indexName']}
            // fieldKey={['SELECT']}
            label={'统计指标'}
            rules={[{ required: true, message: '请输入统计指标' }]}
            colon={false}
          >
            <Input placeholder="请输入统计指标" maxLength={50} />
          </Form.Item>

          <Form.Item
            key={2}
            name={['devIdList']}
            // fieldKey={['INPUT']}
            label={'统计设备'}
            rules={[{ required: true, validator: validateDevList, message: '请关联统计设备' }]}
            colon={false}
          >
            <Table
              columns={columns}
              dataSource={devList}
              // order
              rowKey="id"
              total={devList.length}
              pagination={false}
              loading={pageInUpdateLoading}
            />

            <Button type="primary" icon="add" onClick={handleAdd}>
              关联设备
            </Button>
          </Form.Item>

          <Form.Item
            key={3}
            name={['sort']}
            // fieldKey={['INPUT']}
            label={'排 序'}
            rules={[{ required: true, message: '请输入排序' }]}
            colon={false}
          >
            <Input placeholder={'请输入排序'} maxLength={50} />
          </Form.Item>

          <Form.Item
            key={4}
            name={['runningFlag']}
            // fieldKey={['INPUT']}
            label={'运行显示'}
            rules={[{ required: false }]}
            colon={false}
          >
            <Switch
              className="action-switch"
              checkedChildren="开"
              unCheckedChildren="关"
              checked={runningFlag}
              onChange={(checked) => setRunningFlag(checked)}
            />
          </Form.Item>
        </Form>
      </Modal>

      <BindModal
        visible={addShow}
        treeProjectId={treeProjectId}
        onCancel={onAddCancel}
        onOk={onAddOk}
        bindedDevIds={bindedDevIds}
        devList={devList}
        // categoryId={'smart_building_control'}
        subCategoryId={'power_transformation_distribution'}
        confirmLoading={dispatchUpdateStatisticalIndex.loading}
      />
    </>
  )
}

export default AddModel
