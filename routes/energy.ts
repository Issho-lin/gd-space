/*
 * @Author: linqibin
 * @Date: 2024-04-29 11:52:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-31 09:05:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: '/energyManage/config',
    component: 'energy/config/index',
  },
  {
    path: '/energyManage/config/form',
    component: 'energy/config/formCfg/index',
  },
  {
    path: '/energyManage/config/field',
    component: 'energy/config/fieldCfg/index',
  },
  {
    path: '/energyManage/graphEdit',
    component: 'energy/templateManager/template/edit/graph',
  },
  {
    path: '/energyManage/template',
    component: 'energy/templateManager/template/index',
  },
  {
    path: '/energyManage/template/draft',
    component: 'energy/templateManager/template/draft',
  },
  {
    path: '/energyManage/template/:id',
    component: 'energy/templateManager/template/edit/index',
  },
  {
    path: '/energyManage/model',
    component: 'energy/templateManager/model/index',
  },
  {
    path: '/energyManage/model/draft',
    component: 'energy/templateManager/model/draft',
  },
  {
    path: '/energyManage/model/:id',
    component: 'energy/templateManager/model/edit/index',
  },
  {
    path: '/energyManage/quota-plan',
    component: 'energy/quota/plan/index',
  },
  {
    path: '/energyManage/quota-plan/:operate',
    component: 'energy/quota/plan/operate',
  },
  {
    path: '/energyManage/quota-monitor',
    component: 'energy/quota/monitor/index',
  },
  {
    path: '/energyManage/quota-monitor/:id',
    component: 'energy/quota/monitor/detail',
  },
  {
    path: '/energyManage/quota-approver',
    component: 'energy/quota/approver/index',
  },
  {
    path: '/energyManage/holiday-setting',
    component: 'energy/holiday/index',
  },
  {
    path: '/energyManage/approval',
    component: 'energy/approval/index',
  },
  {
    path: '/energyManage/approval/:id',
    component: 'energy/approval/detail',
  },
  {
    path: '/energyManage/model/grouping',
    component: 'energy/templateManager/model/group/grouping',
  },
  {
    path: '/energyManage/model/authorize',
    component: 'energy/templateManager/model/auth/authorize',
  },
  {
    path: '/energyManage/statis',
    component: 'energy/statis/details/index',
  },
  {
    path: '/energyManage/report',
    component: 'energy/report/index',
  },
  {
    path: '/energyManage/report/exception',
    component: 'energy/report/exception/index',
  },
  {
    path: '/energyManage/report/exception/:id',
    component: 'energy/report/exception/form',
  },
  {
    path: '/energyManage/monitor/air/:subCategoryId',
    component: 'energy/monitor/index',
  },
  {
    path: '/energyManage/monitor/meter/:subCategoryId',
    component: 'energy/monitor/index',
  },
  {
    path: '/energyManage/monitor/air/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/energyManage/monitor/meter/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/energyManage/overview',
    component: 'energy/overview/index',
  },
  {
    path: '/energyManage/analyze/compare',
    component: 'energy/analyze/compare/index',
  },
  {
    path: '/energyManage/exception/diagnose-rule',
    component: 'energy/diagnose/rule/index',
  },
  {
    path: '/energyManage/exception/diagnose-rule/:type',
    component: 'energy/diagnose/rule/operate',
  },
  {
    path: '/energyManage/exception/list',
    component: 'energy/diagnose/exception/index',
  },
  {
    path: '/energyManage/exception/list/:id',
    component: 'energy/diagnose/exception/detail',
  },
  {
    path: '/energyManage/exception/work-order',
    component: 'energy/diagnose/workOrder/index',
  },
  {
    path: '/energyManage/exception/work-order/:id',
    component: 'energy/diagnose/workOrder/detail',
  },
  {
    path: '/energyManage/meter-reading/plan',
    component: 'energy/meterReading/plan/index',
  },
  {
    path: '/energyManage/meter-reading/record',
    component: 'energy/meterReading/record/index',
  },
  {
    path: '/energyManage/meter-reading/overview',
    component: 'energy/meterReading/overview/index',
  },
  {
    path: '/energyManage/meter-reading/config',
    component: 'energy/meterReading/config/index',
  },
  {
    path: '/energyManage/statis/charge-electricity',
    component: 'energy/statis/charge/electricity',
  },
  {
    path: '/energyManage/statis/charge-water',
    component: 'energy/statis/charge/water',
  },
  {
    path: '/energyManage/statis/quality-electricity',
    component: 'energy/statis/quality/electricity',
  },
  {
    path: '/energyManage/statis/quality-water',
    component: 'energy/statis/quality/water',
  },
  {
    path: '/energyManage/analyze/trend',
    component: 'energy/analyze/trend/index',
  },
]
