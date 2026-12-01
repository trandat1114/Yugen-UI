"use client";

/** Chuỗi giao diện có sẵn của AvatarGroup. Đổi qua `messages.avatarGroup` của YugenProvider. */
export interface AvatarGroupMessages {
  /** aria-label danh sách thành viên trong popover. */
  list: string;
  /** Tên nút ở dạng pie (mở danh sách đầy đủ). */
  viewAll: (count: number) => string;
  /** Tên nút tràn "+N" / "…". */
  viewMore: (count: number) => string;
}

declare module "../YugenProvider/context" {
  interface YugenMessages {
    avatarGroup: AvatarGroupMessages;
  }
}

export const avatarGroupMessagesVi: AvatarGroupMessages = {
  list: "Danh sách thành viên",
  viewAll: (count) => `Xem ${count} thành viên`,
  viewMore: (count) => `Xem thêm ${count} thành viên`,
};

export const avatarGroupMessagesEn: AvatarGroupMessages = {
  list: "Members",
  viewAll: (count) => (count === 1 ? "View 1 member" : `View ${count} members`),
  viewMore: (count) => (count === 1 ? "View 1 more member" : `View ${count} more members`),
};

/** @deprecated Use `avatarGroupMessagesVi` (Vietnamese) or `avatarGroupMessagesEn`. Will be removed in v1.0.0. */
export const avatarGroupMessages = avatarGroupMessagesVi;
