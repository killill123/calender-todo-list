import React, { useEffect, useState } from "react";
import "./modal.css";

export default function ScheduleModal({ date, events, onClose, onAdd, onDelete, diarys }) {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#000000");
  const [dailyEvents, setDailyEvent] = useState([]);
  const [diaries, setDiaries] = useState([]);
  // 해당 날짜 일정 필터
  useEffect(()=>{
    const newFilter = events.filter(e => {
      // start가 있으면 start, 없으면 date 사용
      const eventDate = (e.start || e.date)?.split?.("T")[0];
      return eventDate === date;
    });

    const newDiary = diarys.filter(e => {
      // start가 있으면 start, 없으면 date 사용
      const eventDate = (e.start || e.date)?.split?.("T")[0];
      return eventDate === date;
    });
    setDailyEvent(newFilter)
    setDiaries(newDiary)
  }, [events, date])

  const submit = () => {
    if (!title.trim()) return alert("제목을 입력하세요.");
    onAdd(title, color);
    setTitle("");
  };
  const handleDelete = async (id) => {  
    setDailyEvent(dailyEvents.filter(dailyEvents => dailyEvents.id !== id));
    onDelete(id)
  };
  
  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <h2>{date} 일정</h2>

        <h4>등록된 일정</h4>
        {dailyEvents.length === 0 ? (
          <p>등록된 일정이 없습니다.</p>
        ) : (
          <ul style={{maxHeight:"100px",minHeight:"50px", overflow:"scroll", overflowX:"hidden"}}>
            {dailyEvents.map((e, idx) => (
              <li key={idx} style={{ color: e.textColor , listStyle:"none", height:"30px", width:"310px",  margin:"0px 40px 10px -35px ",padding: "5px", border:`2px solid ${e.color}`, borderRadius:"5px",display:"flex", justifyContent:"space-between"}}>
                <p style={{ width:"190px", height:"20px", margin:"5px 10px 10px 5px"}}>{e.title}</p>
                <button onClick={()=>handleDelete(e.id)} style={{color:"black",margin:"auto" ,    width:"55px", height:"30px"}}>삭제</button>
              </li>
            ))}
          </ul>
        )}
        <h4>등록된 일기</h4>
        <div className="memo" style={{overflow:"scroll",overflowX:"hidden"  , maxHeight:"100px", minHeight:"50px"}}>
            
            {diaries.length === 0 ? (
                <p>저장된 일기가 없습니다.</p>
            ) : (
                <ul>
                    {diaries.map((d, idx) => (
                        <li key={idx} style={{listStyle:"none"}}>
                            <strong>{d.date}</strong>: {d.context}
                        </li>
                    ))}
                </ul>
            )}
        </div>

        <h4>새 일정 추가</h4>
        <input
          type="text"
          placeholder="일정 제목 입력(10글자 이내)"
          value={title}
          maxLength="10"
          onChange={(e) => setTitle(e.target.value)}
        />

        <h4>색상 선택</h4>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          style={{ width: "40px", height: "30px", border: "none", padding: 0 }}
        />

        <button onClick={submit}>추가</button>
        <button className="close-btn" onClick={onClose}>닫기</button>

      </div>
    </div>
  );
}
