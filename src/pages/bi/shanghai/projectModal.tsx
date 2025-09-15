/*
 * @Author: linqibin
 * @Date: 2025-01-21 09:23:51
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-21 09:31:55
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@components'
import styles from './projectModal.module.less'
import { useNavigate } from 'react-router-dom'
import type { ResPojectInfo } from '@/api/setting/platform/project'
import { useEffect, useMemo } from 'react'

interface IProps {
  data?: ResPojectInfo
}

const ProjectModal: React.FC<IProps> = ({ data }) => {
  const navigate = useNavigate()
  const onMonitor = () => {
    navigate(`/bi/shwy-center/screen?orgId=${data?.orgId}&projectId=${data?.projectId}&full=1`)
  }
  const onPicture = () => {
    navigate(`/bi/shwy-center/picture?orgId=${data?.orgId}&projectId=${data?.projectId}&full=1`)
  }
  const items = useMemo(() => {
    if (!data?.remarks) {
      return []
    }
    return data.remarks
      .replaceAll('\n', '')
      .replaceAll('\r', '')
      .split(';')
      .filter((item) => !!item && item.includes('：'))
      .map((item) => {
        const [label, value] = item.split('：')
        return { label, value }
      })
  }, [data?.remarks])

  useEffect(() => {
    console.log(items)
  }, [items])

  return (
    <div className={styles['project_modal']}>
      <div className={styles.name}>{data?.projectName}</div>
      <div className={styles.address}>
        <Icon name="address" className={styles.address_icon} color="#389BFF" size={16} />
        <div className={styles.address_info}>
          {data?.regionInfo ?? ''}
          {data?.street ?? ''}
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.info}>
        {items.map((item, index) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className={styles.info_item}>
              <span className={styles.label}>
                {item.label.split('').map((o, i) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <i key={i}>{o}</i>
                ))}
              </span>
              ：<span className={styles.value}>{item.value}</span>
            </div>
          )
        })}
      </div>
      <div className={styles.button_group}>
        <a className={styles.button} onClick={onMonitor}>
          <Icon name="video_monitoring" color="#ffffff" size={16} />
          <span className={styles.button_text}>监控</span>
        </a>
        <a className={styles.button} onClick={onPicture}>
          <Icon name="photo" color="#ffffff" size={16} />
          <span className={styles.button_text}>照片</span>
        </a>
      </div>
    </div>
  )
}
export default ProjectModal
