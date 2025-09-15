/*
 * @Author: linqibin
 * @Date: 2023-08-16 17:08:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 11:42:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import MainWithCard from '@/layouts/withCard'
import styles from './index.module.less'
import { Button, ButtonSeries, Icon, SubTitle } from '@/components'
import { Card, Tag } from 'antd'
import { useEffect, useState } from 'react'
import type { CheckedList } from '@/pages/facility/components/PersonSelect'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import { useApi } from '@/hooks'

enum PersonType {
  'DEVICE_READER' = 'DEVICE_READER',
  'DEVICE_MAINTAINER' = 'DEVICE_MAINTAINER',
  'REPAIR_READER' = 'REPAIR_READER',
  'REPAIR_AUTHOR' = 'REPAIR_AUTHOR',
  'REPAIR_MAINTAINER' = 'REPAIR_MAINTAINER',
}

const KnowledgeBaseConfig: React.FC = () => {
  const {
    KnowledgeBaseConfig: { useSetKnowledgeBaseConfigApi },
  } = useApi('Facility')
  const { getKnowledgeConfig, knowledgeConfig, saveKnowledgeConfig } =
    useSetKnowledgeBaseConfigApi()

  const [showPerson, setShowPerson] = useState(false)

  const [selectedPerson, setSelectedPerson] = useState<CheckedList[]>([])

  const [deviceReader, setDeviceReader] = useState<CheckedList[]>([])
  const [deviceMaintainer, setDeviceMaintainer] = useState<CheckedList[]>([])
  const [repairReader, setRepairReader] = useState<CheckedList[]>([])
  const [repairAuthor, setRepairAuthor] = useState<CheckedList[]>([])
  const [repairMaintainer, setRepairMaintainer] = useState<CheckedList[]>([])

  const [personType, setPersonType] = useState<`${PersonType}`>('DEVICE_READER')

  const [isEdit, setIsEdit] = useState(false)

  useEffect(() => {
    getKnowledgeConfig()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!knowledgeConfig?.length) {
      return
    }
    setDeviceReader(
      knowledgeConfig
        .filter((item) => item.repoType === 'DEVICE' && item.role === 'reader')
        .map((item) => ({
          key: `${item.userType === 1 ? 'role' : 'employee'}_${item.id}`,
          id: item.userId,
          name: item.userName,
          _id: item.id,
          type: item.userType === 1 ? 'role' : 'employee',
        })),
    )
    setDeviceMaintainer(
      knowledgeConfig
        .filter((item) => item.repoType === 'DEVICE' && item.role === 'operation')
        .map((item) => ({
          key: `${item.userType === 1 ? 'role' : 'employee'}_${item.id}`,
          id: item.userId,
          name: item.userName,
          _id: item.id,
          type: item.userType === 1 ? 'role' : 'employee',
        })),
    )
    setRepairReader(
      knowledgeConfig
        .filter((item) => item.repoType === 'REPAIR' && item.role === 'reader')
        .map((item) => ({
          key: `${item.userType === 1 ? 'role' : 'employee'}_${item.id}`,
          id: item.userId,
          name: item.userName,
          _id: item.id,
          type: item.userType === 1 ? 'role' : 'employee',
        })),
    )
    setRepairMaintainer(
      knowledgeConfig
        .filter((item) => item.repoType === 'REPAIR' && item.role === 'operation')
        .map((item) => ({
          key: `${item.userType === 1 ? 'role' : 'employee'}_${item.id}`,
          id: item.userId,
          name: item.userName,
          _id: item.id,
          type: item.userType === 1 ? 'role' : 'employee',
        })),
    )
    setRepairAuthor(
      knowledgeConfig
        .filter((item) => item.repoType === 'REPAIR' && item.role === 'author')
        .map((item) => ({
          key: `${item.userType === 1 ? 'role' : 'employee'}_${item.id}`,
          id: item.userId,
          name: item.userName,
          _id: item.id,
          type: item.userType === 1 ? 'role' : 'employee',
        })),
    )
  }, [knowledgeConfig])

  const onSelect = (type: `${PersonType}`) => {
    setShowPerson(true)
    setPersonType(type)
    switch (type) {
      case 'DEVICE_READER':
        setSelectedPerson(deviceReader)
        break
      case 'DEVICE_MAINTAINER':
        setSelectedPerson(deviceMaintainer)
        break
      case 'REPAIR_READER':
        setSelectedPerson(repairReader)
        break
      case 'REPAIR_AUTHOR':
        setSelectedPerson(repairAuthor)
        break
      case 'REPAIR_MAINTAINER':
        setSelectedPerson(repairMaintainer)
        break
      default:
        break
    }
  }

  const onDeletePerson = (key: string, type: `${PersonType}`) => {
    switch (type) {
      case 'DEVICE_READER':
        setDeviceReader((prev) => prev.filter((item) => item.key !== key))
        break
      case 'DEVICE_MAINTAINER':
        setDeviceMaintainer((prev) => prev.filter((item) => item.key !== key))
        break
      case 'REPAIR_READER':
        setRepairReader((prev) => prev.filter((item) => item.key !== key))
        break
      case 'REPAIR_AUTHOR':
        setRepairAuthor((prev) => prev.filter((item) => item.key !== key))
        break
      case 'REPAIR_MAINTAINER':
        setRepairMaintainer((prev) => prev.filter((item) => item.key !== key))
        break
      default:
        break
    }
  }

  const onSelectPeron = (value: CheckedList[]) => {
    setSelectedPerson(value)
    setShowPerson(false)
    switch (personType) {
      case 'DEVICE_READER':
        setDeviceReader(value)
        break
      case 'DEVICE_MAINTAINER':
        setDeviceMaintainer(value)
        break
      case 'REPAIR_READER':
        setRepairReader(value)
        break
      case 'REPAIR_AUTHOR':
        setRepairAuthor(value)
        break
      case 'REPAIR_MAINTAINER':
        setRepairMaintainer(value)
        break
      default:
        break
    }
  }

  const onSubmit = () => {
    const params = [
      ...deviceReader.map((item) => ({
        repoType: 'DEVICE',
        role: 'reader',
        userId: item.id,
        userName: item.name,
        userType: item.type === 'role' ? 1 : 0,
      })),
      ...deviceMaintainer.map((item) => ({
        repoType: 'DEVICE',
        role: 'operation',
        userId: item.id,
        userName: item.name,
        userType: item.type === 'role' ? 1 : 0,
      })),
      ...repairReader.map((item) => ({
        repoType: 'REPAIR',
        role: 'reader',
        userId: item.id,
        userName: item.name,
        userType: item.type === 'role' ? 1 : 0,
      })),
      ...repairMaintainer.map((item) => ({
        repoType: 'REPAIR',
        role: 'operation',
        userId: item.id,
        userName: item.name,
        userType: item.type === 'role' ? 1 : 0,
      })),
      ...repairAuthor.map((item) => ({
        repoType: 'REPAIR',
        role: 'author',
        userId: item.id,
        userName: item.name,
        userType: item.type === 'role' ? 1 : 0,
      })),
    ]
    console.log(params)
    saveKnowledgeConfig.run(params as any, () => {
      setIsEdit(false)
    })
  }

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <SubTitle>基础设置</SubTitle>
          {isEdit ? (
            <ButtonSeries>
              <Button type="primary" icon="submit" onClick={onSubmit} loading={saveKnowledgeConfig.loading}>
                保存
              </Button>
              <Button onClick={() => setIsEdit(false)}>取消</Button>
            </ButtonSeries>
          ) : (
            <Button type="primary" icon="edit" onClick={() => setIsEdit(true)}>
              编辑
            </Button>
          )}
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.content}>
        <h5>设备知识库用户授权</h5>
        <Card
          bordered
          type="inner"
          style={{ marginBottom: 20 }}
          title={
            <div className={styles.title}>
              知识库运维
              <span className={styles.desc}>
                可对文档进行新增、删除、编辑、查看详情操作；可对文档分类进行新增、编辑、删除、查看详情操作
              </span>
            </div>
          }
          extra={isEdit ? <a onClick={() => onSelect('DEVICE_MAINTAINER')}>选择</a> : null}
        >
          {deviceMaintainer.map((item) => (
            <Tag
              key={item.key}
              closable={isEdit}
              onClose={() => onDeletePerson(item.key, 'DEVICE_MAINTAINER')}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            >
              {item.name}
            </Tag>
          ))}
        </Card>
        <Card
          bordered
          type="inner"
          title={
            <div className={styles.title}>
              知识库读者
              <span className={styles.desc}>
                可对文档进行查看操作；可对文档分类进行查看详情操作
              </span>
            </div>
          }
          extra={isEdit ? <a onClick={() => onSelect('DEVICE_READER')}>选择</a> : null}
        >
          {deviceReader.map((item) => (
            <Tag
              key={item.key}
              closable={isEdit}
              onClose={() => onDeletePerson(item.key, 'DEVICE_READER')}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            >
              {item.name}
            </Tag>
          ))}
        </Card>
        <h5>维修知识库用户授权</h5>
        <Card
          bordered
          type="inner"
          style={{ marginBottom: 20 }}
          title={
            <div className={styles.title}>
              知识库运维
              <span className={styles.desc}>
                可对文档进行新增、删除、编辑、查看详情操作；可对文档分类进行新增、编辑、删除、查看详情操作
              </span>
            </div>
          }
          extra={isEdit ? <a onClick={() => onSelect('REPAIR_MAINTAINER')}>选择</a> : null}
        >
          {repairMaintainer.map((item) => (
            <Tag
              key={item.key}
              closable={isEdit}
              onClose={() => onDeletePerson(item.key, 'REPAIR_MAINTAINER')}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            >
              {item.name}
            </Tag>
          ))}
        </Card>
        <Card
          bordered
          type="inner"
          style={{ marginBottom: 20 }}
          title={
            <div className={styles.title}>
              知识库作者
              <span className={styles.desc}>
                可对文档进行新增、查看详情操作；可对文档分类进行查看详情操作
              </span>
            </div>
          }
          extra={isEdit ? <a onClick={() => onSelect('REPAIR_AUTHOR')}>选择</a> : null}
        >
          {repairAuthor.map((item) => (
            <Tag
              key={item.key}
              closable={isEdit}
              onClose={() => onDeletePerson(item.key, 'REPAIR_AUTHOR')}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            >
              {item.name}
            </Tag>
          ))}
        </Card>
        <Card
          bordered
          type="inner"
          style={{ marginBottom: 20 }}
          title={
            <div className={styles.title}>
              知识库读者
              <span className={styles.desc}>
                可对文档进行查看操作；可对文档分类进行查看详情操作
              </span>
            </div>
          }
          extra={isEdit ? <a onClick={() => onSelect('REPAIR_READER')}>选择</a> : null}
        >
          {repairReader.map((item) => (
            <Tag
              key={item.key}
              closable={isEdit}
              onClose={() => onDeletePerson(item.key, 'REPAIR_READER')}
              icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            >
              {item.name}
            </Tag>
          ))}
        </Card>
      </div>
      <PersonSelect
        forceRender={false}
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onSelectPeron}
        selectedList={selectedPerson}
        userIdFileName="userId"
      />
    </MainWithCard>
  )
}
export default KnowledgeBaseConfig
