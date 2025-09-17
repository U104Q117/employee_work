import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
interface DynamicInputRow {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
}

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [RouterOutlet,
    RouterLinkActive,
    RouterLink,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss'
})
// 定義動態輸入框的介面

export class TestComponent {
   showInputs = false;

  constructor(private router: Router) {}

  // 假別選項的陣列
  leaveTypes = [
    { value: 'sick', label: '病假' },
    { value: 'personal', label: '事假' },
    { value: 'bereavement', label: '喪假' },
    { value: 'annual', label: '特休' },
    { value: 'maternity', label: '產假' },
    { value: 'paternity', label: '陪產假' },
    { value: 'marriage', label: '婚假' }
  ];

  // 主要表單資料
  leaveForm = {
    leaveType: '',
    reason: '',
    hours: '',
    startTime: '',
    endTime: '',
    contactPhone: ''
  };

  selected = '';

  // 動態輸入框陣列
  dynamicInputs: DynamicInputRow[] = [];

  // ID 計數器，確保每個輸入框有唯一 ID
  private nextId = 1;

  // 切換動態輸入框區域的顯示/隱藏
  toggleInputs() {
    this.showInputs = !this.showInputs;

    // 如果是第一次顯示，自動加入一組輸入框
    if (this.showInputs && this.dynamicInputs.length === 0) {
      this.addNewInputRow();
    }
  }

  // 新增一組新的輸入框（日期 + 開始時間 + 結束時間）
  addNewInputRow() {
    const newRow: DynamicInputRow = {
      id: this.nextId++,
      date: '',
      startTime: '',
      endTime: ''
    };

    this.dynamicInputs.push(newRow);
    console.log('新增輸入框組:', newRow);
    console.log('目前所有輸入框:', this.dynamicInputs);
  }

  // 刪除指定的輸入框組
  removeInputRow(id: number) {
    this.dynamicInputs = this.dynamicInputs.filter(row => row.id !== id);
    console.log('刪除輸入框 ID:', id);
    console.log('剩餘輸入框:', this.dynamicInputs);
  }

  // 清除所有動態輸入框
  clearAllInputs() {
    this.dynamicInputs = [];
    console.log('清除所有動態輸入框');
  }

  // 取得所有動態輸入框的資料（用於表單提交）
  getAllDynamicData() {
    return this.dynamicInputs.map(row => ({
      id: row.id,
      date: row.date,
      startTime: row.startTime,
      endTime: row.endTime
    }));
  }

  // 表單提交處理
  onSubmit() {
    const formData = {
      mainForm: this.leaveForm,
      dynamicInputs: this.getAllDynamicData()
    };

    console.log('表單提交資料:', formData);
    // 這裡可以加入 API 呼叫來提交資料
  }

  // 驗證動態輸入框是否都有填寫
  validateDynamicInputs(): boolean {
    return this.dynamicInputs.every(row =>
      row.date && row.startTime && row.endTime
    );
  }
}
