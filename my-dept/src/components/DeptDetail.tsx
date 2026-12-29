import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import type { DeptDto } from "../types/Dept";
import "./DeptDetail.css";

export default function DeptDetail() {
  const { deptno } = useParams<{ deptno: string }>();
  const navigate = useNavigate();
  const deptNoNum = Number(deptno);

  const [dept, setDept] = useState<DeptDto | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [dname, setDname] = useState("");
  const [loc, setLoc] = useState("");

  const fetchDetail = async () => {
    try {
      const res = await deptApi.getDetail(deptNoNum);
      setDept(res.data);
      setDname(res.data.dname);
      setLoc(res.data.loc);
      setIsEditing(false);
    } catch (err) {
      console.error("부서 상세 조회 실패 : ", err);
      alert("존재하지 않는 부서입니다.");
      navigate("/");
    }
  };

  useEffect(() => {
    if (deptNoNum) {
      fetchDetail();
    }
  }, [deptNoNum]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await deptApi.update(deptNoNum, { deptno: deptNoNum, dname, loc });
      alert("부서 정보가 수정되었습니다.");
      fetchDetail();
    } catch (err) {
      console.error("부서 수정 실패: ", err);
      alert("수정 중 오류가 발생하였습니다.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("정말로 부서를 삭제하시겠습니까?")) return;
    try {
      await deptApi.delete(deptNoNum);
      alert("부서 정보가 삭제되었습니다.");
      navigate("/");
    } catch (err) {
      console.error("부서 삭제 실패: ", err);
      alert("삭제 중 오류가 발생하였습니다.");
    }
  };

  if (!dept) {
    return <div className="detail-container">데이터를 불러오는 중...</div>;
  }

  return (
    <div className="detail-container">
      <h2 className="detail-title">부서 상세 정보</h2>

      {isEditing ? (
        <form onSubmit={handleUpdate}>
          <table className="detail-table">
            <tbody>
              <tr>
                <th>부서번호</th>
                <td>
                  <input
                    type="number"
                    className="detail-input"
                    value={dept.deptno} //원본 객체 데이터
                    disabled
                  />
                </td>
              </tr>

              <tr>
                <th>부서명</th>
                <td>
                  <input
                    type="text"
                    className="detail-input"
                    value={dname} //state 값을 바꾼다.
                    onChange={(e) => setDname(e.target.value)}
                    required
                  />
                </td>
              </tr>

              <tr>
                <th>지역(위치)</th>
                <td>
                  <input
                    type="text"
                    className="detail-input"
                    value={loc}
                    onChange={(e) => setLoc(e.target.value)}
                    required
                  />
                </td>
              </tr>
            </tbody>
          </table>
          <div className="detail-btn-area">
            <button type="submit" className="btn-save">
              저장
            </button>
            <button
              type="button"
              className="btn-list"
              onClick={() => setIsEditing(false)}
            >
              취소
            </button>
          </div>
        </form>
      ) : (
        <>
          <table className="detail-table">
            <tbody>
              <tr>
                <th>부서번호</th>
                <td>{dept.deptno}</td>
              </tr>
              <tr>
                <th>부서명</th>
                <td>{dept.dname}</td>
              </tr>
              <tr>
                <th>지역(위치)</th>
                <td>{dept.loc}</td>
              </tr>
            </tbody>
          </table>

          <div className="detail-btn-area">
            <button
              type="button"
              className="btn-edit"
              onClick={() => setIsEditing(true)}
            >
              수정
            </button>
            <button type="button" className="btn-delete" onClick={handleDelete}>
              삭제
            </button>
            <button
              type="button"
              className="btn-list"
              onClick={() => navigate("/")}
            >
              목록으로
            </button>
          </div>
        </>
      )}
    </div>
  );
}
