import React, { useState, useRef } from "react";
import ContentEditable from "react-contenteditable";
import drag from "../../../../assets/images/drag.svg";
import checkMark from "../../../../assets/images/checkMark.svg";
import localStyles from "./DailyTodo.module.css";

interface DailyTodoUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: {
    dailyToDo: Array<{ _id: string; text: string; checked: boolean }>;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown) => void;
  handleDailyFireworks: () => void;
  customClass?: string;
  plannerToggles?: {
    mainThreeTodo?: { value: boolean };
    [key: string]: { value: boolean } | undefined;
  };
}

// Trash icon component
const Trash: React.FC<{ color: string }> = ({ color }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="deleteIcon"
  >
    <path
      d="M10 17C13.866 17 17 13.866 17 10C17 6.13401 13.866 3 10 3C6.13401 3 3 6.13401 3 10C3 13.866 6.13401 17 10 17Z"
      fill={color || "white"}
      stroke={color === "#000" ? "black" : "#888888"}
      className="deleteIcon"
    />
    <path
      d="M12.9602 7.04883L11.4824 8.52659"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
    <path
      d="M10.0034 10.002L7.04785 12.9575"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
    <path
      d="M7.0415 7.04492L12.9628 12.9662"
      stroke={color === "#000" ? "#fff" : "#000"}
      strokeLinecap="round"
      className="deleteIcon"
    />
  </svg>
);

