import {useEffect, useState} from 'react';

// Format YYYY-MM-DD to DD/MM/YYYY
function formatDateDisplay(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  if (!year || !month || !day) return dateStr;
  return `${day}/${month}/${year}`;
}

// Get today's date in YYYY-MM-DD
function getTodayStr() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [tab, setTab] = useState('booking'); // 'booking', 'rooms', 'my-bookings'
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  
  // Rooms screen date filter (default today)
  const [filterDate, setFilterDate] = useState(getTodayStr());

  // Booking form state
  const [form, setForm] = useState({
    roomId: '',
    owner: 'Nam',
    title: '',
    date: getTodayStr(),
    startTime: '09:00',
    endTime: '10:00'
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Cancel confirmation modal state
  const [cancelModalId, setCancelModalId] = useState(null);

  const loadData = async () => {
    try {
      const [roomsRes, bookingsRes] = await Promise.all([
        fetch('/api/rooms').then(r => r.json()),
        fetch('/api/bookings').then(r => r.json())
      ]);
      setRooms(roomsRes);
      setBookings(bookingsRes);
      if (roomsRes.length > 0 && !form.roomId) {
        setForm(prev => ({...prev, roomId: String(roomsRes[0].id)}));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleBookNow = (roomId, date) => {
    setForm(prev => ({
      ...prev,
      roomId: String(roomId),
      date: date || prev.date
    }));
    setTab('booking');
    setMessage('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        setIsError(true);
        setMessage(data.error || 'Có lỗi xảy ra');
      } else {
        setIsError(false);
        setMessage('Đặt phòng thành công!');
        setForm(prev => ({...prev, title: ''}));
        loadData();
      }
    } catch (err) {
      setIsError(true);
      setMessage('Không thể kết nối đến máy chủ');
    }
  };

  const confirmCancelBooking = async () => {
    if (!cancelModalId) return;
    try {
      const res = await fetch(`/api/bookings/${cancelModalId}/cancel`, {
        method: 'PATCH'
      });
      if (res.ok) {
        setCancelModalId(null);
        loadData();
      } else {
        alert('Không thể hủy lịch đặt');
      }
    } catch (err) {
      alert('Không thể kết nối đến máy chủ');
    }
  };

  // Filter bookings for Nam
  const myBookings = bookings.filter(b => b.owner === 'Nam');

  return (
    <div>
      <header>
        <h1 className="app-title">Đặt phòng họp</h1>
        <nav>
          <button 
            className={`nav-item ${tab === 'booking' ? 'active' : ''}`}
            onClick={() => { setTab('booking'); setMessage(''); }}
          >
            Đặt phòng
          </button>
          <button 
            className={`nav-item ${tab === 'rooms' ? 'active' : ''}`}
            onClick={() => { setTab('rooms'); }}
          >
            Phòng họp
          </button>
          <button 
            className={`nav-item ${tab === 'my-bookings' ? 'active' : ''}`}
            onClick={() => { setTab('my-bookings'); }}
          >
            Lịch của tôi
          </button>
        </nav>
        <div className="user-info">Xin chào, Nam</div>
      </header>

      <main className="container">
        {tab === 'booking' && (
          <div>
            <h2>Tạo lịch đặt phòng</h2>
            <div className="form-container">
              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label>Chọn phòng</label>
                  <select 
                    value={form.roomId} 
                    onChange={e => setForm({...form, roomId: e.target.value})}
                    required
                  >
                    {rooms.map(room => (
                      <option key={room.id} value={room.id}>
                        {room.name} (Sức chứa: {room.capacity} người)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Nội dung cuộc họp</label>
                  <input 
                    type="text" 
                    value={form.title} 
                    onChange={e => setForm({...form, title: e.target.value})}
                    placeholder="Ví dụ: Họp nhóm tuần"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Ngày họp</label>
                  <input 
                    type="date" 
                    value={form.date} 
                    onChange={e => setForm({...form, date: e.target.value})}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Giờ bắt đầu</label>
                    <input 
                      type="time" 
                      value={form.startTime} 
                      onChange={e => setForm({...form, startTime: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Giờ kết thúc</label>
                    <input 
                      type="time" 
                      value={form.endTime} 
                      onChange={e => setForm({...form, endTime: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{width: '100%', marginTop: '8px'}}>
                  Đặt phòng
                </button>

                {message && (
                  <div className={`alert ${isError ? 'alert-error' : 'alert-success'}`}>
                    {message}
                  </div>
                )}
              </form>
            </div>
          </div>
        )}

        {tab === 'rooms' && (
          <div>
            <h2>Danh sách phòng họp</h2>
            <div className="filter-bar">
              <label>Ngày: {formatDateDisplay(filterDate)}</label>
              <input 
                type="date" 
                value={filterDate} 
                onChange={e => setFilterDate(e.target.value)}
              />
            </div>

            <div className="card-list">
              {rooms.map(room => {
                // Find active bookings for this room on filterDate
                const roomBookings = bookings.filter(
                  b => b.room_id === room.id && b.date === filterDate && b.status === 'Đã đặt'
                );

                return (
                  <div key={room.id} className="card">
                    <div className="room-card-header">
                      <div>
                        <h3 className="room-name">{room.name}</h3>
                      </div>
                      <span className="room-capacity">Sức chứa: {room.capacity} người</span>
                    </div>

                    {roomBookings.length > 0 ? (
                      <div className="room-bookings">
                        <span>Khung giờ đã đặt:</span>
                        <ul className="room-bookings-list">
                          {roomBookings.map(b => (
                            <li key={b.id}>
                              {b.start_time}–{b.end_time} đã đặt ({b.title} - {b.owner})
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="room-free">Còn trống cả ngày</div>
                    )}

                    <button 
                      className="btn-primary"
                      onClick={() => handleBookNow(room.id, filterDate)}
                    >
                      Đặt phòng này
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'my-bookings' && (
          <div>
            <h2>Lịch đặt phòng của tôi</h2>
            {myBookings.length === 0 ? (
              <div className="card" style={{textAlign: 'center', padding: '40px', color: '#6c757d'}}>
                Bạn chưa có lịch đặt phòng nào.
              </div>
            ) : (
              <div className="card-list">
                {myBookings.map(b => {
                  const room = rooms.find(r => r.id === b.room_id);
                  const roomName = room ? room.name : `Phòng #${b.room_id}`;
                  const isCancelled = b.status === 'Đã hủy';

                  return (
                    <div key={b.id} className="card">
                      <div className="booking-card-header">
                        <h3 className="booking-title">{b.title}</h3>
                        <span className={`badge ${isCancelled ? 'badge-cancelled' : 'badge-active'}`}>
                          {b.status}
                        </span>
                      </div>
                      <div className="booking-details">
                        <div><strong>Phòng:</strong> {roomName}</div>
                        <div><strong>Thời gian:</strong> {formatDateDisplay(b.date)} · {b.start_time}–{b.end_time}</div>
                      </div>
                      {!isCancelled && (
                        <button 
                          className="btn-danger"
                          onClick={() => setCancelModalId(b.id)}
                        >
                          Hủy lịch
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {cancelModalId && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3 className="modal-title">Xác nhận hủy lịch</h3>
            <p className="modal-text">Bạn có chắc chắn muốn hủy lịch đặt phòng này không?</p>
            <div className="modal-actions">
              <button 
                className="btn-secondary"
                onClick={() => setCancelModalId(null)}
              >
                Không
              </button>
              <button 
                className="btn-primary"
                onClick={confirmCancelBooking}
              >
                Đồng ý hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
