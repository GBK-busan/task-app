import Tag from "./Tag";
import "./TaskForm.css";
import { useState } from "react";

export default function TaskForm() {
  //const [task, setTask] = useState("");
  //const [status, setStatus] = useState("");
  const [taskData, setTaskData] = useState({
    task: "",
    status: "todo",
    tags: [],
  });

  // 폼 제출 시 호출되는 함수
  function handelSubmit(e) {
    e.preventDefault();
    console.log(taskData);
  }
  const selectTag = (tag) => {
    console.log(tag);
  };

  // 입력이 바뀔 때마다 호출되는 함수
  function handleChange(e) {
    const { name, value } = e.target;
    setTaskData((prev) => {
      return { ...prev, [name]: value };
    });
  }

  return (
    <header className="app_header">
      <form onSubmit={handelSubmit}>
        <input
          onChange={handleChange}
          value={taskData.task}
          type="text"
          name="task"
          className="task_input"
          placeholder="할 일을 입력하세요."
        />

        <div className="task_form_bottom_line">
          <div>
            <Tag tagName="HTML" selectTag={selectTag} />
            <Tag tagName="CSS" selectTag={selectTag} />
            <Tag tagName="Java Script" selectTag={selectTag} />
            <Tag tagName="REACT" selectTag={selectTag} />
          </div>
          <select
            className="task_status"
            name="status"
            value={taskData.status}
            onChange={handleChange}
          >
            <option value="todo">할일</option>
            <option value="doing">진행중</option>
            <option value="done">완료</option>
          </select>
          <button type="submit" className="task_submit">
            + 추가
          </button>
        </div>
      </form>
    </header>
  );
}
