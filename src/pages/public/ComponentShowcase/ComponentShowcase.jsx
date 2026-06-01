import { useState, useRef } from 'react';
import {
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Switch,
  Card,
  Badge,
  Avatar,
} from '../../../components/ui';
import {
  Modal,
  Table,
  Pagination,
  EmptyState,
  Loader,
  Tooltip,
  Dropdown,
  Skeleton,
  Alert,
  Toast,
  ToastProvider,
  useToast,
  ConfirmDialog,
  SearchBar,
  StatsCard,
  ChartCard,
  Breadcrumb,
} from '../../../components/common';
import { useTheme } from '../../../contexts/ThemeContext';
import styles from './ComponentShowcase.module.css';

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const DashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="9"/>
    <rect x="14" y="3" width="7" height="5"/>
    <rect x="14" y="12" width="7" height="9"/>
    <rect x="3" y="16" width="7" height="5"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const FolderIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
);

const SectionTitle = ({ children, id }) => (
  <div className={styles.sectionTitle} id={id}>
    <h2>{children}</h2>
  </div>
);

const PropsTable = ({ rows }) => (
  <table className={styles.propsTable}>
    <thead>
      <tr><th>Prop</th><th>Type</th><th>Default</th><th>Mô tả</th></tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.prop}>
          <td><code>{r.prop}</code></td>
          <td><code>{r.type}</code></td>
          <td><code>{r.default}</code></td>
          <td>{r.desc}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ToastDemo = () => {
  const { toast } = useToast();
  return (
    <div className={styles.demoRow}>
      <Button variant="success" onClick={() => toast('Thao tác thành công!', { variant: 'success' })}>
        Success Toast
      </Button>
      <Button variant="danger" onClick={() => toast('Đã xảy ra lỗi!', { variant: 'error' })}>
        Error Toast
      </Button>
      <Button variant="warning" onClick={() => toast('Cảnh báo: Kiểm tra lại thông tin!', { variant: 'warning' })}>
        Warning Toast
      </Button>
      <Button variant="primary" onClick={() => toast('Thông tin cập nhật mới!', { variant: 'info' })}>
        Info Toast
      </Button>
    </div>
  );
};

const ConfirmDialogDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.demoRow}>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Mở Confirm Dialog
      </Button>
      <ConfirmDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa học sinh này không? Hành động này không thể hoàn tác."
        confirmText="Xóa"
        cancelText="Hủy"
        variant="danger"
      />
    </div>
  );
};

const DropdownDemo = () => {
  const items = [
    { label: 'Hồ sơ', onClick: () => alert('Hồ sơ') },
    { label: 'Cài đặt', onClick: () => alert('Cài đặt') },
    { divider: true },
    { label: 'Đăng xuất', onClick: () => alert('Đăng xuất'), disabled: true },
  ];
  return (
    <div className={styles.demoRow}>
      <Dropdown trigger={<Button variant="primary">Mở Dropdown</Button>} items={items}>
        <Button variant="outline">Dropdown với Icon</Button>
      </Dropdown>
    </div>
  );
};

const TooltipDemo = () => (
  <div className={styles.demoRow}>
    <Tooltip content="Đây là tooltip phía trên" position="top">
      <Button variant="outline" size="sm">Tooltip Top</Button>
    </Tooltip>
    <Tooltip content="Tooltip bên phải" position="right">
      <Button variant="outline" size="sm">Tooltip Right</Button>
    </Tooltip>
    <Tooltip content="Tooltip bên dưới" position="bottom">
      <Button variant="outline" size="sm">Tooltip Bottom</Button>
    </Tooltip>
    <Tooltip content="Tooltip bên trái" position="left">
      <Button variant="outline" size="sm">Tooltip Left</Button>
    </Tooltip>
  </div>
);

