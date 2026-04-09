import request from './request';
import { Category } from './category';

export interface Exam {
  examId: string;
  title: string;
  categoryId: string;
  time: number;
  totalScore: number;
  passScore: number;
  createTime: string;
  category?: Category;
}

export interface ExamQuestion {
  eqId: string;
  score: number;
  question: {
    questionId: string;
    type: string;
    title: string;
    options: string;
    answer: string;
    analysis: string | null;
  };
}

/**
 * 获取考试列表（分页）
 */
export const getExamList = (params?: { pageNum?: number; pageSize?: number; title?: string; categoryId?: string }) => {
  return request.get<any, { rows: Exam[]; count: number }>('/api/exam/list', { params });
};

/**
 * 获取考试详情
 */
export const getExamDetail = (id: string) => {
  return request.get<any, Exam>(`/api/exam/${id}`);
};

/**
 * 获取考试题目
 */
export const getExamQuestions = (id: string) => {
  return request.get<any, ExamQuestion[]>(`/api/exam/${id}/questions`);
};
