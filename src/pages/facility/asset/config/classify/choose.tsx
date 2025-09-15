/*
 * @Author: linqibin
 * @Date: 2023-06-06 14:23:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:32:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal } from '@/components'
import { Radio, Row } from 'antd'
import { useEffect, useState } from 'react'
import DefaultFieldList from './defaultField'
import CustomFieldList from './customField'
import styles from './choose.module.less'
import type { ResFields } from '@/api/facility/asset/classify'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (value: number[]) => void
  selectedList?: ResFields[]
  classificationId?: number
  fieldTypeList?: OptionsType[]
  confirmLoading?: boolean
}

const options = [
  {
    value: 1,
    label: '默认',
  },
  {
    value: 2,
    label: '自定义',
  },
]

const ChooseForm: React.FC<IP> = ({
  visible,
  onCancel,
  onSubmit,
  selectedList,
  classificationId,
  fieldTypeList,
  confirmLoading
}) => {
  const [type, setType] = useState(1)

  const [defaultKeys, setDefaultKeys] = useState<number[]>([])
  const [customKeys, setCustomKeys] = useState<number[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setDefaultKeys(selectedList.filter((item) => item.isCustom === 0).map((item) => item.id))
    setCustomKeys(selectedList.filter((item) => item.isCustom === 1).map((item) => item.id))
  }, [selectedList])

  return (
    <Modal
      open={visible}
      title="选用"
      width={960}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      onOk={() => onSubmit?.([...defaultKeys, ...customKeys])}
    >
      <Row align="middle" style={{ marginBottom: 16 }}>
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          options={options}
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <p className={styles.desc}>说明：在一级分类中配置字段后，此下级分类都会生效</p>
      </Row>
      <DefaultFieldList
        value={defaultKeys}
        onChange={setDefaultKeys}
        show={type === 1}
        classificationId={classificationId}
        visible={visible}
      />
      <CustomFieldList
        value={customKeys}
        onChange={setCustomKeys}
        show={type === 2}
        classificationId={classificationId}
        visible={visible}
        fieldTypeList={fieldTypeList}
      />
    </Modal>
  )
}
export default ChooseForm
