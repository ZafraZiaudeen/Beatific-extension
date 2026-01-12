import React, { useState, useRef } from "react";
import ContentEditable from "react-contenteditable";
import drag from "../../../../assets/images/drag.svg";
import checkMark from "../../../../assets/images/checkMark.svg";
import localStyles from "./MainThreeTodo.module.css";

interface MainThreeTodoUIProps {
  styles?: Record<string, string>;
  selectedTheme: any;
  planData: {
    mainThreeTodo: Array<{ _id: string; text: string; checked: boolean }>;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown) => void;
  handleMainFireworks: () => void;
  setIsFire: (value: boolean) => void;
  customClass?: string;
}

// Trash icon component (inline SVG matching original)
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

export default function MainThreeTodoUI({
  styles: externalStyles,
  selectedTheme,
  planData,
  updatePlanField,
  handleMainFireworks,
  setIsFire,
  customClass,
}: MainThreeTodoUIProps) {
  // Merge external styles with local styles, local styles take precedence
  const styles = { ...externalStyles, ...localStyles };
  const dragRef = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);
  const [onHover, setOnHover] = useState(false);

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const handleRadioButtonChange = (idx: number) => {
    const list = [...planData.mainThreeTodo];
    list[idx].checked = !list[idx].checked;
    updatePlanField("mainThreeTodo", list);
    handleMainFireworks();

    if (list.every((item) => item.checked)) {
      setIsFire(true);
      setTimeout(() => setIsFire(false), 1000);
    }
  };

  const handleMainThreeTodoChange = (e: { target: { value: string } }, idx: number) => {
    const list = [...planData.mainThreeTodo];
    list[idx].text = e.target.value;
    updatePlanField("mainThreeTodo", list);
  };

  const handleMainThreeTodoDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    const list = [...planData.mainThreeTodo];
    if (list.length > 1) {
      list.splice(idx, 1);
    } else {
      list[idx] = { ...list[idx], text: "", checked: false };
    }
    updatePlanField("mainThreeTodo", list);
  };

  const handleMainThreeTodoAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const list = [...planData.mainThreeTodo];
    list.push({ _id: Date.now().toString(), text: "", checked: false });
    updatePlanField("mainThreeTodo", list);

    setTimeout(() => {
      const nextElement = document.getElementById(`mainThreeTodoItem${list.length - 1}`);
      if (nextElement) nextElement.focus();
    }, 100);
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

    const copyListItems = [...planData.mainThreeTodo];
    const dragItemContent = copyListItems[dragRef.current];
    copyListItems.splice(dragRef.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    dragRef.current = null;
    dragOverItem.current = null;
    updatePlanField("mainThreeTodo", copyListItems);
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

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (planData.mainThreeTodo.length - 1 > idx) {
        const nextElem = document.getElementById(`mainThreeTodoItem${idx + 1}`);
        if (nextElem) nextElem.focus();
      }
      if (idx === 2) {
        const dailyTodo = document.querySelector("#dailyToDoItem0") as HTMLElement;
        dailyTodo?.focus();
      }
    }
  };

  return (
    <div className={`${styles.cardWrapper} ${styles.cardWrapperMainThree}`}>
      <div
        className={`${styles.mainThreeTodo} ${customClass || ""}`}
        style={{ background: selectedTheme.mainThreeToDoBg }}
      >
        <div>
          <div
            style={{ color: selectedTheme.text }}
            className={styles.sectionName}
          >
            <span>MAIN THREE GOALS</span>
            <button
              className={styles.questionIconButton}
              id="doNotClose"
            />
          </div>
          <div className={styles.listSection}>
            {planData.mainThreeTodo?.map((item, idx) => {
              return (
                <div
                  className={`${styles.listItem} ${selectedTheme.name === "black" ? styles.dark : ""
                    }`}
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragEnter={(e) => dragEnter(e, idx)}
                  onDragEnd={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  key={item._id || idx}
                >
                  <div 
                    className={styles.customCheckbox} 
                    onClick={() => handleRadioButtonChange(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    {planData.mainThreeTodo[idx].checked ? (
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
                    name="mainThreeCheck"
                    id={`mainThreeCheck${idx}`}
                    checked={planData.mainThreeTodo[idx].checked}
                    onChange={() => handleRadioButtonChange(idx)}
                    style={{ display: 'none' }}
                  />
                  <ContentEditable
                    id={`mainThreeTodoItem${idx}`}
                    className={
                      planData.mainThreeTodo[idx]?.checked
                        ? `${styles.todoDone} ${styles.todoInput}`
                        : selectedTheme.name === "black"
                          ? `${styles.todoDark} ${styles.todoInput}`
                          : styles.todoInput
                    }
                    html={
                      planData.mainThreeTodo[idx].text
                        ? planData.mainThreeTodo[idx].text.replaceAll("\n", "<br />")
                        : ""
                    }
                    disabled={false}
                    onKeyDown={(e: any) => handleKeyDown(e as React.KeyboardEvent, idx)}
                    style={{
                      backgroundColor: selectedTheme.mainThreeToDoBg,
                      borderBottom: selectedTheme.borders,
                      minHeight: "29px",
                    }}
                    onPaste={(e: any) => handlePaste(e as React.ClipboardEvent)}
                    onChange={(e) => handleMainThreeTodoChange(e, idx)}
                  />
                  <button
                    className="deleteIcon"
                    onClick={(e) => handleMainThreeTodoDelete(e, idx)}
                    onMouseEnter={() => setOnHover(true)}
                    onMouseLeave={() => setOnHover(false)}
                  >
                    <Trash color={onHover ? "#000" : "#fff"} />
                  </button>
                  <div
                    className={styles.handle}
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
                  <span className={styles.mainThreeNumber} style={{ order: 2 }}>
                    {idx + 1}
                  </span>
                </div>
              );
            })}

            {planData?.mainThreeTodo?.length < 3 && (
              <button
                className={`${styles.addTaskBtn} addIcon`}
                onClick={(e) => handleMainThreeTodoAdd(e)}
                style={{
                  marginTop: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginLeft: 34,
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