const SearchBarDemo = () => {
  const [value, setValue] = useState('');
  return (
    <div className={styles.demoRow}>
      <SearchBar
        value={value}
        onChange={setValue}
        placeholder="Tìm kiếm học sinh..."
        onClear={() => setValue('')}
        debounce={300}
      />
    </div>
  );
};

const ModalDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.demoRow}>
      <Button variant="primary" onClick={() => setOpen(true)}>Mở Modal</Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Chi tiết học sinh"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Hủy</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Lưu</Button>
          </>
        }
      >
        <p>Đây là nội dung của modal. Bạn có thể đặt bất kỳ component nào vào đây.</p>
        <Input label="Họ và tên" placeholder="Nhập họ và tên" />
        <Input label="Email" type="email" placeholder="Nhập email" />
      </Modal>
    </div>
  );
};

const AvatarGroupDemo = () => {
  const users = [
    { name: 'Nguyễn Văn A' },
    { name: 'Trần Thị B' },
    { name: 'Lê Văn C' },
    { name: 'Phạm Thị D' },
    { name: 'Hoàng Văn E' },
  ];
  return (
    <div className={styles.demoRow}>
      <Avatar.Group max={3} size="sm">
        {users.map((u, i) => <Avatar key={i} name={u.name} size="sm" />)}
      </Avatar.Group>
      <Avatar.Group max={3} size="md">
        {users.map((u, i) => <Avatar key={i} name={u.name} size="md" />)}
      </Avatar.Group>
      <Avatar.Group max={3} size="lg">
        {users.map((u, i) => <Avatar key={i} name={u.name} size="lg" />)}
      </Avatar.Group>
    </div>
  );
};

const TableDemo = () => {
  const columns = [
    { key: 'name', title: 'Họ tên', sortable: true },
    { key: 'class', title: 'Lớp', sortable: true },
    { key: 'score', title: 'Điểm TB', sortable: true, render: (val) => <strong style={{ color: val >= 8 ? 'var(--color-success)' : val >= 5 ? 'var(--color-warning)' : 'var(--color-danger)' }}>{val}</strong> },
    { key: 'status', title: 'Trạng thái', render: (_, row) => <Badge variant={row.status === 'Tốt' ? 'success' : 'warning'}>{row.status}</Badge> },
  ];
  const data = [
    { id: 1, name: 'Nguyễn Văn Minh', class: '10A1', score: 8.5, status: 'Tốt' },
    { id: 2, name: 'Trần Thị Lan', class: '10A2', score: 7.2, status: 'Tốt' },
    { id: 3, name: 'Lê Văn Hùng', class: '11A1', score: 5.8, status: 'Trung bình' },
    { id: 4, name: 'Phạm Thị Hoa', class: '11A2', score: 9.1, status: 'Tốt' },
    { id: 5, name: 'Hoàng Văn Nam', class: '12A1', score: 4.2, status: 'Yếu' },
  ];
  const [sortCol, setSortCol] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const handleSort = (col, dir) => { setSortCol(col); setSortDir(dir); };
  return (
    <Table columns={columns} data={data} onSort={handleSort} sortColumn={sortCol} sortDirection={sortDir} striped hoverable />
  );
};

const PaginationDemo = () => {
  const [page, setPage] = useState(1);
  return <Pagination currentPage={page} totalPages={10} totalItems={97} pageSize={10} onPageChange={setPage} />;
};

const SkeletonDemo = () => (
  <div className={styles.demoGrid3}>
    <Skeleton.Card />
    <Skeleton.Table rows={3} columns={4} />
    <Skeleton.Text lines={3} />
  </div>
);

const StatsCardDemo = () => (
  <div className={styles.statsGrid}>
    <StatsCard title="Tổng học sinh" value={1542} icon={<UsersIcon />} trend={12} trendLabel="So với tháng trước" color="primary" />
    <StatsCard title="Số lớp học" value={48} icon={<DashboardIcon />} trend={-3} trendLabel="So với tháng trước" color="secondary" />
    <StatsCard title="Sách thư viện" value={4820} icon={<BookIcon />} color="success" />
    <StatsCard title="Học phí thu" value={125000000} icon={<DollarIcon />} trend={8} trendLabel="So với tháng trước" color="warning" />
  </div>
);

