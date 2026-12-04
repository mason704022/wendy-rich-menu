import { getMember } from "./memberService.js";
import { syncMemberToSheetSafe } from "./googleSheetsService.js";

/** 堂數變更後，將該會員整列（A～I，含現有堂數）同步至試算表 */
export function syncMemberSessionsToSheetSafe(lineUserId: string): void {
  const member = getMember(lineUserId);
  if (member) syncMemberToSheetSafe(member);
}