/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-09 14:57:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@/hooks'
import ProjectSelect from '@/pages/building/monitor/project'
import { useCallback, useEffect, useState } from 'react'
import cx from 'classnames'
import styles from './area.module.less'

interface IProps {
  onProject?: (v: number) => void
  onChange?: (v?: string) => void
}

const AreaList: React.FC<IProps> = ({ onProject, onChange }) => {
  const { useProjectAreaList } = useApi('ProjectArea')
  const { getProjectAreaList, projectAreaList } = useProjectAreaList()

  const [projectId, setProjectId] = useState<number>()

  const onChangeProject = useCallback((opt: OptionsType) => {
    setProjectId(opt.value)
  }, [])

  useEffect(() => {
    if (projectId) {
      onProject?.(projectId)
    }
  }, [onProject, projectId])

  useEffect(() => {
    if (projectId) {
      getProjectAreaList({ projectId })
    }
  }, [getProjectAreaList, projectId])

  const [areaCode, setAreaCode] = useState<string>()

  useEffect(() => {
    if (projectAreaList.length) {
      setAreaCode(projectAreaList[0].areaCode)
      onChange?.(projectAreaList[0].areaCode)
    }
  }, [onChange, projectAreaList])

  const onChangeArea = (code: string) => {
    setAreaCode(code)
    onChange?.(code)
  }

  return (
    <>
      <ProjectSelect onChange={onChangeProject} isEdit={false} />
      <ul className={styles.list}>
        {projectAreaList.map((item) => (
          <li
            key={item.areaCode}
            onClick={() => onChangeArea(item.areaCode)}
            className={cx(styles.list_item, { [styles.active]: areaCode === item.areaCode })}
          >
            {item.areaName}
          </li>
        ))}
      </ul>
    </>
  )
}
export default AreaList
