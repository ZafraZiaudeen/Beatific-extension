import React, { useState, useRef } from "react";
import ContentEditable from "react-contenteditable";
import drag from "../../../../assets/images/drag.svg";
import checkMark from "../../../../assets/images/checkMark.svg";
import TrashIcon from "@/assets/images/trashIcon.svg?react";
import PlusIcon from "@/assets/images/plusIcon.svg?react";
import { type ColorTheme } from "@/constants/themes";

interface MainThreeTodoUIProps {
  styles?: Record<string, string>;
  selectedTheme: ColorTheme;
  planData: {
    mainThreeTodo: Array<{ _id: string; text: string; checked: boolean }>;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown, immediate?: boolean) => void;
  handleMainFireworks: () => void;
  setIsFire: (value: boolean) => void;
  customClass?: string;
}

export default function MainThreeTodoUI({
  selectedTheme,
  planData,
  updatePlanField,
  handleMainFireworks,
  setIsFire,
  customClass,
}: MainThreeTodoUIProps) {
  const dragRef = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);
  const [onHover, setOnHover] = useState(false);

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const handleRadioButtonChange = (idx: number) => {
    const list = planData.mainThreeTodo.map((item, i) =>
      i === idx ? { ...item, checked: !item.checked } : { ...item }
    );
    updatePlanField("mainThreeTodo", list);
    handleMainFireworks();

    if (list.every((item) => item.checked)) {
      setIsFire(true);
      setTimeout(() => setIsFire(false), 1000);
    }
  };

  const handleMainThreeTodoChange = (e: { target: { value: string } }, idx: number) => {
    const rawValue = e.target.value;
    const strippedValue = rawValue
      .replace(/<br\s*\/?>/gi, "")
      .replace(/&nbsp;/g, "")
      .trim();
    const cleanedText = strippedValue === "" ? "" : rawValue;

    const list = planData.mainThreeTodo.map((item, i) =>
      i === idx ? { ...item, text: cleanedText } : { ...item }
    );
    updatePlanField("mainThreeTodo", list);
  };

  const handleMainThreeTodoDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (planData.mainThreeTodo.length > 1) {
      const list = planData.mainThreeTodo.filter((_, i) => i !== idx).map((item) => ({ ...item }));
      updatePlanField("mainThreeTodo", list, true);
    } else {
      const list = [{ ...planData.mainThreeTodo[0], text: "", checked: false }];
      updatePlanField("mainThreeTodo", list, true);
    }
  };

  const handleMainThreeTodoAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const uniqueId = `main_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const list = [
      ...planData.mainThreeTodo.map((item) => ({ ...item })),
      { _id: uniqueId, text: "", checked: false },
    ];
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

    const items = planData.mainThreeTodo.map((item) => ({ ...item }));
    const dragItemContent = items[dragRef.current];
    items.splice(dragRef.current, 1);
    items.splice(dragOverItem.current, 0, dragItemContent);
    dragRef.current = null;
    dragOverItem.current = null;
    updatePlanField("mainThreeTodo", items);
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, idx: number) => {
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
    <div className="p-[1px] w-[603px] rounded-[11px] ml-[51px] gradient-border-focus relative z-[1] max-md:w-[98%] max-md:ml-[1%]">
      <div
        className={`z-[9] border border-[#a0b59d] p-[15px_20px_27px_20px] w-full min-h-[163px] rounded-[10px] focus-within:border-transparent ${customClass || ""}`}
        style={{ background: selectedTheme.mainThreeToDoBg }}
      >
        <div>
          <div
            className="relative flex items-center gap-[13px] w-fit section-name"
            style={{ color: selectedTheme.text }}
          >
            <span className="tracking-[1px]">MAIN THREE GOALS</span>
            <button className="question-icon-btn max-md:hidden" id="doNotClose" />
          </div>
          <div className="mt-[14px]">
            {planData.mainThreeTodo?.map((item, idx) => {
              return (
                <div
                  className="flex items-center gap-[10px] min-h-[29px] group"
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragEnter={(e) => dragEnter(e, idx)}
                  onDragEnd={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  key={item._id || idx}
                >
                  <div
                    className="inline-flex items-center justify-center min-w-[18px] min-h-[18px] cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRadioButtonChange(idx);
                    }}
                  >
                    {planData.mainThreeTodo[idx].checked ? (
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
                    name="mainThreeCheck"
                    id={`mainThreeCheck${idx}`}
                    checked={planData.mainThreeTodo[idx].checked}
                    onChange={() => handleRadioButtonChange(idx)}
                    className="hidden"
                  />
                  <ContentEditable
                    id={`mainThreeTodoItem${idx}`}
                    className={`
                      whitespace-pre-line border-l-0 border-r-0 border-t-0 outline-none overflow-hidden
                      font-sans border-b-[0.5px] border-b-[#e2e2e2] w-full text-[#4e1f77]
                      order-3 py-2 flex items-center
                      ${planData.mainThreeTodo[idx]?.checked ? "line-through !text-[rgb(193,193,193)]" : ""}
                      ${selectedTheme.name === "black" ? "!text-white" : ""}
                    `}
                    html={
                      planData.mainThreeTodo[idx].text
                        ? planData.mainThreeTodo[idx].text.replaceAll("\n", "<br />")
                        : ""
                    }
                    disabled={false}
                    onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => handleKeyDown(e, idx)}
                    style={{
                      backgroundColor: selectedTheme.mainThreeToDoBg,
                      borderBottom: selectedTheme.borders,
                      minHeight: "29px",
                    }}
                    onPaste={(e: React.ClipboardEvent<HTMLDivElement>) => handlePaste(e)}
                    onChange={(e) => handleMainThreeTodoChange(e, idx)}
                  />
                  <button
                    className="deleteIcon w-[23px] h-[23px] rounded-full flex justify-center items-center absolute right-[10px] opacity-0 transition-all duration-300 ease-in-out bg-transparent group-hover:opacity-100 hover:scale-[1.2] hover:opacity-100"
                    onClick={(e) => handleMainThreeTodoDelete(e, idx)}
                    onMouseEnter={() => setOnHover(true)}
                    onMouseLeave={() => setOnHover(false)}
                  >
                    <TrashIcon
                      style={{
                        fill: onHover ? "#000" : "#fff",
                        stroke: onHover ? "black" : "#888888",
                      }}
                      className="deleteIcon"
                    />
                  </button>
                  <div
                    className="cursor-grab"
                    onMouseDown={handleMouseDown}
                    onMouseUp={(e) => handleMouseUp(e as unknown as React.DragEvent)}
                  >
                    <img
                      src={drag}
                      alt="drag icon"
                      className="w-[13px] h-[18px] opacity-0 order-1 transition-all duration-300 ease-in-out group-hover:opacity-50 hover:opacity-100 hover:cursor-grab"
                      draggable="false"
                    />
                  </div>
                  <span className="w-2 order-2">{idx + 1}</span>
                </div>
              );
            })}

            {planData?.mainThreeTodo?.length < 3 && (
              <button
                className="ml-[25px] bg-none mt-[14px] flex items-center gap-[10px] addIcon hover:[&>span]:opacity-100"
                onClick={(e) => handleMainThreeTodoAdd(e)}
                style={{ marginLeft: 34 }}
              >
                <PlusIcon className="h-[17px] w-[17px] stroke-white border border-black bg-black rounded-full addIcon" />
                <span className="addIcon opacity-0">Add task</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
