/*
 * @Author: liuyue
 * @Date: 2022-06-06 19:08:44
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-21 17:04:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const errorLogcolumns = [
  {
    key: 'eventTime',
    title: '时间',
    ellipsis: true,
  },
  {
    key: 'orgName',
    title: '机构',
    ellipsis: true,
  },
  {
    key: 'projectName',
    title: '项目',
    ellipsis: true,
  },

  {
    key: 'eventDesc',
    title: '异常内容',
    ellipsis: true,
  },
  {
    key: 'eventStatus',
    title: '处理情况',
    ellipsis: true,
    render: (text: number) => {
      return (
        <span style={{ color: text === 0 ? 'rgba(240, 75, 37, 1)' : '#fff' }}>
          {text === 0 ? '未处理' : '已处理'}
        </span>
      )
    },
  },
]

export const errorLogList = [
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 0,
    id: 1,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 1,
    id: 2,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 0,
    id: 3,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 1,
    id: 4,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 0,
    id: 5,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 1,
    id: 6,
  },
  {
    createTime: '05/12 12:00:06',
    orgName: '深圳分公司',
    projectName: '金海湾花园',
    eventDesc: '9号西北角，出现黑名单人员',
    eventStatus: 0,
    id: 7,
  },
]
