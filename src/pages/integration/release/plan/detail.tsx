/*
 * @Author: liuyue
 * @Date: 2023-01-16 10:03:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:02:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Drawer, SubTitle, Text, Table, Empty } from '@/components'
import type { FormInstance } from 'antd'
import { useEffect, useMemo, useState } from 'react'
// import type { RadioChangeEvent } from 'antd'
import styles from './detail.module.less'
import { useApi } from '@/hooks'
// import { useApi } from '@/hooks'

function findPaths(root: any, targetLeafIds: string[]) {
  const paths: any[] = []
  const path: any[] = []

  const dfs = (node: any) => {
    // 如果当前节点为空，则直接返回
    if (!node) {
      return
    }

    // 如果当前节点是目标叶子节点，则记录当前路径
    if (targetLeafIds.includes(node.dataId)) {
      path.push({ type: node.dataType, title: node.title })
      paths.push([...path])
      path.pop()
      return
    }

    // 否则，继续遍历当前节点的子节点
    path.push({ type: node.dataType, title: node.title })
    for (let i = 0; i < node.children?.length; i++) {
      dfs(node.children[i])
    }
    path.pop()
  }

  dfs(root)

  return paths
}

const DetailModel: React.FC<{
  form?: FormInstance
  showModal: boolean
  onClose?: VoidFunction
  projectId?: number
  programId?: number
  programName?: string
  deviceIds?: string[]
}> = ({ form, showModal, onClose, projectId, deviceIds, programId, programName }) => {
  const [dateChoose, setDateChoose] = useState<string>('day')
  const [dataSource, setDataSource] = useState<any[]>([])

  const { useFloorDeviceTree } = useApi('Common')
  const { getFloorDeviceTree, deviceTree, loading } = useFloorDeviceTree()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getFloorDeviceTree({
      projectId,
      productCategory: 'public_service',
      subCategory: 'information_delivery',
    })
  }, [getFloorDeviceTree, projectId])

  useEffect(() => {
    if (deviceTree.length && deviceIds?.length) {
      const paths = findPaths(deviceTree[0], deviceIds)
      console.log(deviceTree, paths)
      if (!paths.length) return
      const data: any[] = []
      paths.forEach((item) => {
        let obj: any = {}
        item.forEach((o: any) => {
          obj[o.type] = o.title
        })
        data.push(obj)
        obj = {}
      })
      console.log(data)
      setDataSource(data.map((item, index) => ({ ...item, key: index })))
    } else {
      setDataSource([])
    }
  }, [deviceIds, deviceTree])

  useEffect(() => {
    if (showModal) {
      setDateChoose(form?.getFieldValue('dateChoose'))
    }
  }, [form, showModal])

  const columns = useMemo(() => {
    return [
      {
        key: 'build',
        title: '楼栋',
      },
      {
        key: 'floor',
        title: '楼层',
      },
      {
        key: 'device',
        title: '设备名称',
      },
      {
        key: 'programName',
        title: '媒体名称',
        render: () => programName,
      },
      {
        key: 'programId',
        title: '媒体ID',
        render: () => programId,
      },
    ]
  }, [programId, programName])

  return (
    <Drawer open={showModal} title="返回" width={930} onClose={onClose}>
      <SubTitle style={{ marginBottom: 30, marginTop: 32 }}>查看计划</SubTitle>
      <Form
        form={form}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
        className={styles['detail-form']}
        width={772}
        style={{ margin: 'auto' }}
      >
        <Form.Item name={['projectName']} label={'项目名称'}>
          <Text />
        </Form.Item>
        <Form.Item name={['planName']} label={'计划名称'}>
          <Text />
        </Form.Item>
        <Form.Item name={['remarks']} label={'计划描述'}>
          <Text />
        </Form.Item>
        <Form.Item name={['dateChooseName']} label={'计划执行方案'}>
          <Text />
        </Form.Item>
        <Form.List name="strategyContent" initialValue={[{}]}>
          {(fields) => {
            return (
              <>
                {fields.map(({ key, name }, index) => (
                  <Form.Item
                    key={key}
                    colon={false}
                    labelCol={{ span: 1 }}
                    wrapperCol={{ span: 23 }}
                    label={<span style={{ opacity: 0 }}>方案</span>}
                  >
                    <div className={styles['content-box']}>
                      <h3 className={styles.title}>
                        方案{dateChoose === 'custom' ? index + 1 : ''}
                      </h3>
                      <div className={styles.content}>
                        {dateChoose === 'week' && (
                          <Form.Item
                            name={[name, 'chooseData1']}
                            label="日期"
                            labelCol={{ span: 3 }}
                            wrapperCol={{ span: 21 }}
                          >
                            <Text />
                          </Form.Item>
                        )}
                        {dateChoose === 'custom' && (
                          <Form.Item
                            name={[name, 'chooseData2']}
                            label="日期"
                            labelCol={{ span: 3 }}
                            wrapperCol={{ span: 21 }}
                          >
                            <Text />
                          </Form.Item>
                        )}
                        <Form.List name={[name, 'params']} initialValue={[{}]}>
                          {(_fields) => {
                            if (!_fields?.length) {
                              return <Empty />
                            }
                            return (
                              <>
                                {_fields.map((item, idx) => (
                                  <Form.Item
                                    key={item.key}
                                    name={[item.name, 'param']}
                                    label={`条件${idx + 1}`}
                                    labelCol={{ span: 3 }}
                                    wrapperCol={{ span: 21 }}
                                  >
                                    <Text />
                                  </Form.Item>
                                ))}
                              </>
                            )
                          }}
                        </Form.List>
                      </div>
                    </div>
                  </Form.Item>
                ))}
              </>
            )
          }}
        </Form.List>
        <label className={styles.label}>发布内容</label>
        <Form.Item
          labelCol={{ span: 1 }}
          wrapperCol={{ span: 23 }}
          label={<span style={{ opacity: 0 }}>发布内容</span>}
          colon={false}
        >
          <Table order columns={columns} dataSource={dataSource} pagination={false} loading={loading}/>
        </Form.Item>
      </Form>
    </Drawer>
  )
}

export default DetailModel
