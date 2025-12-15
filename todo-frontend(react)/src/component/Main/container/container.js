import Calender from "../calender/calender"
import { useState } from "react";
import style from "./container.module.css"
import Memo from "../memo/memo"
function Container({userId}){
    const [refresh, setRefresh] = useState(false);
    const reloadDiary = () => {
        setRefresh(prev => !prev); // 상태 변경 → 렌더링
      };
    return(
        <div className={style.container}>
            <Calender userId={userId} DiaryReload = {refresh}/>
            <div className={style.paper}>
                <h2 className={style.title}>일기장</h2>
                <Memo userId={userId} reloadDiary={reloadDiary}/>
            </div>
        </div>
    )
}
export default Container