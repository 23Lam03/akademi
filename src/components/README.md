# Akademi Component Library - Design System Documentation

Hệ thống Design System và Component Library hoàn chỉnh cho **Akademi - School Management System**.

## Mục lục

- [Quick Start](#quick-start)
- [Design Tokens](#design-tokens)
- [UI Components](#ui-components)
- [Common Components](#common-components)
- [Usage Examples](#usage-examples)

---

## Quick Start

### Import

```jsx
// UI Components
import { Button, Input, Card, Badge, Avatar } from '@/components/ui';

// Common Components
import { Modal, Table, Pagination, Toast, ToastProvider } from '@/components/common';
```

### Setup Provider

```jsx
// App.jsx
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './components/common';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        {/* Your app content */}
      </ToastProvider>
    </ThemeProvider>
  );
}
```

---

## Design Tokens

### CSS Variables

Tất cả design tokens được định nghĩa trong `src/styles/`:

| File | Mô tả |
|------|--------|
| `variables.css` | Color system, spacing, shadows, transitions, z-index |
| `typography.css` | Font scale, heading styles, text utilities |
| `spacing.css` | Spacing utilities (p-*, m-*, gap-*) |
| `globals.css` | Reset, base styles, animations, responsive utilities |

### Color System

```css
/* Primary */
--color-primary: #4F46E5
--color-primary-hover: #4338CA

/* Secondary */
--color-secondary: #8B5CF6

/* Status */
--color-success: #10B981
--color-warning: #F59E0B
--color-danger: #EF4444
--color-error: #EF4444
--color-info: #06B6D4
```

### Dark Mode

Dark mode được kích hoạt qua `data-theme="dark"` trên `documentElement`. Tự động áp dụng khi sử dụng `ThemeProvider`.

---

## UI Components

### Button

```jsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" loading={false} disabled={false}>
  Nút bấm
</Button>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `variant` | `'primary' \| 'secondary' \| 'success' \| 'danger' \| 'warning' \| 'outline' \| 'ghost'` | `'primary'` | Biến thể màu |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Kích thước |
| `loading` | `boolean` | `false` | Trạng thái loading |
| `disabled` | `boolean` | `false` | Vô hiệu hóa |
| `fullWidth` | `boolean` | `false` | Chiều rộng 100% |
| `icon` | `Component` | - | Icon (SVG hoặc lucide-react) |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Vị trí icon |
| `onClick` | `function` | - | Handler khi click |

### Input

```jsx
import { Input } from '@/components/ui';

<Input
  label="Họ và tên"
  placeholder="Nhập họ và tên"
  type="text"
  error=""
  helper=""
  required={false}
  disabled={false}
/>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `label` | `string` | - | Nhãn input |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| ...` | `'text'` | Loại input |
| `error` | `string` | - | Thông báo lỗi |
| `helper` | `string` | - | Text hướng dẫn |
| `required` | `boolean` | `false` | Bắt buộc nhập |
| `disabled` | `boolean` | `false` | Vô hiệu hóa |
| `showCount` | `boolean` | `false` | Hiển thị số ký tự |
| `maxLength` | `number` | - | Số ký tự tối đa |
| `icon` | `Component` | - | Icon bên trái |

### Textarea

```jsx
import { Textarea } from '@/components/ui';

<Textarea
  label="Mô tả"
  placeholder="Nhập mô tả..."
  rows={4}
  autoHeight={false}
  showCount={false}
  maxLength={500}
/>
```

### Select

```jsx
import { Select } from '@/components/ui';

<Select
  label="Chọn lớp"
  options={[
    { value: '10a1', label: '10A1' },
    { value: '10a2', label: '10A2' },
  ]}
  value={selected}
  onChange={setSelected}
  placeholder="-- Chọn --"
/>
```

### Checkbox

```jsx
import { Checkbox } from '@/components/ui';

<Checkbox
  label="Tôi đồng ý"
  checked={isChecked}
  onChange={(e) => setChecked(e.target.checked)}
  disabled={false}
/>
```

### Radio

```jsx
import { Radio } from '@/components/ui';

<Radio
  name="role"
  label="Học sinh"
  value="student"
  checked={role === 'student'}
  onChange={(e) => setRole(e.target.value)}
/>
```

### Switch

```jsx
import { Switch } from '@/components/ui';

<Switch
  checked={isDark}
  onChange={setDark}
  label="Dark Mode"
  size="md"
/>
```

### Card

```jsx
import { Card } from '@/components/ui';

<Card hoverable>
  <Card.Header
    title="Tiêu đề"
    subtitle="Mô tả phụ"
    icon={IconComponent}
    actions={<Button size="sm">Xem</Button>}
  />
  <Card.Body>
    Nội dung thẻ
  </Card.Body>
  <Card.Footer divided>
    <Button size="sm" variant="ghost">Hủy</Button>
    <Button size="sm" variant="primary">Lưu</Button>
  </Card.Footer>
</Card>
```

### Badge

```jsx
import { Badge } from '@/components/ui';

<Badge variant="success" size="md" dot removable onRemove={() => {}}>
  Đã hoàn thành
</Badge>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `variant` | `'default' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` | Biến thể |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Kích thước |
| `dot` | `boolean` | `false` | Hiển thị dot |
| `removable` | `boolean` | `false` | Có nút xóa |

### Avatar

```jsx
import { Avatar } from '@/components/ui';

<Avatar
  src="/avatar.jpg"
  name="Nguyễn Văn A"
  size="md"
  shape="circle"
  status="online"
/>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `src` | `string` | - | URL ảnh |
| `name` | `string` | - | Tên để hiển thị initials |
| `size` | `'2xs' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | Kích thước |
| `shape` | `'circle' \| 'square'` | `'circle'` | Hình dạng |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | - | Trạng thái online |

Avatar Group:
```jsx
<Avatar.Group max={4} size="sm">
  {users.map((u, i) => <Avatar key={i} name={u.name} />)}
</Avatar.Group>
```

---

## Common Components

### Modal

```jsx
import { Modal } from '@/components/common';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Tiêu đề Modal"
  size="md"
  footer={
    <>
      <Button variant="outline" onClick={() => setIsOpen(false)}>Hủy</Button>
      <Button variant="primary" onClick={() => setIsOpen(false)}>Lưu</Button>
    </>
  }
>
  Nội dung modal
</Modal>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `isOpen` | `boolean` | - | Hiển thị modal |
| `onClose` | `function` | - | Đóng modal |
| `title` | `string` | - | Tiêu đề |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | Kích thước |
| `footer` | `node` | - | Footer với buttons |
| `closeOnOverlayClick` | `boolean` | `true` | Đóng khi click ngoài |
| `closeOnEsc` | `boolean` | `true` | Đóng khi nhấn ESC |

### Table

```jsx
import { Table } from '@/components/common';

const columns = [
  { key: 'name', title: 'Họ tên', sortable: true },
  { key: 'class', title: 'Lớp' },
  {
    key: 'score',
    title: 'Điểm TB',
    sortable: true,
    render: (val, row) => <strong style={{ color: val >= 8 ? 'green' : 'red' }}>{val}</strong>
  },
];

<Table
  columns={columns}
  data={students}
  onRowClick={(row) => navigate(`/student/${row.id}`)}
  striped
  hoverable
  emptyText="Không có dữ liệu"
/>
```

| Prop | Type | Default | Mô tả |
|------|------|---------|--------|
| `columns` | `Array<{key, title, sortable?, render?}>` | - | Cấu hình cột |
| `data` | `Array` | - | Dữ liệu |
| `onRowClick` | `function` | - | Click vào row |
| `striped` | `boolean` | `false` | Dòng xen kẽ |
| `hoverable` | `boolean` | `true` | Hover effect |

### Pagination

```jsx
import { Pagination } from '@/components/common';

<Pagination
  currentPage={1}
  totalPages={10}
  totalItems={97}
  pageSize={10}
  onPageChange={(page) => setPage(page)}
  onPageSizeChange={(size) => setPageSize(size)}
/>
```

### Alert

```jsx
import { Alert } from '@/components/common';

<Alert
  variant="success"
  title="Thành công"
  message="Hồ sơ đã được cập nhật."
  dismissible
  onDismiss={() => {}}
/>
```

### Toast

```jsx
import { ToastProvider, useToast } from '@/components/common';

function MyComponent() {
  const { toast } = useToast();

  return (
    <Button onClick={() => toast('Thao tác thành công!', { variant: 'success', duration: 3000 })}>
      Click me
    </Button>
  );
}

// Wrap in App.jsx
<ToastProvider>
  <MyComponent />
</ToastProvider>
```

Toast variants: `'success' | 'error' | 'warning' | 'info'`

### ConfirmDialog

```jsx
import { ConfirmDialog } from '@/components/common';

<ConfirmDialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={() => {
    // Xóa dữ liệu
    setIsOpen(false);
  }}
  title="Xác nhận xóa"
  message="Bạn có chắc muốn xóa?"
  confirmText="Xóa"
  cancelText="Hủy"
  variant="danger"
/>
```

### Tooltip

```jsx
import { Tooltip } from '@/components/common';

<Tooltip content="Đây là tooltip" position="top" delay={200}>
  <Button>Hover me</Button>
</Tooltip>
```

Positions: `'top' | 'bottom' | 'left' | 'right'`

### Dropdown

```jsx
import { Dropdown } from '@/components/common';

const items = [
  { label: 'Hồ sơ', onClick: () => {} },
  { label: 'Cài đặt', onClick: () => {} },
  { divider: true },
  { label: 'Đăng xuất', onClick: () => {}, disabled: true },
];

<Dropdown trigger={<Button>Menu</Button>} items={items}>
  <Button>Dropdown trong children</Button>
</Dropdown>
```

### SearchBar

```jsx
import { SearchBar } from '@/components/common';

<SearchBar
  value={search}
  onChange={setSearch}
  onClear={() => setSearch('')}
  placeholder="Tìm kiếm..."
  debounce={300}
/>
```

### StatsCard

```jsx
import { StatsCard } from '@/components/common';
import { UsersIcon } from 'lucide-react';

<StatsCard
  title="Tổng học sinh"
  value={1542}
  icon={<UsersIcon />}
  trend={12}
  trendLabel="So với tháng trước"
  color="primary"
/>
```

### ChartCard

```jsx
import { ChartCard } from '@/components/common';
import { Line } from 'react-chartjs-2';

<ChartCard title="Số học sinh" subtitle="Theo tháng">
  <Line data={chartData} />
</ChartCard>
```

### Breadcrumb

```jsx
import { Breadcrumb } from '@/components/common';

<Breadcrumb
  items={[
    { label: 'Trang chủ', path: '/' },
    { label: 'Quản lý', path: '/admin' },
    { label: 'Chi tiết' },
  ]}
  separator="chevron"
/>
```

### Skeleton

```jsx
import { Skeleton } from '@/components/common';

<Skeleton.Text lines={3} />
<Skeleton.Avatar size="lg" />
<Skeleton.Card />
<Skeleton.Table rows={5} columns={4} />
```

### EmptyState

```jsx
import { EmptyState } from '@/components/common';

<EmptyState
  icon={FolderIcon}
  title="Không có dữ liệu"
  description="Chưa có học sinh nào."
  action="Thêm học sinh"
  onAction={() => {}}
/>
```

### Loader

```jsx
import { Loader } from '@/components/common';

<Loader size="md" text="Đang tải..." />
<Loader.Page text="Đang tải trang..." />
```

---

## Usage Examples

### Form với validation

```jsx
import { Button, Input, Select, Checkbox } from '@/components/ui';

function StudentForm() {
  const [form, setForm] = useState({ name: '', class: '', agreed: false });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Vui lòng nhập họ tên';
    if (!form.class) errs.class = 'Vui lòng chọn lớp';
    if (!form.agreed) errs.agreed = 'Bạn phải đồng ý';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      // Submit logic
    }
  };

  return (
    <div>
      <Input
        label="Họ và tên"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        error={errors.name}
        required
      />
      <Select
        label="Lớp"
        options={['10A1', '10A2', '11A1']}
        value={form.class}
        onChange={(val) => setForm({ ...form, class: val })}
        error={errors.class}
      />
      <Checkbox
        label="Tôi đồng ý với các điều khoản"
        checked={form.agreed}
        onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
      />
      <Button onClick={handleSubmit}>Lưu</Button>
    </div>
  );
}
```

### Data Table với pagination

```jsx
import { Table, Pagination } from '@/components/common';
import { usePagination } from '@/hooks/usePagination';

function StudentList() {
  const { currentPage, pageSize, totalPages, paginatedData, setPage, setPageSize } = usePagination(students, 10);

  const columns = [
    { key: 'name', title: 'Họ tên', sortable: true },
    { key: 'className', title: 'Lớp' },
    { key: 'averageScore', title: 'Điểm TB', sortable: true },
  ];

  return (
    <>
      <Table columns={columns} data={paginatedData} onRowClick={(s) => navigate(`/students/${s.id}`)} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={students.length}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </>
  );
}
```

---

## Dark Mode

Component library hỗ trợ đầy đủ Dark Mode. Sử dụng `ThemeContext`:

```jsx
import { useTheme } from '@/contexts/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>{theme === 'dark' ? 'Light' : 'Dark'}</button>;
}
```

Hoặc dùng `Switch`:

```jsx
import { Switch } from '@/components/ui';
import { useTheme } from '@/contexts/ThemeContext';

function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  return <Switch checked={theme === 'dark'} onChange={toggleTheme} label="Dark Mode" />;
}
```

---

## Responsive Design

Breakpoints:

| Breakpoint | Width | Prefix |
|-----------|-------|--------|
| Mobile | `< 768px` | - |
| Tablet | `768px - 1023px` | md |
| Desktop | `>= 1024px` | lg |

Utilities:

```css
.hide-mobile { display: none; }
.hide-tablet { display: none; }
.hide-desktop { display: none; }
```

---

## Accessibility

Tất cả component đạt tiêu chuẩn WCAG:

- `aria-label` cho buttons không có text
- `htmlFor` / `id` linking cho form controls
- `role` attributes cho custom components
- `aria-invalid`, `aria-describedby` cho error states
- Keyboard navigation đầy đủ
- Focus visible states
