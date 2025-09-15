/*
 * @Author: linqibin
 * @Date: 2024-06-06 11:02:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 17:32:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const SUB_TO_CATEGORY_MAP = new Map([
  ['power_transformation_distribution', 'smart_building_control'],
  ['water_supply_drainage', 'smart_building_control'],
  ['air_conditioner', 'smart_building_control'],
  ['air_conditioning_terminal', 'smart_building_control'],
  ['solar_water_heater', 'smart_building_control'],
  ['water_intelligent_irrigation', 'smart_building_control'],
  ['environmental_monitoring', 'environment_monitoring'],
  ['machine_dynamic_system', 'machine_room_dynamic'],
  ['photovoltaic', 'energy_consu'],
  ['charging_station', 'energy_consu'],
  ['fire_fighting', 'smart_fire_protection'],
])

export const WITH_TYPE_TREE_SET = new Set([
  'power_transformation_distribution',
  'water_supply_drainage',
  'air_conditioner',
  'air_conditioning_terminal',
  'environmental_monitoring',
  'machine_dynamic_system',
])
