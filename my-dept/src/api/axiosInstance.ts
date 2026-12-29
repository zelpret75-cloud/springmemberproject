import axios from "axios";
import type { DeptDto } from "../types/Dept";

const instance = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const deptApi = {
  getList: () => instance.get<DeptDto[]>("/dept"),
  insert: (data: DeptDto) => instance.post<string>("/dept", data),
  getDetail: (deptno: number) => instance.get<DeptDto>(`/dept/${deptno}`),
  update: (deptno: number, data: DeptDto) =>
    instance.put<string>(`/dept/${deptno}`, data),
  delete: (deptno: number) => instance.delete<string>(`/dept/${deptno}`),
};

export default instance;
