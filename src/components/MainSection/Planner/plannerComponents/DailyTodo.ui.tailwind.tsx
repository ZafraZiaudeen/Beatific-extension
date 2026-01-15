import React, { useState, useRef } from "react";
import ContentEditable from "react-contenteditable";
import drag from "../../../../assets/images/drag.svg";
import checkMark from "../../../../assets/images/checkMark.svg";

interface DailyTodoUIProps {
  styles?: Record<string, string>;
  selectedTheme: Record<string, any>;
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
  selectedTheme,
  planData,
  updatePlanField,
  handleDailyFireworks,
  customClass,
  plannerToggles,
}: DailyTodoUIProps) {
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
      className="p-[1px] w-[603px] rounded-[11px] ml-[51px] gradient-border-focus max-md:w-[98%] max-md:ml-0"
      style={{ marginTop: isMainThree ? -5 : 0 }}
    >
      <div
        className={`
          p-[24px_20px_6px_20px] bg-white w-[601px] border-[0.5px] border-solid border-[#d0d0d0]
          relative focus-within:border-transparent
          ${selectedTheme.name === "black" ? '!bg-[#080808] !border-[#1a1a1a] !text-white' : ''}
          ${customClass || ""}
          max-md:w-full
        `}
        style={{
          borderWidth: isMainThree
            ? selectedTheme.lightBorderToplessWidth
            : selectedTheme.lightBorderWidth,
          borderRadius: isMainThree
            ? "0 0 10px 10px"
            : "10px",
        }}
      >
        {/* Vertical lines - only show when connected to MainThree */}
        {isMainThree && (
          <>
            <div 
              className={`absolute -top-5 bottom-[7px] w-[1px] -left-[1px] transition-all duration-300 ease-in-out ${selectedTheme.name === "black" ? 'bg-[#1a1a1a]' : 'bg-[#d0d0d0]'}`}
              style={{ opacity: 1 }}
            />
            <div 
              className={`absolute -top-5 bottom-[7px] w-[1px] -right-[1px] transition-all duration-300 ease-in-out ${selectedTheme.name === "black" ? 'bg-[#1a1a1a]' : 'bg-[#d0d0d0]'}`}
              style={{ opacity: 1 }}
            />
          </>
        )}

        <div className="relative flex items-center gap-[13px] w-fit section-name justify-center">
          <span className="tracking-[1px]">DAILY TODO</span>
          <button
            className="question-icon-btn max-md:hidden"
            id="doNotClose"
          />
        </div>
        <div className="mt-[14px] pl-[10px]">
          {planData.dailyToDo?.map((item, idx) => {
            return (
              <div
                className="flex items-center gap-[10px] group"
                key={item._id || idx}
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragEnter={(e) => dragEnter(e, idx)}
                onDragEnd={handleDrop}
                onDragOver={(e) => e.preventDefault()}
              >
                <div 
                  className="inline-flex items-center justify-center min-w-[18px] min-h-[18px] cursor-pointer ml-2"
                  onClick={() => handleDailyTodoRadio(idx)}
                >
                  {planData.dailyToDo[idx].checked ? (
                    <img src={checkMark} alt="checked" className="w-[18px] h-[18px]" />
                  ) : (
                    <div 
                      className="w-[18px] h-[18px] rounded-full bg-transparent"
                      style={{
                        border: `2px solid ${selectedTheme.name === "black" ? "#fff" : "#000"}`,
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
                  className="hidden"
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
                  onPaste={(e: React.ClipboardEvent) => handlePaste(e)}
                  className={`
                    border-l-0 border-r-0 border-t-0 outline-none overflow-hidden
                    font-sans border-b-[0.5px] border-b-[#e2e2e2] w-full text-[#4e1f77]
                    order-3 flex items-center py-2
                    ${planData.dailyToDo[idx].checked ? 'line-through !text-[rgb(193,193,193)]' : ''}
                    ${selectedTheme.name === "black" ? '!text-white' : ''}
                  `}
                />
                <button
                  onClick={(e) => handleDelete(e, idx)}
                  onMouseEnter={() => setOnHover(true)}
                  onMouseLeave={() => setOnHover(false)}
                  className="deleteIcon absolute right-[10px] order-4 min-w-[23px] min-h-[23px] flex justify-center items-center rounded-full transition-all duration-300 ease-in-out bg-transparent opacity-0 group-hover:opacity-100 hover:scale-[1.2] [&>svg]:opacity-0 hover:[&>svg]:opacity-100 group-hover:[&>svg]:opacity-100"
                >
                  <Trash color={onHover ? "#000" : "#fff"} />
                </button>
                <div
                  className="w-[13px] h-[18px] order-1 opacity-0 transition-all duration-300 ease-in-out cursor-grab group-hover:opacity-50 hover:opacity-100"
                  onMouseDown={handleMouseDown}
                  onMouseUp={(e) => handleMouseUp(e as unknown as React.DragEvent)}
                >
                  <img
                    src={drag}
                    alt="drag icon"
                    className="w-[13px] h-[18px]"
                    draggable="false"
                  />
                </div>
              </div>
            );
          })}

          <button
            className="ml-[25px] bg-none h-[29px] flex items-center gap-[10px] addIcon hover:[&>span]:opacity-100"
            onClick={(e) => handleAddbutton(e)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-[17px] w-[17px] stroke-white border border-black bg-black rounded-full addIcon"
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
            <span className="addIcon opacity-0">Add task</span>
          </button>
        </div>
      </div>
    </div>
  );
}
