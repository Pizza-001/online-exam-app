import request from './request';

export interface Category {
  categoryId: string;
  name: string;
  sortOrder: number;
  createTime: string;
}

/**
 * 获取题目分类列表
 */
export const getCategoryList = (params?: { name?: string }) => {
  return request.get<any, Category[]>('/api/category/list', { params });
};

/**
 * 获取题目分类详情
 */
export const getCategoryDetail = (id: string) => {
  return request.get<any, Category>(`/api/category/${id}`);
};
