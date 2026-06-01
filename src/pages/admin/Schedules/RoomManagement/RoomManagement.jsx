import { useState, useMemo } from 'react';
import { Button, Badge } from '../../../../components/ui';
import Pagination from '../../../../components/common/Pagination/Pagination';
import { useToast } from '../../../../components/common/Toast/ToastContext';
import RoomTable from '../../../../components/schedule/RoomTable/RoomTable';
import RoomFormModal from './RoomFormModal';
import styles from './RoomManagement.module.css';

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const PlusIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const DoorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 21V3h18v18H3z"/>
    <path d="M9 21V10h6v11"/>
    <circle cx="15" cy="15" r="1"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const XCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
  </svg>
);

const ToolIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const RoomManagement = () => {
  const { toast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    status: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);

  const [rooms, setRooms] = useState([
    {
      id: 'room001',
      roomCode: 'A101',
      roomName: 'Phòng học 101',
      type: 'classroom',
      capacity: 40,
      building: 'Tòa A',
      floor: 1,
      equipment: ['projector', 'ac', 'whiteboard'],
      status: 'occupied',
      description: 'Phòng học lớn, có máy chiếu',
    },
    {
      id: 'room002',
      roomCode: 'A102',
      roomName: 'Phòng học 102',
      type: 'classroom',
      capacity: 35,
      building: 'Tòa A',
      floor: 1,
      equipment: ['projector', 'ac', 'whiteboard'],
      status: 'available',
      description: 'Phòng học tiêu chuẩn',
    },
    {
      id: 'room003',
      roomCode: 'A201',
      roomName: 'Phòng thực hành IT',
      type: 'lab',
      capacity: 30,
      building: 'Tòa A',
      floor: 2,
      equipment: ['projector', 'ac', 'computers', 'whiteboard'],
      status: 'occupied',
      description: 'Phòng thực hành máy tính',
    },
    {
      id: 'room004',
      roomCode: 'A202',
      roomName: 'Phòng thí nghiệm Hóa',
      type: 'lab',
      capacity: 30,
      building: 'Tòa A',
      floor: 2,
      equipment: ['projector', 'ac', 'lab_equipment'],
      status: 'available',
      description: 'Phòng thí nghiệm hóa học',
    },
    {
      id: 'room005',
      roomCode: 'B101',
      roomName: 'Phòng học 201',
      type: 'classroom',
      capacity: 45,
      building: 'Tòa B',
      floor: 1,
      equipment: ['projector', 'ac', 'whiteboard'],
      status: 'maintenance',
      description: 'Đang bảo trì',
    },
    {
      id: 'room006',
      roomCode: 'B102',
      roomName: 'Phòng họp 1',
      type: 'meeting',
      capacity: 20,
      building: 'Tòa B',
      floor: 1,
      equipment: ['projector', 'ac', 'video_conference'],
      status: 'available',
      description: 'Phòng họp có trang bị hội nghị video',
    },
    {
      id: 'room007',
      roomCode: 'C101',
      roomName: 'Thư viện',
      type: 'library',
      capacity: 50,
      building: 'Tòa C',
      floor: 1,
      equipment: ['computers', 'ac'],
      status: 'available',
      description: 'Thư viện trường',
    },
    {
      id: 'room008',
      roomCode: 'C102',
      roomName: 'Phòng thể chất',
      type: 'gym',
      capacity: 30,
      building: 'Tòa C',
      floor: 1,
      equipment: ['sports_equipment'],
      status: 'occupied',
      description: 'Phòng tập thể dục',
    },
  ]);

  const stats = useMemo(() => {
    const total = rooms.length;
    const available = rooms.filter(r => r.status === 'available').length;
    const occupied = rooms.filter(r => r.status === 'occupied').length;
    const maintenance = rooms.filter(r => r.status === 'maintenance').length;
    return { total, available, occupied, maintenance };
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    let result = [...rooms];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(r =>
        r.roomCode.toLowerCase().includes(search) ||
        r.roomName.toLowerCase().includes(search) ||
        r.building.toLowerCase().includes(search)
      );
    }

    if (filters.type) {
      result = result.filter(r => r.type === filters.type);
    }

    if (filters.status) {
      result = result.filter(r => r.status === filters.status);
    }

    return result.sort((a, b) => a.roomCode.localeCompare(b.roomCode));
  }, [rooms, searchTerm, filters]);

  const paginatedRooms = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredRooms.slice(start, start + pageSize);
  }, [filteredRooms, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredRooms.length / pageSize);

  const handleCreateRoom = (roomData) => {
    const newRoom = {
      id: `room${Date.now()}`,
      ...roomData,
      status: 'available',
    };
    setRooms(prev => [...prev, newRoom]);
    toast('Đã thêm phòng thành công', { variant: 'success' });
    setIsRoomModalOpen(false);
  };

  const handleEditRoom = (roomData) => {
    setRooms(prev => prev.map(r =>
      r.id === editingRoom.id ? { ...r, ...roomData } : r
    ));
    toast('Đã cập nhật phòng thành công', { variant: 'success' });
    setIsRoomModalOpen(false);
    setEditingRoom(null);
  };

  const handleDeleteRoom = (room) => {
    setRooms(prev => prev.filter(r => r.id !== room.id));
    toast('Đã xóa phòng thành công', { variant: 'success' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Quản lý phòng học</h1>
          <p className={styles.breadcrumb}>
            Trang chủ / Quản trị / Thời khóa biểu / Phòng học
          </p>
        </div>
        <Button variant="primary" icon={PlusIcon} onClick={() => setIsRoomModalOpen(true)}>
          Thêm phòng
        </Button>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <DoorIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.total}</span>
            <span className={styles.statLabel}>Tổng phòng</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.available}`}>
            <CheckCircleIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.available}</span>
            <span className={styles.statLabel}>Trống</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.occupied}`}>
            <XCircleIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.occupied}</span>
            <span className={styles.statLabel}>Đang sử dụng</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.maintenance}`}>
            <ToolIcon />
          </div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{stats.maintenance}</span>
            <span className={styles.statLabel}>Bảo trì</span>
          </div>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Tìm kiếm theo mã phòng, tên phòng..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filters}>
          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả loại phòng</option>
            <option value="classroom">Phòng học</option>
            <option value="lab">Phòng thực hành</option>
            <option value="meeting">Phòng họp</option>
            <option value="library">Thư viện</option>
            <option value="gym">Phòng thể chất</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className={styles.filterSelect}
          >
            <option value="">Tất cả trạng thái</option>
            <option value="available">Trống</option>
            <option value="occupied">Đang sử dụng</option>
            <option value="maintenance">Bảo trì</option>
          </select>
        </div>
      </div>

      <div className={styles.tableSection}>
        <RoomTable
          rooms={paginatedRooms}
          onEdit={(room) => {
            setEditingRoom(room);
            setIsRoomModalOpen(true);
          }}
          onDelete={handleDeleteRoom}
        />
      </div>

      <div className={styles.paginationSection}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          totalItems={filteredRooms.length}
        />
      </div>

      <RoomFormModal
        isOpen={isRoomModalOpen}
        onClose={() => {
          setIsRoomModalOpen(false);
          setEditingRoom(null);
        }}
        onSubmit={editingRoom ? handleEditRoom : handleCreateRoom}
        room={editingRoom}
      />
    </div>
  );
};

export default RoomManagement;
