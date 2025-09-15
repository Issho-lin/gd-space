/*
 * @Author: linqibin
 * @Date: 2024-09-23 10:01:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-03 15:42:01
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: 'zone/enterprise-manage',
    component: 'zone/enterprise/index',
  },
  {
    path: 'zone/enterprise-manage/:id',
    component: 'zone/enterprise/admin/index',
  },
  {
    path: 'zone/employee-manage',
    component: 'zone/employee/index',
  },
  {
    path: 'zone/map-manage',
    component: 'zone/map/index',
  },
  {
    path: 'zone/menu-auth',
    component: 'zone/menu/index',
  },
  {
    path: 'zone/visitor-appointment',
    component: 'zone/visitor/index',
  },
  {
    path: 'zone/visitor-appointment/:id',
    component: 'zone/visitor/record/index',
  },
  {
    path: 'zone/stadium-category',
    component: 'zone/stadium/category/index',
  },
  {
    path: 'zone/stadium-manage',
    component: 'zone/stadium/manage/index',
  },
  {
    path: 'zone/stadium-manage/:operate',
    component: 'zone/stadium/manage/operate',
  },
  {
    path: 'zone/price-calendar',
    component: 'zone/stadium/price/index',
  },
  {
    path: 'zone/stadium-order',
    component: 'zone/stadium/order/index',
  },
  {
    path: 'zone/stadium-order/:orderId',
    component: 'zone/stadium/order/detail',
  },
  {
    path: 'zone/meeting-room-manage',
    component: 'zone/meetingRoom/manage/index',
  },
  {
    path: 'zone/meeting-room-manage/:operate',
    component: 'zone/meetingRoom/manage/operate',
  },
  {
    path: 'zone/meeting-room-record',
    component: 'zone/meetingRoom/record/index',
  },
  {
    path: 'zone/activity',
    component: 'zone/activity/index',
  },
  {
    path: 'zone/activity/applicants/:id',
    component: 'zone/activity/applicants/index',
  },
  {
    path: 'zone/activity/actual/:id',
    component: 'zone/activity/actual/index',
  },
  {
    path: 'zone/activity/:type',
    component: 'zone/activity/subview',
  },
  {
    path: 'zone/basic',
    component: 'zone/basic/index',
  },
  {
    path: 'zone/subscribe',
    component: 'zone/subscribe/index',
  },
]
