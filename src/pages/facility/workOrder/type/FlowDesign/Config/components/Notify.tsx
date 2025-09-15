/*
 * @Author: linqibin
 * @Date: 2023-07-14 11:30:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 16:54:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button } from '@/components'
import { Card, Drawer, Row, Space, Switch, Tag } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import Label from './Label'
// import MessageTemplate from './Message'
import UserSelect from './User'
import type { CheckedList } from './User'
import { useLocation } from '@/hooks'

interface IP {
  visible: boolean
  onClose?: () => void
  onOk?: (data?: any) => void
  defaultData?: any
}

const Notify: React.FC<IP> = ({ visible, onClose, onOk, defaultData }) => {
  const {
    query: { projectId },
  } = useLocation<{ projectId: number }>()

  const [showPersonSelect, setShowPersonSelect] = useState(false)
  const [msgType, setMsgType] = useState<number>()

  const [actNotifyConfigList, setActNotifyConfigList] = useState<any[]>([
    {
      msgType: 1,
      isOpen: false,
      actNotifyReceiverList: [],
    },
    {
      msgType: 2,
      isOpen: false,
      actNotifyReceiverList: [],
    },
    {
      msgType: 4,
      isOpen: false,
      actNotifyReceiverList: [],
    },
  ])

  const onSelectPerson = (type: number) => {
    setMsgType(type)
    setShowPersonSelect(true)
  }

  const onSubmitPerson = (data: CheckedList[]) => {
    setShowPersonSelect(false)
    setActNotifyConfigList((pre) => {
      return pre.map((item) => {
        if (item.msgType === msgType) {
          return {
            ...item,
            actNotifyReceiverList: data,
          }
        }
        return item
      })
    })
  }

  const onDeletePerson = (key: string, type: number) => {
    setActNotifyConfigList((pre) => {
      return pre.map((item) => {
        if (item.msgType === type) {
          return {
            ...item,
            actNotifyReceiverList: item.actNotifyReceiverList?.filter(
              (act: any) => act.key !== key,
            ),
          }
        }
        return item
      })
    })
  }

  const onSave = () => {
    onOk?.(actNotifyConfigList)
  }

  useEffect(() => {
    if (visible && defaultData) {
      console.log(defaultData)
      setActNotifyConfigList((pre) => {
        return pre.map((item) => {
          const cur = defaultData.find((d: any) => d.msgType === item.msgType)
          if (cur) {
            return cur
          }
          return item
        })
      })
    }
  }, [defaultData, visible])

  useEffect(() => {
    if (!visible) {
      setActNotifyConfigList([
        {
          msgType: 1,
          isOpen: false,
          actNotifyReceiverList: [],
        },
        {
          msgType: 2,
          isOpen: false,
          actNotifyReceiverList: [],
        },
        {
          msgType: 4,
          isOpen: false,
          actNotifyReceiverList: [],
        },
      ])
    }
  }, [visible])

  const isOpen = useMemo(() => {
    const map = new Map()
    actNotifyConfigList.forEach((item) => {
      map.set(item.msgType, item.isOpen)
    })
    return map
  }, [actNotifyConfigList])

  const personMap = useMemo(() => {
    const map = new Map()
    actNotifyConfigList.forEach((item) => {
      map.set(item.msgType, item.actNotifyReceiverList)
    })
    return map
  }, [actNotifyConfigList])

  const onSwitch = (type: number) => {
    setActNotifyConfigList((pre) => {
      return pre.map((item) => {
        if (item.msgType === type) {
          return {
            ...item,
            isOpen: !item.isOpen,
          }
        }
        return item
      })
    })
  }

  return (
    <Drawer
      width={600}
      zIndex={1000}
      visible={visible}
      onClose={onClose}
      title={
        <Row align="middle" justify="space-between">
          <span>编辑提醒</span>
          <Button type="primary" onClick={onSave}>
            保存
          </Button>
        </Row>
      }
    >
      <Row>
        <Space align="center">
          {/* 1 */}
          <Label>应用消息</Label>
          <Switch checked={isOpen.get(1)} onChange={() => onSwitch(1)} />
        </Space>
      </Row>
      <Card bordered style={{ marginTop: 20, marginBottom: 20 }}>
        <Row>
          <Space>
            <span>附加提醒人</span>
            <a onClick={() => onSelectPerson(1)}>添加</a>
          </Space>
        </Row>
        <Row style={{ marginTop: 10 }}>
          {personMap.get(1)?.map((item: any) => (
            <Tag
              key={item.key}
              style={{ marginTop: 4 }}
              closable
              onClose={() => onDeletePerson(item.key, 1)}
            >
              {item.name}
            </Tag>
          ))}
        </Row>
        {/* <Row style={{ marginTop: 30 }}>
          <Space>
            <span>消息内容</span>
            <a onClick={() => setShowMsgTemplate(true)}>选择</a>
          </Space>
        </Row>
        {!!msgTemplate && (
          <Card
            bordered={false}
            bodyStyle={{
              textAlign: 'left',
              backgroundColor: '#f3f8ff',
              fontWeight: 550,
              marginTop: 10,
            }}
          >
            {msgTemplate}
          </Card>
        )} */}
      </Card>
      <Row>
        <Space align="center">
          {/* 2 */}
          <Label>短信推送</Label>
          <Switch checked={isOpen.get(2)} onChange={() => onSwitch(2)} />
        </Space>
      </Row>
      <Card bordered style={{ marginTop: 20, marginBottom: 20 }}>
        <Row>
          <Space>
            <span>附加提醒人</span>
            <a onClick={() => onSelectPerson(2)}>添加</a>
          </Space>
        </Row>
        <Row style={{ marginTop: 10 }}>
          {personMap.get(2)?.map((item: any) => (
            <Tag
              key={item.key}
              style={{ marginTop: 4 }}
              closable
              onClose={() => onDeletePerson(item.key, 2)}
            >
              {item.name}
            </Tag>
          ))}
        </Row>
      </Card>
      <Row>
        <Space align="center">
          {/* 4 */}
          <Label>站内消息</Label>
          <Switch checked={isOpen.get(4)} onChange={() => onSwitch(4)} />
        </Space>
      </Row>
      <Card bordered style={{ marginTop: 20, marginBottom: 20 }}>
        <Row>
          <Space>
            <span>附加提醒人</span>
            <a onClick={() => onSelectPerson(4)}>添加</a>
          </Space>
        </Row>
        <Row style={{ marginTop: 10 }}>
          {personMap.get(4)?.map((item: any) => (
            <Tag
              key={item.key}
              style={{ marginTop: 4 }}
              closable
              onClose={() => onDeletePerson(item.key, 4)}
            >
              {item.name}
            </Tag>
          ))}
        </Row>
      </Card>
      <UserSelect
        projectId={projectId}
        forceRender={false}
        visible={showPersonSelect}
        onCancel={() => setShowPersonSelect(false)}
        selectedList={personMap.get(msgType)}
        onSubmit={onSubmitPerson}
      />
      {/* <MessageTemplate
        visible={showMsgTemplate}
        onCancel={() => setShowMsgTemplate(false)}
        onOk={onSubmitMsgTmp}
        defaultValue={defaultData?.msgTemplateId}
      /> */}
    </Drawer>
  )
}
export default Notify
