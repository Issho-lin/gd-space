/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 10:10:52
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import styles from './index.module.less'
import Layout from '@/layouts/withCard'
import { Back, Loading } from '@/components'
import { useNavigate, useParams } from 'react-router-dom'
import BtnGroup from './btnGroup'
import DescriptionCard from './descriptions'
import TaskTimeLine from './taskTimeline'
import { DefaultValuesContext } from '../operate'
import { useContext } from 'react'
interface IProps {
  defaultValues?: any
  loading?: boolean
}
const TaskDetail: React.FC<IProps> = ({ defaultValues, loading }) => {
  const { active } = useContext(DefaultValuesContext)
  const { operate } = useParams<{ operate: string }>()
  const navigate = useNavigate()
  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-detail']}
    >
      <div className={styles.left}>
        <div className={styles.tool}>
          <Back
            dir="rtl"
            text="核查任务"
            onBack={() => navigate(`/facilities/quality/check?active=${active}`)}
          />
          {`${operate}` === '2' && (
            <BtnGroup
              rectificationPermission={defaultValues?.rectificationPermission}
              taskStatus={defaultValues?.taskStatus}
              taskId={defaultValues?.id}
              checkObjectId={defaultValues?.checkObjectId}
              checkObjectName={defaultValues?.checkObjectName}
              rectificationEndTime={defaultValues?.rectificationEndTime}
              followUp={defaultValues?.rectificationFollowUp}
              followUpName={defaultValues?.rectificationFollowUpName}
            />
          )}
        </div>
        <div className={styles['detail-list']}>
          <DescriptionCard defaultValues={defaultValues} />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>任务轨迹</div>
        <div className={styles['approval-time-line']}>
          <TaskTimeLine
            list={defaultValues?.checkTaskTrajectoryList}
            imagePath={defaultValues?.imagePath}
            checkObjectId={defaultValues?.checkObjectId}
          />
        </div>
      </div>
      <Loading show={loading}/>
    </Layout>
  )
}
export default TaskDetail
