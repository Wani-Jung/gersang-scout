import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { CheckRow, MAX_LABEL, MAX_ROWS, MISSION_ROW_ID } from '@/lib/rows';

type PanelProps = {
  rows: CheckRow[];
  onClose: () => void;
  onSave: (next: CheckRow[]) => void;
};

/** 체크 줄 설정 창의 내용: 줄 추가·삭제, 줄에 붙는 글자 넣기·빼기. 저장을 눌러야 반영된다. */
export function RowEditorPanel({ rows, onClose, onSave }: PanelProps) {
  const [list, setList] = useState<CheckRow[]>(() => rows.map((r) => ({ ...r })));
  const full = list.length >= MAX_ROWS;
  const hasMission = list.some((r) => r.id === MISSION_ROW_ID);

  const add = (row: CheckRow) => setList((l) => (l.length >= MAX_ROWS ? l : [...l, row]));
  const setLabel = (id: string, label: string) => setList((l) => l.map((r) => (r.id === id ? { ...r, label } : r)));
  const remove = (id: string) => setList((l) => l.filter((r) => r.id !== id));

  return (
    <View style={styles.sheet}>
      <Text style={styles.title}>체크 줄 설정</Text>
      <Text style={styles.sub}>줄에 붙는 글자는 {MAX_LABEL}자까지예요. 비우면 글자 없이 체크만 해요.</Text>

      {list.length === 0 && <Text style={styles.empty}>체크 줄이 없어요.</Text>}
      {list.map((r, i) => (
        <View key={r.id} style={styles.row}>
          <Text style={styles.no}>{i + 1}</Text>
          <TextInput
            style={styles.input}
            value={r.label}
            onChangeText={(v) => setLabel(r.id, v)}
            maxLength={MAX_LABEL}
            placeholder="글자 없음"
            placeholderTextColor="#c3cad4"
            accessibilityLabel={`${i + 1}번째 줄 글자`}
          />
          <Text style={styles.note}>{r.id === MISSION_ROW_ID ? '임무 수로 셈' : ''}</Text>
          <Pressable style={styles.delBtn} onPress={() => remove(r.id)} hitSlop={6} accessibilityLabel={`${i + 1}번째 줄 빼기`}>
            <Text style={styles.delText}>✕</Text>
          </Pressable>
        </View>
      ))}

      <View style={styles.addRow}>
        <Pressable
          style={[styles.addBtn, full && styles.off]}
          disabled={full}
          onPress={() => add({ id: `row-${Date.now().toString(36)}-${list.length}`, label: '' })}
        >
          <Text style={styles.addText}>+ 줄 추가</Text>
        </Pressable>
        {!hasMission && (
          <Pressable style={[styles.addBtn, full && styles.off]} disabled={full} onPress={() => add({ id: MISSION_ROW_ID, label: '미션' })}>
            <Text style={styles.addText}>+ 임무 줄 넣기</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.buttons}>
        <Pressable style={styles.ghostBtn} onPress={onClose}>
          <Text style={styles.ghostText}>취소</Text>
        </Pressable>
        <Pressable style={styles.saveBtn} onPress={() => onSave(list.map((r) => ({ ...r, label: r.label.trim() })))}>
          <Text style={styles.saveText}>저장</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function RowEditor({ visible, ...rest }: PanelProps & { visible: boolean }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={rest.onClose}>
      <View style={styles.dim}>{visible && <RowEditorPanel {...rest} />}</View>
    </Modal>
  );
}

const PURPLE = '#6c5ce7';

const styles = StyleSheet.create({
  // 키보드가 올라와도 가려지지 않게 화면 위쪽에 붙인다
  dim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-start', paddingTop: 48, paddingHorizontal: 18 },
  sheet: { backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  sub: { fontSize: 12, color: '#9aa5b1', marginTop: 4, marginBottom: 8 },
  empty: { fontSize: 14, color: '#9aa5b1', textAlign: 'center', paddingVertical: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  no: { width: 20, fontSize: 14, fontWeight: 'bold', color: '#1f2937' },
  input: { width: 96, height: 38, borderWidth: 1.5, borderColor: '#dfe3e8', borderRadius: 8, textAlign: 'center', fontSize: 15, color: '#1f2937', paddingVertical: 0 },
  note: { flex: 1, fontSize: 11, color: PURPLE, marginLeft: 8 },
  delBtn: { width: 34, height: 34, borderRadius: 8, backgroundColor: '#f1f3f7', alignItems: 'center', justifyContent: 'center' },
  delText: { fontSize: 15, fontWeight: 'bold', color: '#6b7280' },
  addRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  addBtn: { flex: 1, borderWidth: 1.5, borderColor: PURPLE, borderStyle: 'dashed', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  addText: { color: PURPLE, fontWeight: 'bold', fontSize: 14 },
  off: { opacity: 0.35 },
  buttons: { flexDirection: 'row', marginTop: 14 },
  ghostBtn: { flex: 1, backgroundColor: '#f1f3f7', borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginRight: 10 },
  ghostText: { color: '#6b7280', fontWeight: 'bold', fontSize: 15 },
  saveBtn: { flex: 1, backgroundColor: PURPLE, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
