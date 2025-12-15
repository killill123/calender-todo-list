import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Logout({ loggind, setloggind }) {
  const navigate = useNavigate();

  useEffect(() => {
    const User_logout = async () => {
        if (loggind) {
            try {
                await axios.post("http://localhost:9920/api/user/logout", {}, { withCredentials: true });
                setloggind(false);
                alert("로그아웃 되었습니다");
                
            } catch (err) {
                console.error("로그아웃 실패:", err);
            }
        } else {
            alert("로그인이 되어있지 않습니다");
        }
        window.location.replace("/")
    };
    User_logout();
}, []); // 빈 배열 → 마운트 시 1회만 실행

  return null; // UI를 렌더링할 필요 없음
}

export default Logout;
