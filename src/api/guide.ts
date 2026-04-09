import request from './request';

export interface Guide {
  guideId: string;
  type: string;
  title: string;
  content: string;
  summary: string;
  tips: string;
  createTime: string;
}

/**
 * 获取学习指南列表（分页）
 */
export const getGuideList = (params?: { pageNum?: number; pageSize?: number; title?: string; type?: string }) => {
  return request.get<any, { rows: Guide[]; count: number }>('/api/guide/list', { params });
};

/**
 * 获取学习指南详情
 */
export const getGuideDetail = (id: string) => {
  return request.get<any, Guide>(`/api/guide/${id}`);
};