export default function DailyTodoUI({
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  handleDailyFireworks,
  customClass,
  plannerToggles,
}: DailyTodoUIProps) {
  // Merge external styles with local styles, local styles take precedence
  const styles = { ...externalStyles, ...localStyles };
  const [onHover, setOnHover] = useState(false);
  const dragRef = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const isMainThree = plannerToggles?.mainThreeTodo?.value;

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const handleDailyTodoRadio = (idx: number) => {
    const list = [...planData.dailyToDo];
    list[idx].checked = !list[idx].checked;
    updatePlanField("dailyToDo", list);
    handleDailyFireworks();
  };

  const handleDailyTodoText = (e: { target: { value: string } }, idx: number) => {
    const list = [...planData.dailyToDo];
    list[idx].text = e.target.value;
    updatePlanField("dailyToDo", list);
  };

  const handleDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const list = [...planData.dailyToDo];
    if (list.length > 1) {
      list.splice(idx, 1);
    } else {
      list[idx] = { ...list[idx], text: "", checked: false };
    }
    updatePlanField("dailyToDo", list);

    setTimeout(() => {
      const elem = document.getElementById(`dailyToDoItem${planData.dailyToDo.length - 1}`);
      elem?.focus();
    }, 100);
  };

  const handleAddbutton = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...planData.dailyToDo];
    list.push({ _id: Date.now().toString(), text: "", checked: false });
    updatePlanField("dailyToDo", list);
  };

  const handleDragStart = (_e: React.DragEvent, position: number) => {
    dragRef.current = position;
  };

  const dragEnter = (_e: React.DragEvent, position: number) => {
    dragOverItem.current = position;
  };

  const handleDrop = (e: React.DragEvent) => {
    handleMouseUp(e);
    if (dragRef.current === null || dragOverItem.current === null) return;

    const copyListItems = [...planData.dailyToDo];
    const dragItemContent = copyListItems[dragRef.current];
    copyListItems.splice(dragRef.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    dragRef.current = null;
    dragOverItem.current = null;
    updatePlanField("dailyToDo", copyListItems);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const targetType = target.tagName;
    if (targetType === "IMG") {
      (target.parentNode?.parentNode as HTMLElement)?.setAttribute("draggable", "true");
    } else {
      (target.parentNode as HTMLElement)?.setAttribute("draggable", "true");
    }
  };

  const handleMouseUp = (e: React.DragEvent | React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const targetType = target.tagName;
    if (targetType === "IMG") {
      (target.parentNode?.parentNode as HTMLElement)?.setAttribute("draggable", "false");
    } else {
      (target.parentNode as HTMLElement)?.setAttribute("draggable", "false");
    }
  };

  return (
    <div
      className={styles.cardWrapper}
      style={{ marginTop: isMainThree ? -5 : 0 }}
    >
      <div
        className={
          selectedTheme.name === "black"
            ? `${styles.dailyToDo} ${styles.darkDailyTodo} ${customClass || ""} ${!isMainThree ? styles.noLines : ""
            }`
            : `${styles.dailyToDo} ${customClass || ""} ${!isMainThree ? styles.noLines : ""
            }`
        }
        style={{
          borderWidth: isMainThree
            ? selectedTheme.lightBorderToplessWidth
            : selectedTheme.lightBorderWidth,
          borderRadius: isMainThree
            ? "0 0 10px 10px"
            : "10px",
        }}
      >
        <div className={styles.sectionName}>
          <span>DAILY TODO</span>
          <button
            className={styles.questionIconButton}
            id="doNotClose"
          />
        </div>
        <div className={styles.listSection}>
          {planData.dailyToDo?.map((item, idx) => {
            return (
              <div
                className={styles.listItem}
                key={item._id || idx}
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragEnter={(e) => dragEnter(e, idx)}
                onDragEnd={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                <div 
                  className={styles.customCheckbox} 
                  onClick={() => handleDailyTodoRadio(idx)}
                  style={{ cursor: 'pointer', marginLeft: '8px' }}
                >
                  {planData.dailyToDo[idx].checked ? (
                    <img src={checkMark} alt="checked" style={{ width: '18px', height: '18px' }} />
                  ) : (
                    <div 
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: `2px solid ${selectedTheme.name === "black" ? "#fff" : "#000"}`,
                        backgroundColor: 'transparent'
                      }}
                    />
                  )}
                </div>
                <input
                  type="checkbox"
                  name="dailyToDoCheck"
                  id={`dailyToDoCheck${idx}`}
                  checked={planData.dailyToDo[idx].checked}
                  onChange={() => handleDailyTodoRadio(idx)}
                  style={{ display: 'none' }}
                />
                <ContentEditable
                  id={`dailyToDoItem${idx}`}
                  html={planData.dailyToDo[idx].text.replaceAll("\n", "<br>") || "&nbsp;"}
                  onChange={(e) => handleDailyTodoText(e, idx)}
                  style={{
                    backgroundColor: selectedTheme.background,
                    borderBottom: selectedTheme.borders,
                    minHeight: "29px",
                  }}
                  onPaste={(e: any) => handlePaste(e as React.ClipboardEvent)}
                  className={
                    planData.dailyToDo[idx].checked
                      ? `${styles.todoDone} ${styles.todoInput}`
                      : selectedTheme.name === "black"
                        ? `${styles.todoDark} ${styles.todoInput}`
                        : styles.todoInput
                  }
                />
                <button
                  onClick={(e) => handleDelete(e, idx)}
                  onMouseEnter={() => setOnHover(true)}
                  onMouseLeave={() => setOnHover(false)}
                  className={`${styles.todoDelete} deleteIcon`}
                >
                  <Trash color={onHover ? "#000" : "#fff"} />
                </button>
                <div
                  className={styles.draggable}
                  onMouseDown={handleMouseDown}
                  onMouseUp={(e) => handleMouseUp(e as unknown as React.DragEvent)}
                >
                  <img
                    src={drag}
                    alt="drag icon"
                    className={styles.draggable}
                    draggable="false"
                  />
                </div>
              </div>
            );
          })}

          <button
            className={`${styles.addTaskBtn} addIcon`}
            onClick={(e) => handleAddbutton(e)}
            style={{
              height: "29px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 addIcon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                className="addIcon"
              />
            </svg>
            <span className="addIcon">Add task</span>
          </button>
        </div>
      </div>
    </div>
  );
}
