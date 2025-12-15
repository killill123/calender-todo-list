import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import koLocale from "@fullcalendar/core/locales/ko";
import axios from "axios";
import "./calender.css";
import ScheduleModal from "./ScheduleModal";

export default function Calendar({userId, DiaryReload}) {
  const [events, setEvents] = useState([]);
  const [diarys, setDiaries] = useState([])
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [refresh, setRefresh] = useState(false);   

  useEffect(()=>{
    const fetchData = async () => {
      if(!userId){
        console.log("로그인이 필요함")
        return;
      }
      try{
       
        const res = await axios.get(`http://localhost:9920/api/todo/user/${userId}`);
        const date = await axios.get(`http://localhost:9920/api/calender`)

        
        const newEvent = res.data.map(item => {
          const match = date.data.find(c => String(c.id) === String(item.idDate));
        
          return {
            ...item,
            date: match.dateValue || null
          };
        });
        setEvents(newEvent)
      }catch(er){console.log("로그인이 되어있지 않거나 얘기치 않은 오류")}

      try{
        const res = await axios.get(`http://localhost:9920/api/diary/${userId}`);

        const userTodos = res.data.filter(item => item.userId === userId);
        
        const date = await axios.get(`http://localhost:9920/api/calender`)

        const newDiary = userTodos.map(item => {
          const match = date.data.find(c => String(c.id) === String(item.idDate));
          return {
            ...item,
            date: match.dateValue || null
          };
        });
        
        setDiaries(newDiary)
      }catch(er){console.log("로그인이 되어있지 않거나 얘기치 않은 오류")}
    }
    fetchData();
  }, [refresh, userId, DiaryReload]);

  // 날짜 클릭 → 모달 열기
  const handleDateClick = async (info) => { 
    setSelectedDate(info.dateStr);
    
    try{
      const res = await axios.post(`http://localhost:9920/api/calender/create/date/${info.dateStr}`) //이거는 날짜 DB샐성해주는놈
    }catch(er){res.data}
    setModalOpen(true);
  };
  const eventDateClick = async (info) => {
    try {
      const res = await axios.get(`http://localhost:9920/api/todo/${info.event.id}`);
      const Date = await axios.get(`http://localhost:9920/api/calender/find/date/${res.data.idDate}`)
      const event = Date.data;
      setSelectedDate(event.dateValue)
      setModalOpen(true);
    } catch (error) {
      console.error("이벤트 가져오기 실패:", error);
    }
  };

  const deleteSchedule = async (id) =>{
    try {
      await axios.delete(`http://localhost:9920/api/todo/${id}`);
      setRefresh(prev => !prev);

    } catch (error) {
      console.error("삭제 실패:", error);
    }
  }

  

  const addSchedule = async (title, color) => {
    try{

      if (!userId)   {
        alert("로그인이 필요합니다")
        return;
      }

      const res = await axios.get(`http://localhost:9920/api/calender/find/id/${selectedDate}`)
      const calenderId = res.data.id
      const calendarDate = res.data.dateValue
      const newEvent = {
        title,
        idDate: calenderId,
        color,
        textColor: "#000000",
        userId:userId
        
      };
      try {
        const res = await axios.post("http://localhost:9920/api/todo", newEvent);
        const savedEvent = res.data;
        setEvents(prev => [
          ...prev,
          {
            id: savedEvent.id,
            title: savedEvent.title,
            start: calendarDate, // FullCalendar는 start 필  드 필요
            color: savedEvent.color,
            textColor: "#000000"
          }
        ]);
      } catch (error) {
        console.error("일정 추가 실패:", error);
        alert("일정 추가 실패");
      }
    }catch(err){console.log(err)}
    
  
    
  };

 
  
  return (
    <div className="calendar-wrapper">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale={koLocale}
        contentHeight={"780"}
        headerToolbar={{
          right: "prev,next today",
          center: "title",
          left: ""
        }}
        events={events}
        dateClick={handleDateClick}
        editable={false}
        eventClick={eventDateClick}
        selectable={true}
        dayMaxEvents={false} 
      />

      {modalOpen && (
        <ScheduleModal
          date={selectedDate}
          events={events}
          diarys={diarys}
          onClose={() => setModalOpen(false)}
          onAdd={addSchedule}
          onDelete={deleteSchedule}
        />
      )}
    </div>
  );
}
