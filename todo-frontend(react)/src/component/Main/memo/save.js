import { useState } from "react";
import style from "./save.module.css"

function Save({ memo, onClose, save , setConText}) {
    const [date, setDate] = useState("");

   

    const submit = () => {
        if (!date.trim()) return alert("날짜를 입력하세요.");
        save(memo, date);
        setDate("");
        onClose()
        setConText("")

    };

    return (
        <div style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999
        }}>
            <div style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "8px",
                width: "300px",
                textAlign: "center"
            }}>
                <div style={{ maxHeight: "200px", overflow: "scroll" }}>
                    <p>{memo}</p>
                </div>

                <input 
                    className={style.dateInput}
                    placeholder="YYYY-MM-DD"
                    type="date"
                    
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <button className={style.saveBtn} onClick={submit}>저장</button>
                <button className={style.closeBtn} onClick={onClose}>닫기</button>
            </div>
        </div>
    );
}

export default Save;
