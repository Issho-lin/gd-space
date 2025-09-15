export const _columns = [
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceCode',
    title: 'IoT设备ID',
    ellipsis: true,
  },
  {
    key: 'productCode',
    title: '产品编码',
    ellipsis: true,
  },
  {
    key: 'productName',
    title: '设备所属产品',
    ellipsis: true,
  },
  {
    key: 'categoryName',
    title: '设备类型',
    ellipsis: true,
    render: (_v: string, record: any) => {
      if (record.categoryName && record.subCategoryName) {
        return record.categoryName + '/' + record.subCategoryName
      } else if (record.categoryName) {
        return record.categoryName
      } else if (record.subCategoryName) {
        return record.subCategoryName
      }
      return '--'
    },
  },
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
  },
  {
    key: 'deviceStatusDes',
    title: '状态',
  },
]
