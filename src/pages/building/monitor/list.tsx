/*
 * @Author: linqibin
 * @Date: 2023-03-02 16:00:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 16:28:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Form, FuncButton, Icon, Loading, Modal } from '@/components'
import { useApi } from '@/hooks'
import { Empty, Input, message } from 'antd'
import React, { useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'
import cx from 'classnames'
import ProjectSelect from './project'
import styles from './list.module.less'
import { SUB_TO_CATEGORY_MAP } from '../const'

interface IP {
  subCategoryId: string
  isEdit: boolean
  onProject?: (id: number) => void
  onChange?: (key?: number, name?: string, data?: string) => void
}

interface IRef {
  refresh: () => void
}

const SystemList: React.ForwardRefRenderFunction<IRef, IP> = (
  { subCategoryId, onProject, onChange, isEdit },
  ref,
) => {
  const {
    Monitor: { useSystemGroupApi },
  } = useApi('Buildings')
  const {
    fetchSystemGroup,
    systemGroup,
    groupLoading,
    setSystemGroup,
    dispatchAddSysGroup,
    dispatchEditSysGroup,
    dispatchDelSysGroup,
  } = useSystemGroupApi()

  const [form] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState<number>()
  const [editName, setEditName] = useState<string>('')
  const [active, setActive] = useState<number>()
  const [activeName, setActiveName] = useState<string>()
  const [projectId, setProjectId] = useState<number>()
  const [position, setPosition] = useState<string>()

  const categoryId = useMemo(() => {
    return SUB_TO_CATEGORY_MAP.get(subCategoryId as string)
  }, [subCategoryId])

  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const fetchList = useCallback(() => {
    if (!projectId || !categoryId) {
      return
    }
    fetchSystemGroup({
      categoryId,
      subCategoryId,
      projectId,
    })
  }, [projectId, fetchSystemGroup, categoryId, subCategoryId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  // useEffect(() => {
  //   fetchProjectOptions()
  // }, [fetchProjectOptions])

  const onChangeProject = useCallback(
    (opt: OptionsType) => {
      setProjectId(opt.value)
      setActive(undefined)
      setActiveName(undefined)
      setSystemGroup([])
    },
    [setSystemGroup],
  )

  const handleAdd = () => {
    setVisible(true)
    form.resetFields()
  }

  const onFinish = (values: any) => {
    dispatchAddSysGroup.run(
      {
        ...values,
        categoryId,
        subCategoryId,
        projectId,
      },
      () => {
        setVisible(false)
        fetchList()
      },
    )
  }

  const handleConfirm = (item: (typeof systemGroup)[0]) => {
    if (!categoryId) return
    dispatchEditSysGroup.run(
      {
        id: item.id,
        projectId: item.projectId,
        groupName: editName,
        categoryId,
        subCategoryId,
      },
      () => {
        setEditId(undefined)
        fetchList()
      },
    )
  }

  const [modal, contextHolder] = Modal.useModal()

  const handleDelete = (item: (typeof systemGroup)[0]) => {
    modal.confirm({
      title: `确定删除${item.groupName}？`,
      centered: true,
      onOk: async () => {
        return await dispatchDelSysGroup({ id: item.id }, () => {
          fetchList()
          if (active === item.id) {
            const cur = systemGroup.find((s) => s.id !== item.id)
            setActive(cur?.id)
            setActiveName(cur?.groupName)
            setPosition(cur?.position)
          }
        })
      },
    })
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    onProject?.(projectId)
  }, [onProject, projectId])

  useEffect(() => {
    onChange?.(active, activeName, position ?? '{}')
  }, [active, activeName, onChange, position])

  useEffect(() => {
    if (!systemGroup.length || active !== undefined) {
      return
    }
    setActive(systemGroup[0].id)
    setActiveName(systemGroup[0].groupName)
    setPosition(systemGroup[0].position)
  }, [active, systemGroup])

  useImperativeHandle(ref, () => ({ refresh: fetchList }))
  return (
    <>
      <ProjectSelect onChange={onChangeProject} isEdit={isEdit} />
      <h3 className={styles.title}>
        <span className={styles.text}>系统监测</span>
        <FuncButton
          code={['add']}
          render={{
            add: (
              <div className={styles.tool}>
                <Icon name="roundadd" color="#2878ff" size={15} onClick={handleAdd} />
              </div>
            ),
          }}
        />
      </h3>
      {systemGroup.length > 0 ? (
        <ul className={styles.list}>
          {systemGroup.map((item) => (
            <li
              className={cx(styles.item, { [styles.active]: item.id === active })}
              key={item.id}
              onClick={() => {
                if (isEdit) {
                  message.info('请先保存画布！')
                  return
                }
                setActive(item.id)
                setActiveName(item.groupName)
                setPosition(item.position)
              }}
            >
              <Icon name="pump" />
              {editId === item.id ? (
                <Input
                  style={{ height: 26, paddingRight: 8 }}
                  value={editName}
                  onClick={(e) => {
                    e.stopPropagation()
                  }}
                  onChange={(e) => setEditName(e.target.value)}
                  suffix={
                    <Icon
                      name="confirm"
                      color="#52c41a"
                      className={styles['confirm-icon']}
                      onClick={() => handleConfirm(item)}
                    />
                  }
                />
              ) : (
                <>
                  <span>{item.groupName}</span>
                  <FuncButton
                    code={['edit', 'delete']}
                    render={{
                      edit: (
                        <Icon
                          name="edit2"
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditId(item.id)
                            setEditName(item.groupName)
                          }}
                          color="#2878ff"
                        />
                      ),
                      delete: (
                        <Icon
                          name="delete"
                          color="#2878ff"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(item)
                          }}
                        />
                      ),
                    }}
                  />
                </>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      )}
      <Loading show={groupLoading} />

      <Modal
        title="添加系统监测"
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={dispatchAddSysGroup.loading || dispatchEditSysGroup.loading}
      >
        <Form
          form={form}
          width={460}
          onFinish={onFinish}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        >
          {/* <Form.Item name="projectId" label="项目名称" rules={[{ required: true }]}>
            <Select options={projectOptions} placeholder="请选择项目名称" />
          </Form.Item> */}
          <Form.Item name="groupName" label="监测系统名称" rules={[{ required: true }]}>
            <Input placeholder="请输入监测系统名称" />
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </>
  )
}
export default React.forwardRef(SystemList)
