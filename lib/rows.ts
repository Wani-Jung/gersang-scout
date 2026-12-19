// 격자 위쪽의 체크 줄(접속·미션 …) 설정. 화면과 분리해서 시험하기 쉽게 둔다.

export type CheckRow = { id: string; label: string }; // label 이 빈칸이면 글자 없이 체크만

/** 접속·미션 줄의 체크는 예전부터 쓰던 저장 키를 그대로 쓴다. 'mission' 줄의 체크 수가 '임무' 수다. */
export const LOGIN_ROW_ID = 'login';
export const MISSION_ROW_ID = 'mission';

export const MAX_ROWS = 5;
export const MAX_LABEL = 3; // 칸 폭 안에 체크 표시와 나란히 들어가는 길이

export const DEFAULT_ROWS: CheckRow[] = [
  { id: LOGIN_ROW_ID, label: '접속' },
  { id: MISSION_ROW_ID, label: '미션' },
];

/**
 * 폰에 저장된 값(모양을 믿을 수 없음)을 줄 목록으로 맞춘다.
 * 배열이 아니면 기본 두 줄. 빈 배열은 '줄 없음'으로 존중한다. 이상하거나 id 가 겹치는 항목은 버린다.
 */
export function normalizeRows(raw: unknown): CheckRow[] {
  if (!Array.isArray(raw)) return DEFAULT_ROWS.map((r) => ({ ...r }));
  const seen = new Set<string>();
  const out: CheckRow[] = [];
  for (const it of raw) {
    const id: unknown = it?.id;
    if (typeof id !== 'string' || id === '' || seen.has(id)) continue;
    seen.add(id);
    out.push({ id, label: typeof it.label === 'string' ? it.label.slice(0, MAX_LABEL) : '' });
  }
  return out.slice(0, MAX_ROWS);
}
