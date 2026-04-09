import request from './request';
import { Category } from './category';

export interface Question {
  questionId: string;
  type: string;
  categoryId: string;
  title: string;
  options: string;
  answer: string;
  analysis: string;
  createTime: string;
  category?: Category;
}

/**
 * 获取题目列表（分页）
 */
export const getQuestionList = (params?: { pageNum?: number; pageSize?: number; title?: string; type?: string; categoryId?: string }) => {
  return request.get<any, { rows: Question[]; count: number }>('/api/question/list', { params });
};

/**
 * 获取题目详情
 */
export const getQuestionDetail = (id: string) => {
  return request.get<any, Question>(`/api/question/${id}`);
};

/**
 * 随机获取题目
 */
export const getRandomQuestions = (params: { categoryId?: string; type?: string; count?: number }) => {
  return request.get<any, Question[]>('/api/question/random', { params });
};
