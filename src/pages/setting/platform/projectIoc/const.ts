import { generateMapToOptions } from '@/utils/tool'

export const IOC_TYPE_MAP = new Map([
  [1, '综合安防IOC大屏'],
  [2, '综合设备IOC大屏'],
])

export const IOC_TYPE_OPTIONS = generateMapToOptions(IOC_TYPE_MAP)
