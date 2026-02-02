import React, { useState, useRef } from "react";
import { Tooltip } from "@mui/material";
import ContentEditable from "react-contenteditable";
import drag from "../../../../assets/images/drag.svg";
import checkMark from "../../../../assets/images/checkMark.svg";
import TrashIcon from "@/assets/images/trashIcon.svg?react";
import PlusIcon from "@/assets/images/plusIcon.svg?react";
import { type ColorTheme } from "@/constants/themes";

interface DailyTodoUIProps {
  styles?: Record<string, string>;
  selectedTheme: ColorTheme;
  planData: {
    dailyToDo: Array<{ _id: string; text: string; checked: boolean }>;
    [key: string]: unknown;
  };
  updatePlanField: (field: string, value: unknown, immediate?: boolean) => void;
  handleDailyFireworks: () => void;
  customClass?: string;
  plannerToggles?: {
    mainThreeTodo?: { value: boolean };
    [key: string]: { value: boolean } | undefined;
  };
}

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
  const [dailyInfoOpen, setDailyInfoOpen] = useState(false);

  const isMainThree = plannerToggles?.mainThreeTodo?.value;

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
  };

  const handleDailyTodoRadio = (idx: number) => {
    const list = planData.dailyToDo.map((item, i) =>
      i === idx ? { ...item, checked: !item.checked } : { ...item }
    );
    updatePlanField("dailyToDo", list);
    handleDailyFireworks();
  };

  const handleDailyTodoText = (e: { target: { value: string } }, idx: number) => {
    // Strip HTML tags and check if the content is empty (only whitespace or <br> tags)
    const rawValue = e.target.value;
    const strippedValue = rawValue
      .replace(/<br\s*\/?>/gi, "")
      .replace(/&nbsp;/g, "")
      .trim();
    const cleanedText = strippedValue === "" ? "" : rawValue;

    const list = planData.dailyToDo.map((item, i) =>
      i === idx ? { ...item, text: cleanedText } : { ...item }
    );
    updatePlanField("dailyToDo", list);
  };

  const handleDelete = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (planData.dailyToDo.length > 1) {
      const list = planData.dailyToDo.filter((_, i) => i !== idx).map((item) => ({ ...item }));
      updatePlanField("dailyToDo", list, true);
    } else {
      const list = [{ ...planData.dailyToDo[0], text: "", checked: false }];
      updatePlanField("dailyToDo", list, true);
    }

    setTimeout(() => {
      const elem = document.getElementById(`dailyToDoItem${planData.dailyToDo.length - 1}`);
      elem?.focus();
    }, 100);
  };

  const handleAddbutton = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const uniqueId = `daily_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const list = [
      ...planData.dailyToDo.map((item) => ({ ...item })),
      { _id: uniqueId, text: "", checked: false },
    ];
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

    const items = planData.dailyToDo.map((item) => ({ ...item }));
    const dragItemContent = items[dragRef.current];
    items.splice(dragRef.current, 1);
    items.splice(dragOverItem.current, 0, dragItemContent);
    dragRef.current = null;
    dragOverItem.current = null;
    updatePlanField("dailyToDo", items);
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
      className="p-[1px] w-[603px] rounded-[11px] ml-[51px] gradient-border-focus max-md:w-[98%] max-md:ml-[1%]"
      style={{ marginTop: isMainThree ? -5 : 0 }}
    >
      <div
        className={`
          p-[24px_20px_6px_20px] bg-white w-[601px] border-[0.5px] border-solid border-[#d0d0d0]
          relative focus-within:border-transparent
          ${selectedTheme.name === "black" ? "!bg-[#080808] !border-[#1a1a1a] !text-white" : ""}
          ${customClass || ""}
          max-md:w-full
        `}
        style={{
          borderWidth: isMainThree
            ? selectedTheme.lightBorderToplessWidth
            : selectedTheme.lightBorderWidth,
          borderRadius: isMainThree ? "0 0 10px 10px" : "10px",
        }}
      >
        {isMainThree && (
          <>
            <div
              className={`absolute -top-5 bottom-[7px] w-[1px] -left-[1px] transition-all duration-300 ease-in-out ${selectedTheme.name === "black" ? "bg-[#1a1a1a]" : "bg-[#d0d0d0]"}`}
              style={{ opacity: 1 }}
            />
            <div
              className={`absolute -top-5 bottom-[7px] w-[1px] -right-[1px] transition-all duration-300 ease-in-out ${selectedTheme.name === "black" ? "bg-[#1a1a1a]" : "bg-[#d0d0d0]"}`}
              style={{ opacity: 1 }}
            />
          </>
        )}

        <div className="relative flex items-center gap-[13px] w-fit section-name justify-center">
          <span className="tracking-[1px]">DAILY TODO</span>
          <Tooltip
            title={
              <div style={{ padding: "8px 12px" }}>
                <div style={{ fontWeight: 600, marginBottom: "4px" }}>DAILY TODO</div>
                <div style={{ fontSize: "12px" }}>
                  Small, actionable tasks to complete today. Check them as you finish.
                </div>
              </div>
            }
            open={dailyInfoOpen}
            onClose={() => setDailyInfoOpen(false)}
            placement="top"
            arrow
            PopperProps={{
              sx: {
                "& .MuiTooltip-tooltip": {
                  backgroundColor: "#000",
                  color: "#fff",
                  fontSize: "11px",
                  maxWidth: "250px",
                  borderRadius: "4px",
                  padding: 0,
                },
                "& .MuiTooltip-arrow": {
                  color: "#000",
                },
              },
            }}
          >
            <button
              className={`question-icon-btn max-md:hidden ${dailyInfoOpen ? "active-icon" : ""}`}
              id="doNotClose"
              onClick={(e) => {
                e.preventDefault();
                setDailyInfoOpen(!dailyInfoOpen);
              }}
            />
          </Tooltip>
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
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDailyTodoRadio(idx);
                  }}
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
                  onChange={(e) => {
                    e.stopPropagation();
                    handleDailyTodoRadio(idx);
                  }}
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
                    ${planData.dailyToDo[idx].checked ? "line-through !text-[rgb(193,193,193)]" : ""}
                    ${selectedTheme.name === "black" ? "!text-white" : ""}
                  `}
                />
                <button
                  onClick={(e) => handleDelete(e, idx)}
                  onMouseEnter={() => setOnHover(true)}
                  onMouseLeave={() => setOnHover(false)}
                  className="deleteIcon absolute right-[10px] order-4 min-w-[23px] min-h-[23px] flex justify-center items-center rounded-full transition-all duration-300 ease-in-out bg-transparent opacity-0 group-hover:opacity-100 hover:scale-[1.2] [&>svg]:opacity-0 hover:[&>svg]:opacity-100 group-hover:[&>svg]:opacity-100"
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
                  className="w-[13px] h-[18px] order-1 opacity-0 transition-all duration-300 ease-in-out cursor-grab group-hover:opacity-50 hover:opacity-100"
                  onMouseDown={handleMouseDown}
                  onMouseUp={(e) => handleMouseUp(e as unknown as React.DragEvent)}
                >
                  <img src={drag} alt="drag icon" className="w-[13px] h-[18px]" draggable="false" />
                </div>
              </div>
            );
          })}

          <button
            className="ml-[25px] bg-none h-[29px] flex items-center gap-[10px] addIcon hover:[&>span]:opacity-100"
            onClick={(e) => handleAddbutton(e)}
          >
            <PlusIcon className="h-[17px] w-[17px] stroke-white border border-black bg-black rounded-full addIcon" />
            <span className="addIcon opacity-0">Add task</span>
          </button>
        </div>
      </div>
    </div>
  );
}