const ChartCardDemo = () => {
  const chartData = {
    labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'],
    datasets: [{
      label: 'Số học sinh',
      data: [120, 125, 128, 132, 130, 135],
      borderColor: '#4F46E5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      fill: true,
      tension: 0.4,
    }],
  };
  return (
    <ChartCard title="Số học sinh theo tháng" subtitle="Năm học 2025-2026">
      <div className={styles.chartPlaceholder}>
        <TrendingUpIcon />
        <p>Chart.js Chart sẽ được render ở đây</p>
        <code>{`import { Line } from 'react-chartjs-2'`}</code>
      </div>
    </ChartCard>
  );
};

const ComponentShowcase = () => {
  const { theme, toggleTheme } = useTheme();
  const [inputVal, setInputVal] = useState('');
  const [textareaVal, setTextareaVal] = useState('');
  const [selectVal, setSelectVal] = useState('');
  const [checkVal, setCheckVal] = useState(false);
  const [radioVal, setRadioVal] = useState('option1');
  const [switchVal, setSwitchVal] = useState(false);
  const [selectedBadges, setSelectedBadges] = useState(['primary', 'success']);
  const [showAlert, setShowAlert] = useState(true);
  const [showEmpty, setShowEmpty] = useState(true);

  const navItems = [
    { label: 'Giới thiệu', onClick: () => {} },
    { label: 'Components', onClick: () => {} },
    { label: 'Button', onClick: () => {} },
  ];

  return (
    <div className={styles.showcase}>
      {/* Page Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1>Akademi Component Library</h1>
            <p>Hệ thống Design System hoàn chỉnh - Giai đoạn 3</p>
          </div>
          <div className={styles.headerActions}>
            <span className={styles.themeLabel}>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            <Switch checked={theme === 'dark'} onChange={toggleTheme} />
            <Button variant="outline" size="sm" onClick={() => window.open('/', '_blank')}>
              Tài liệu
            </Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className={styles.breadcrumbWrapper}>
        <Breadcrumb />
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <a href="#colors">Màu sắc</a>
        <a href="#typography">Kiểu chữ</a>
        <a href="#button">Button</a>
        <a href="#input">Input</a>
        <a href="#textarea">Textarea</a>
        <a href="#select">Select</a>
        <a href="#checkbox">Checkbox</a>
        <a href="#radio">Radio</a>
        <a href="#switch">Switch</a>
        <a href="#card">Card</a>
        <a href="#badge">Badge</a>
        <a href="#avatar">Avatar</a>
        <a href="#modal">Modal</a>
        <a href="#table">Table</a>
        <a href="#pagination">Pagination</a>
        <a href="#alert">Alert</a>
        <a href="#tooltip">Tooltip</a>
        <a href="#dropdown">Dropdown</a>
        <a href="#skeleton">Skeleton</a>
        <a href="#empty">Empty State</a>
        <a href="#loader">Loader</a>
        <a href="#toast">Toast</a>
        <a href="#confirm">Confirm Dialog</a>
        <a href="#search">SearchBar</a>
        <a href="#stats">StatsCard</a>
        <a href="#chart">ChartCard</a>
      </nav>

      <div className={styles.content}>
        {/* Colors */}
        <section id="colors">
          <SectionTitle id="colors">Color System</SectionTitle>
          <div className={styles.colorGrid}>
            <div className={styles.colorItem} style={{ background: '#4F46E5' }}><span>Primary</span><code>#4F46E5</code></div>
            <div className={styles.colorItem} style={{ background: '#8B5CF6' }}><span>Secondary</span><code>#8B5CF6</code></div>
            <div className={styles.colorItem} style={{ background: '#10B981' }}><span>Success</span><code>#10B981</code></div>
            <div className={styles.colorItem} style={{ background: '#F59E0B' }}><span>Warning</span><code>#F59E0B</code></div>
            <div className={styles.colorItem} style={{ background: '#EF4444' }}><span>Danger</span><code>#EF4444</code></div>
            <div className={styles.colorItem} style={{ background: '#06B6D4' }}><span>Info</span><code>#06B6D4</code></div>
            <div className={styles.colorItem} style={{ background: '#0F172A' }}><span>Dark BG</span><code>#0F172A</code></div>
            <div className={styles.colorItem} style={{ background: '#F8FAFC', color: '#0F172A' }}><span>Light BG</span><code>#F8FAFC</code></div>
          </div>
        </section>

        {/* Typography */}
        <section id="typography">
          <SectionTitle>Typography</SectionTitle>
          <div className={styles.typeShowcase}>
            <h1>Heading 1 - Tiêu đề chính</h1>
            <h2>Heading 2 - Tiêu đề phụ</h2>
            <h3>Heading 3 - Tiêu đề mục</h3>
            <h4>Heading 4 - Tiêu đề nhỏ</h4>
            <h5>Heading 5 - Tiêu đề phụ</h5>
            <h6>Heading 6 - Tiêu đề nhỏ nhất</h6>
            <p className="body-lg">Body Large - Đoạn văn dẫn nhập, thường dùng cho giới thiệu.</p>
            <p className="body-md">Body Medium - Đoạn văn mặc định, kích thước chuẩn.</p>
            <p className="body-sm">Body Small - Văn bản phụ, mô tả chi tiết.</p>
            <p className="caption">Caption - Nhãn nhỏ, chú thích.</p>
          </div>
        </section>

        {/* Button */}
        <section id="button">
          <SectionTitle>Button</SectionTitle>
          <PropsTable rows={[
            { prop: 'variant', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline' | 'ghost'", default: "'primary'", desc: 'Biến thể màu sắc' },
            { prop: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Kích thước nút' },
            { prop: 'loading', type: 'boolean', default: 'false', desc: 'Trạng thái loading' },
            { prop: 'disabled', type: 'boolean', default: 'false', desc: 'Trạng thái vô hiệu hóa' },
            { prop: 'fullWidth', type: 'boolean', default: 'false', desc: 'Chiều rộng 100%' },
            { prop: 'icon', type: 'Component', default: '-', desc: 'Icon (lucide-react hoặc SVG)' },
            { prop: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Vị trí icon' },
          ]} />
          <div className={styles.demoSection}>
            <h4>Variants</h4>
            <div className={styles.demoRow}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <h4>Sizes</h4>
            <div className={styles.demoRow}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <h4>States</h4>
            <div className={styles.demoRow}>
              <Button variant="primary" loading>Loading</Button>
              <Button variant="primary" disabled>Disabled</Button>
              <Button variant="primary" fullWidth>Full Width</Button>
            </div>
            <h4>With Icons</h4>
            <div className={styles.demoRow}>
              <Button variant="primary" icon={EditIcon}>Sửa</Button>
              <Button variant="danger" icon={TrashIcon} iconPosition="right">Xóa</Button>
              <Button variant="outline" icon={UsersIcon}>Icon Only</Button>
            </div>
          </div>
        </section>

        {/* Input */}
        <section id="input">
          <SectionTitle>Input</SectionTitle>
          <PropsTable rows={[
            { prop: 'label', type: 'string', default: '-', desc: 'Nhãn input' },
            { prop: 'error', type: 'string', default: '-', desc: 'Thông báo lỗi' },
            { prop: 'helper', type: 'string', default: '-', desc: 'Text hướng dẫn' },
            { prop: 'type', type: "'text' | 'email' | 'password' | 'number' | ...", default: "'text'", desc: 'Loại input' },
            { prop: 'required', type: 'boolean', default: 'false', desc: 'Bắt buộc nhập' },
            { prop: 'disabled', type: 'boolean', default: 'false', desc: 'Trạng thái vô hiệu hóa' },
            { prop: 'showCount', type: 'boolean', default: 'false', desc: 'Hiển thị số ký tự' },
            { prop: 'maxLength', type: 'number', default: '-', desc: 'Số ký tự tối đa' },
          ]} />
          <div className={styles.demoGrid2}>
            <Input label="Họ và tên" placeholder="Nhập họ và tên" value={inputVal} onChange={(e) => setInputVal(e.target.value)} required />
            <Input label="Email" type="email" placeholder="email@akademi.vn" />
            <Input label="Mật khẩu" type="password" placeholder="Nhập mật khẩu" />
            <Input label="Số điện thoại" type="number" placeholder="0xxx xxx xxx" />
            <Input label="Với icon" placeholder="Tìm kiếm..." icon={SearchIcon} />
            <Input label="Với error" placeholder="Nhập giá trị" error="Giá trị không hợp lệ" />
            <Input label="Với helper" placeholder="Nhập giá trị" helper="Độ dài tối thiểu 8 ký tự" />
            <Input label="Disabled" placeholder="Không thể nhập" disabled />
            <Input label="Với số ký tự" placeholder="Nhập mô tả" showCount maxLength={100} value={inputVal} onChange={(e) => setInputVal(e.target.value)} />
          </div>
        </section>

        {/* Textarea */}
        <section id="textarea">
          <SectionTitle>Textarea</SectionTitle>
          <div className={styles.demoGrid2}>
            <Textarea label="Mô tả" placeholder="Nhập mô tả chi tiết..." value={textareaVal} onChange={(e) => setTextareaVal(e.target.value)} rows={3} />
            <Textarea label="Với counter" placeholder="Nhập nội dung..." showCount maxLength={200} rows={3} />
            <Textarea label="Auto height" placeholder="Tự động co giãn..." autoHeight rows={2} />
            <Textarea label="Error state" placeholder="Lỗi..." error="Trường này bắt buộc" required />
          </div>
        </section>

        {/* Select */}
        <section id="select">
          <SectionTitle>Select</SectionTitle>
          <div className={styles.demoGrid2}>
            <Select
              label="Chọn lớp học"
              placeholder="-- Chọn lớp --"
              options={[
                { value: '10a1', label: '10A1' },
                { value: '10a2', label: '10A2' },
                { value: '11a1', label: '11A1' },
                { value: '11a2', label: '11A2' },
              ]}
              value={selectVal}
              onChange={setSelectVal}
            />
            <Select
              label="Chọn trạng thái"
              options={['Đang học', 'Nghỉ học', 'Tốt nghiệp']}
              placeholder="-- Chọn trạng thái --"
            />
            <Select
              label="Error state"
              options={['Option 1', 'Option 2']}
              error="Vui lòng chọn một giá trị"
            />
            <Select
              label="Disabled"
              options={['Option A', 'Option B']}
              disabled
              placeholder="Không khả dụng"
            />
          </div>
        </section>

        {/* Checkbox */}
        <section id="checkbox">
          <SectionTitle>Checkbox</SectionTitle>
          <div className={styles.demoRow}>
            <Checkbox
              label="Tôi đồng ý với các điều khoản sử dụng"
              checked={checkVal}
              onChange={(e) => setCheckVal(e.target.checked)}
            />
          </div>
          <div className={styles.demoRow}>
            <Checkbox label="Checked" checked readOnly />
            <Checkbox label="Unchecked" />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled checked" checked disabled />
          </div>
        </section>

        {/* Radio */}
        <section id="radio">
          <SectionTitle>Radio</SectionTitle>
          <div className={styles.demoRow}>
            <Radio
              name="demo-radio"
              label="Học sinh"
              value="student"
              checked={radioVal === 'student'}
              onChange={(e) => setRadioVal(e.target.value)}
            />
            <Radio
              name="demo-radio"
              label="Giáo viên"
              value="teacher"
              checked={radioVal === 'teacher'}
              onChange={(e) => setRadioVal(e.target.value)}
            />
            <Radio
              name="demo-radio"
              label="Quản trị"
              value="admin"
              checked={radioVal === 'admin'}
              onChange={(e) => setRadioVal(e.target.value)}
            />
            <Radio label="Disabled radio" disabled />
          </div>
        </section>

        {/* Switch */}
        <section id="switch">
          <SectionTitle>Switch</SectionTitle>
          <div className={styles.demoRow}>
            <Switch checked={switchVal} onChange={setSwitchVal} label="Dark Mode" />
            <Switch checked label="Enabled" />
            <Switch label="With label" />
            <Switch disabled />
            <Switch checked disabled />
            <Switch size="sm" checked label="Small size" />
          </div>
        </section>

        {/* Card */}
        <section id="card">
          <SectionTitle>Card</SectionTitle>
          <div className={styles.demoGrid3}>
            <Card>
              <Card.Header title="Thẻ cơ bản" actions={<Button size="sm" variant="outline">Xem</Button>} />
              <Card.Body>
                <p>Đây là nội dung của thẻ cơ bản. Card là component dùng để nhóm nội dung liên quan.</p>
              </Card.Body>
              <Card.Footer>
                <Button size="sm" variant="ghost">Hủy</Button>
                <Button size="sm" variant="primary">Lưu</Button>
              </Card.Footer>
            </Card>
            <Card hoverable>
              <Card.Header title="Thẻ hoverable" icon={UsersIcon} />
              <Card.Body>
                <p>Thẻ này có hiệu ứng hover với animation mượt mà.</p>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header title="Thông tin học sinh" />
              <Card.Body>
                <p><strong>Nguyễn Văn Minh</strong></p>
                <p className="caption">Lớp: 10A1 | Điểm TB: 8.5</p>
              </Card.Body>
            </Card>
          </div>
        </section>

        {/* Badge */}
        <section id="badge">
          <SectionTitle>Badge</SectionTitle>
          <div className={styles.demoRow}>
            <Badge variant="default">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="error">Error</Badge>
          </div>
          <div className={styles.demoRow}>
            <Badge variant="success" size="sm">Small</Badge>
            <Badge variant="success" size="md">Medium</Badge>
            <Badge variant="success" size="lg">Large</Badge>
          </div>
          <div className={styles.demoRow}>
            <Badge variant="success" dot>With dot</Badge>
            <Badge variant="primary" icon={UsersIcon}>With icon</Badge>
            <Badge variant="danger" removable onRemove={() => setSelectedBadges(b => b.filter(x => x !== 'primary'))}>Removable</Badge>
          </div>
        </section>

        {/* Avatar */}
        <section id="avatar">
          <SectionTitle>Avatar</SectionTitle>
          <h4>Sizes</h4>
          <div className={styles.demoRow}>
            <Avatar name="Nguyễn Văn A" size="2xs" />
            <Avatar name="Trần Thị B" size="xs" />
            <Avatar name="Lê Văn C" size="sm" />
            <Avatar name="Phạm Thị D" size="md" />
            <Avatar name="Hoàng Văn E" size="lg" />
            <Avatar name="Vũ Thị F" size="xl" />
            <Avatar name="Đặng Văn G" size="2xl" />
          </div>
          <h4>Shapes & Status</h4>
          <div className={styles.demoRow}>
            <Avatar name="Tròn" size="lg" />
            <Avatar name="Vuông" size="lg" shape="square" />
            <Avatar name="Online" size="lg" status="online" />
            <Avatar name="Offline" size="lg" status="offline" />
            <Avatar name="Busy" size="lg" status="busy" />
            <Avatar name="Away" size="lg" status="away" />
          </div>
          <h4>Avatar Group</h4>
          <AvatarGroupDemo />
        </section>

        {/* Modal */}
        <section id="modal">
          <SectionTitle>Modal</SectionTitle>
          <ModalDemo />
        </section>

        {/* Table */}
        <section id="table">
          <SectionTitle>Table</SectionTitle>
          <TableDemo />
        </section>

        {/* Pagination */}
        <section id="pagination">
          <SectionTitle>Pagination</SectionTitle>
          <PaginationDemo />
        </section>

        {/* Alert */}
        <section id="alert">
          <SectionTitle>Alert</SectionTitle>
          <div className={styles.demoStack}>
            <Alert variant="success" title="Thành công" message="Hồ sơ đã được cập nhật thành công." dismissible onDismiss={() => setShowAlert(false)} />
            {showAlert && <Alert variant="info" title="Thông báo" message="Lịch thi sẽ được công bố vào ngày mai." dismissible onDismiss={() => setShowAlert(false)} />}
            <Alert variant="warning" title="Cảnh báo" message="Học phí chưa được thanh toán. Vui lòng thanh toán trước ngày 15." />
            <Alert variant="danger" title="Lỗi" message="Không thể kết nối máy chủ. Vui lòng thử lại sau." />
          </div>
        </section>

        {/* Tooltip */}
        <section id="tooltip">
          <SectionTitle>Tooltip</SectionTitle>
          <TooltipDemo />
        </section>

        {/* Dropdown */}
        <section id="dropdown">
          <SectionTitle>Dropdown</SectionTitle>
          <DropdownDemo />
        </section>

        {/* Skeleton */}
        <section id="skeleton">
          <SectionTitle>Skeleton</SectionTitle>
          <SkeletonDemo />
        </section>

        {/* Empty State */}
        <section id="empty">
          <SectionTitle>Empty State</SectionTitle>
          <div className={styles.demoStack}>
            <EmptyState
              icon={FolderIcon}
              title="Không có dữ liệu"
              description="Hiện chưa có học sinh nào trong hệ thống. Bắt đầu bằng cách thêm học sinh mới."
              action="Thêm học sinh"
              onAction={() => alert('Add student')}
            />
          </div>
        </section>

        {/* Loader */}
        <section id="loader">
          <SectionTitle>Loader</SectionTitle>
          <div className={styles.demoRow}>
            <Loader size="xs" />
            <Loader size="sm" />
            <Loader size="md" />
            <Loader size="lg" />
            <Loader size="xl" />
          </div>
        </section>

        {/* Toast */}
        <section id="toast">
          <SectionTitle>Toast</SectionTitle>
          <ToastProvider>
            <ToastDemo />
          </ToastProvider>
        </section>

        {/* Confirm Dialog */}
        <section id="confirm">
          <SectionTitle>Confirm Dialog</SectionTitle>
          <ConfirmDialogDemo />
        </section>

        {/* SearchBar */}
        <section id="search">
          <SectionTitle>SearchBar</SectionTitle>
          <SearchBarDemo />
        </section>

        {/* StatsCard */}
        <section id="stats">
          <SectionTitle>StatsCard</SectionTitle>
          <StatsCardDemo />
        </section>

        {/* ChartCard */}
        <section id="chart">
          <SectionTitle>ChartCard</SectionTitle>
          <div className={styles.chartGrid}>
            <ChartCard title="Biểu đồ điểm" subtitle="Theo tháng">
              <div className={styles.chartPlaceholder}>
                <TrendingUpIcon />
                <p>Chart.js Chart</p>
              </div>
            </ChartCard>
          </div>
        </section>

        {/* Breadcrumb */}
        <section id="breadcrumb">
          <SectionTitle>Breadcrumb</SectionTitle>
          <div className={styles.demoRow}>
            <Breadcrumb
              items={[
                { label: 'Trang chủ', path: '/' },
                { label: 'Quản lý', path: '/admin' },
                { label: 'Học sinh', path: '/admin/students' },
                { label: 'Chi tiết học sinh' },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentShowcase;
