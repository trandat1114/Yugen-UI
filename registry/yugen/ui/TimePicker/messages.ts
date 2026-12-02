"use client";

/** Chuỗi giao diện có sẵn của TimePicker. Đổi qua `messages.timePicker` của YugenProvider. */
export interface TimePickerMessages {
  /** Placeholder của ô nhập. */
  placeholder: string;
  /** Nội dung khi khoảng giờ rỗng. */
  noOptions: string;
  /** aria-label của danh sách giờ khi ô nhập không có nhãn riêng. */
  listLabel: string;
  /** aria-label nút mũi tên khi danh sách đang mở. */
  closeList: string;
  /** aria-label nút mũi tên khi danh sách đang đóng. */
  openList: string;
}

declare module "../YugenProvider/context" {
  interface YugenMessages {
    timePicker: TimePickerMessages;
  }
}

export const timePickerMessagesVi: TimePickerMessages = {
  placeholder: "Chọn giờ…",
  noOptions: "Không có giờ phù hợp",
  listLabel: "Chọn giờ",
  closeList: "Đóng danh sách giờ",
  openList: "Mở danh sách giờ",
};

export const timePickerMessagesEn: TimePickerMessages = {
  placeholder: "Select a time…",
  noOptions: "No matching times",
  listLabel: "Select a time",
  closeList: "Close time list",
  openList: "Open time list",
};

/** @deprecated Use `timePickerMessagesVi` (Vietnamese) or `timePickerMessagesEn`. Will be removed in v1.0.0. */
export const timePickerMessages = timePickerMessagesVi;
