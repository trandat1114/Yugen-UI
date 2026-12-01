"use client";

/**
 * Chuỗi giao diện có sẵn của PresenceBadge — tên trạng thái đọc cho trình đọc màn hình (Persona dùng chung).
 * Đổi qua `messages.presenceBadge` của YugenProvider.
 */
export interface PresenceBadgeMessages {
  available: string;
  away: string;
  busy: string;
  doNotDisturb: string;
  offline: string;
  /** Cũng được nối sau trạng thái chính (viết thường) khi bật `outOfOffice`. */
  outOfOffice: string;
  blocked: string;
  unknown: string;
}

declare module "../YugenProvider/context" {
  interface YugenMessages {
    presenceBadge: PresenceBadgeMessages;
  }
}

export const presenceBadgeMessagesVi: PresenceBadgeMessages = {
  available: "Có mặt",
  away: "Vắng mặt",
  busy: "Bận",
  doNotDisturb: "Không làm phiền",
  offline: "Ngoại tuyến",
  outOfOffice: "Không ở văn phòng",
  blocked: "Đã chặn",
  unknown: "Không xác định",
};

export const presenceBadgeMessagesEn: PresenceBadgeMessages = {
  available: "Available",
  away: "Away",
  busy: "Busy",
  doNotDisturb: "Do not disturb",
  offline: "Offline",
  outOfOffice: "Out of office",
  blocked: "Blocked",
  unknown: "Unknown",
};

/** @deprecated Use `presenceBadgeMessagesVi` (Vietnamese) or `presenceBadgeMessagesEn`. Will be removed in v1.0.0. */
export const presenceBadgeMessages = presenceBadgeMessagesVi;
