import { Button, Dropdown } from 'antd'
import styles from './expression.module.less'

import { Form } from '@components'
import { useCallback, useEffect, useState } from 'react'
import { EnergyGraph } from '@/api/energy'
import CreateExpression from './create-expression'
import { PlusOutlined } from '@ant-design/icons'

export enum ExpressionKey {
  OPERATOR = 'operator',
  SUBITEM = 'subitem',
  CUSTOM = 'custom',
}

export interface expressionItem {
  type: ExpressionKey
  val: string
}
interface ListIP {
  list: expressionItem[]
  treeList: EnergyGraph.ResGraphModelTreeData[]
  onChange: (type: string, k: number) => void
  onDelete: (k: number) => void
  children?: React.ReactNode
}
const List: React.FC<ListIP> = ({ list, onDelete, onChange, treeList, children }) => {
  const renderOperator = (str) => {
    const arr = str.split(',')
    return arr.length === 3 ? arr[1] : arr[0]
  }
  return (
    <div className={styles.container}>
      {list.map((i, k) => (
        <Dropdown
          menu={{ items: [{ key: '1', label: <a onClick={() => onDelete(k)}>删除</a> }] }}
          placement="bottom"
        >
          <Button style={{ marginRight: 20 }}>
            {i.type === ExpressionKey.SUBITEM
              ? treeList.find((v) => v.id === i.val)?.subItemName
              : i.type === ExpressionKey.OPERATOR
              ? renderOperator(i.val)
              : i.val}
          </Button>
        </Dropdown>
      ))}
      {children}
    </div>
  )
}

interface IP {
  treeList: EnergyGraph.ResGraphModelTreeData[]
  onChange: (val: expressionItem[]) => void
  initVal?: expressionItem[]
}
const ExpressionRule: React.FC<IP> = ({ treeList, onChange, initVal = [] }) => {
  const [expressionList, setExpressionList] = useState<expressionItem[]>([])

  useEffect(() => {
    setExpressionList(initVal)
  }, [initVal])
  useEffect(() => {
    onChange?.(expressionList)
  }, [expressionList])
  // create expression
  const [expressionForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [type, setType] = useState<string>()
  const [idx, setIdx] = useState<number>()
  const onCancel = () => {
    expressionForm.resetFields()
    setVisible(false)
    setIdx(undefined)
    setType(undefined)
  }
  const onFinish = useCallback(() => {
    const values = expressionForm.getFieldsValue()
    if (type === 'after' && idx !== undefined) {
      setExpressionList((p) => {
        p.splice(idx, 0, values)
        return [...p]
      })
    } else if (type === 'before' && idx !== undefined) {
      setExpressionList((p) => {
        p.splice(idx + 1, 0, values)
        return [...p]
      })
    } else {
      setExpressionList((p) => [...p, values])
    }
    onCancel()
  }, [type, idx])

  const onDelete = (k: number) => {
    setExpressionList((p) => {
      p.splice(k, 1)
      return [...p]
    })
    onCancel()
  }
  const onInsert = (type: string, k: number) => {
    setIdx(k)
    setType(type)
    setVisible(true)
  }

  return (
    <>
      <List list={expressionList} treeList={treeList} onDelete={onDelete} onChange={onInsert}>
        <Button type="dashed" icon={<PlusOutlined />} onClick={() => setVisible(true)}>
          新增表达式
        </Button>
      </List>
      <CreateExpression
        form={expressionForm}
        visible={visible}
        onCancel={onCancel}
        onFinish={onFinish}
        treeList={treeList}
      />
    </>
  )
}
export default ExpressionRule
