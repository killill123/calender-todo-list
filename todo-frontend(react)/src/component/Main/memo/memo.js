import axios from "axios";
import React, { useState } from "react";
import style from "./memo.module.css";
import Save from "./save";

function Memo({userId, reloadDiary}) {
    const [modalOpen, setModalOpen] = useState(false);
    const [context, setConText] = useState("");

    const handleSaveClick = () => {
        if (context === ""){
            alert("저장할 내용이 없습니다!")
        }else{setModalOpen(true);}
        
    };

    const addDiary = async (context, date) =>{
        try{
            const res = await axios.post(`http://localhost:9920/api/calender/create/date/${date}`) 
          }catch(er){res.data}
        try{
            if (!userId) {
                alert("로그인이 필요합니다")
                return;
              }
          const res = await axios.get(`http://localhost:9920/api/calender/find/id/${date}`)
          const calenderId = res.data.id
          
          
    
          const newEvent = {
            context,
            idDate: calenderId,
            userId: userId
          };      
          try{
            const res = await axios.post(`http://localhost:9920/api/diary`, newEvent)
            reloadDiary()

          }catch (error) {
          console.error("일기 추가 실패", error);
          alert("일기 추가 실패");
        }
        }catch(err){console.log(err)}
      }

    return (
        <div>
            <textarea
                className={style.memo}
                placeholder="여기에 일기를 입력해 보세요"
                value={context}
                onChange={(e) => setConText(e.target.value)}
            />
            
            <button
                className={style.save}
                onClick={handleSaveClick}
            >
                저장하기
            </button>

            {modalOpen && (
                <Save 
                onClose={() => setModalOpen(false)}
                save={addDiary}
                memo={context} 
                setConText ={setConText}
                />
            )}
        </div>
    );
}

export default Memo;
