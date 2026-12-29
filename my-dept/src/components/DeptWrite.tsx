import { useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { deptApi } from "../api/axiosInstance";
import "./DeptWrite.css";

export default function DeptWrite() {
  const navigate = useNavigate();

  const [state, formAction, isPending] = useActionState(
    async (_prev: any, formData: FormData) => {
      try {
        const data = {
          deptno: Number(formData.get("deptno")),
          dname: (formData.get("dname") as string).trim(),
          loc: (formData.get("loc") as string).trim(),
        };

        await deptApi.insert(data);
        navigate("/");
        return { success: true, error: null };
      } catch (err) {
        console.error(err);
        return {
          success: false,
          error: "등록 중 오류가 발생하였습니다.(부서번호 중복 확인)",
        };
      }
    },
    { success: true, error: null },
  );

  return (
    <div className="write-container">
      <h2 className="write-title">부서 등록</h2>

      <form action={formAction}>
        <div className="form-group">
          <label>부서번호</label>
          <input
            name="deptno"
            type="number"
            className="form-control"
            required
            placeholder="부서번호를 입력하세요.(예: 50)"
            min={1}
          />
        </div>
        <div className="form-group">
          <label>부서명</label>
          <input
            name="dname"
            type="text"
            className="form-control"
            required
            placeholder="부서명을 입력하세요.(예: DEVELOPMENT)"
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label>지역(위치)</label>
          <input
            name="loc"
            type="text"
            className="form-control"
            required
            placeholder="지역을 입력하세요.(예: BUSAN)"
            autoComplete="off"
          />
        </div>
        {state?.error && <p className="error-msg">{state.error}</p>}

        <div className="btn-area">
          <button type="submit" className="btn-submit" disabled={isPending}>
            {isPending ? "등록 중..." : "부서 등록 완료"}
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/")}
          >
            취소 및 돌아가기
          </button>
        </div>
      </form>
    </div>
  );
}
