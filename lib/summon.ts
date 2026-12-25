// 국적 버튼의 보기 순환(이름 → 국적 → 소환)과 칸별 소환 O/X. 화면과 분리해서 시험하기 쉽게 둔다.

export type CellView = 'name' | 'nation' | 'summon';
export const VIEW_LABELS: Record<CellView, string> = { name: '이름', nation: '국적', summon: '소환' };

/** 버튼을 누를 때마다: 이름 → 국적 → 소환 → 이름 */
export const nextView = (v: CellView): CellView => (v === 'name' ? 'nation' : v === 'nation' ? 'summon' : 'name');

export type Mark = '' | 'O' | 'X'; // '' = 아직 안 적음

/** 소환 보기에서 칸을 누를 때마다: 빈칸 → O → X → 빈칸 */
export const nextMark = (m: Mark): Mark => (m === '' ? 'O' : m === 'O' ? 'X' : '');

/** 폰에 저장된 값(모양을 믿을 수 없음)을 [계정][칸] 모양의 O/X 표로 맞춘다. */
export function normalizeSummon(raw: unknown, cols: number, rows: number): Mark[][] {
  return Array.from({ length: cols }, (_, c) =>
    Array.from({ length: rows }, (_, r) => {
      const v = Array.isArray(raw) && Array.isArray(raw[c]) ? raw[c][r] : '';
      return v === 'O' || v === 'X' ? v : '';
    })
  );
}
