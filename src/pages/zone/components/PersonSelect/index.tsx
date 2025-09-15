/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:14:56
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 11:27:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PersonSelectModal, { type CheckedList } from './modal'
import { Button, Icon } from '@/components'
import { useState } from 'react'
import { Row, Tag } from 'antd'
import styles from './index.module.less'

interface IProps {
  disabled?: boolean
  projectId?: number
  value?: CheckedList[]
  onChange?: (data: CheckedList[]) => void
  placeholder?: string
  isView?: boolean
  isEmployee?: boolean
}
const PersonSelect: React.FC<IProps> = ({
  disabled,
  projectId,
  value,
  onChange,
  placeholder = '选择人员',
  isView,
  isEmployee = false,
}) => {
  const [visible, setVisible] = useState(false)
  const onSubmit = (data: CheckedList[]) => {
    setVisible(false)
    onChange?.(data)
  }

  const onDeleteChange = (key: string) => {
    onChange?.(value?.filter((item) => item.key !== key) || [])
  }
  return (
    <div>
      <Button
        disabled={disabled}
        type="link"
        onClick={() => setVisible(true)}
        className={styles.btn}
      >
        {placeholder}
      </Button>
      <Row>
        {value?.map((item) => (
          <Tag
            key={item.id}
            icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            style={{ marginBottom: 6 }}
            closable={!isView}
            onClose={() => onDeleteChange(item.key)}
          >
            {item.name}
          </Tag>
        ))}
      </Row>
      <PersonSelectModal
        visible={visible}
        onCancel={() => setVisible(false)}
        forceRender={false}
        projectId={projectId}
        onChange={onSubmit}
        value={value}
        isEmployee={isEmployee}
      />
    </div>
  )
}
export default PersonSelect
