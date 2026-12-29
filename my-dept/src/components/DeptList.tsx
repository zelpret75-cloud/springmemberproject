import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import type { DeptDto } from "../types/Dept";
import "./DeptList.css";

const DeptList: React.FC = () => {
  const [list, setList] = useState<DeptDto[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    deptApi
      .getList()
      .then((res) => setList(res.data))
      .catch((err) => console.error("부서 목록 조회실패: ", err));
  }, []);

  return (
    <div className="list-container">
      <h2 className="list-title">부서 목록</h2>
      <table className="board-table">
        <thead>
          <tr>
            <th style={{ width: "20%" }}>부서번호</th>
            <th style={{ width: "40%" }}>부서이름</th>
            <th style={{ width: "40%" }}>지역(위치)</th>
          </tr>
        </thead>
        <tbody>
          {list.length > 0 ? (
            list.map((dept) => (
              <tr
                key={dept.deptno}
                onClick={() => navigate(`/dept/${dept.deptno}`)}
              >
                <td>{dept.deptno}</td>
                <td>
                  <Link className="title-link" to={`/dept/${dept.deptno}`}>
                    {dept.dname}
                  </Link>
                </td>
                <td>{dept.loc}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3}>등록된 부서가 존재하지 않습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="btn-area">
        <Link to={"/dept/write"}>
          <button className="btn-write">부서 등록</button>
        </Link>
      </div>
    </div>
  );
};

export default DeptList;
