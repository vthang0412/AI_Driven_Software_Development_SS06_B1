import {useEffect, useState} from 'react';

export default function App() {
  const [tab, setTab] = useState('rooms');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  // Filter for my bookings
  const [myOwner, setMyOwner] = useState('Nam');

  // Booking form state
  const emptyForm = {roomId: '', owner: 'Nam', title: '', date: new Date().toISOString().split('T')[0], startTime: '09:00', endTime: '10:00'};
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  const loadRooms = () => {
    fetch('/api/rooms').then(res => res.json()).then(setRooms);
  };

  const loadBookings = () => {
    fetch('/api/bookings').then(res => res.json()).then(setBookings);
  };

  const loadMyBookings = (owner) => {
    fetch(`/api/bookings?owner=${encodeURIComponent(owner || myOwner)}`).then(res => res.json()).then(setMyBookings);
  };

  useEffect(() => {
    loadRooms();
    loadBookings();
    loadMyBookings('Nam');
  }, []);

  const handleTabChange = (newTab) => {
    setTab(newTab);
    setMessage('');
    if (newTab === 'rooms') {
      loadRooms();
      loadBookings();
    } else if (newTab === 'schedule') {
      loadMyBookings(myOwner);
    }
  };

  const handleBookClick = (room) => {
    setSelectedRoom(room);
    setForm({...emptyForm, roomId: room.id.toString()});
    setMessage('');
    setTab('book');
  };

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({...form, [name]: e.target.value})
  });

  const submitBooking = async (e) => {
    e.preventDefault();
    setMessage('');
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Đặt phòng thành công!');
      loadBookings();
      loadMyBookings(form.owner);
    } else {
      setMessage(data.error || 'Có lỗi xảy ra');
    }
  };

  const cancelBooking = async (id) => {
    if (!confirm('Bạn có chắc muốn hủy lịch đặt này?')) return;
    const res = await fetch(`/api/bookings/${id}`, {method: 'DELETE'});
    if (res.ok) {
      loadMyBookings(myOwner);
      loadBookings();
    } else {
      alert('Không thể hủy lịch');
    }
  };

  return (
    <div style={{maxWidth: 800, margin: '0 auto'}}>
      <h1>Quản lý & Đặt phòng họp</h1>
      <nav style={{display: 'flex', gap: 12, marginBottom: 20, borderBottom: '1px solid #ccc', paddingBottom: 10}}>
        <button onClick={() => handleTabChange('rooms')} style={{fontWeight: tab === 'rooms' ? 'bold' : 'normal'}}>Danh sách phòng</button>
        <button onClick={() => handleTabChange('book')} style={{fontWeight: tab === 'book' ? 'bold' : 'normal'}}>Đặt phòng</button>
        <button onClick={() => handleTabChange('schedule')} style={{fontWeight: tab === 'schedule' ? 'bold' : 'normal'}}>Lịch của tôi</button>
      </nav>

      {tab === 'rooms' && (
        <div>
          <h2>Danh sách phòng họp</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginBottom: 24}}>
            {rooms.map(room => (
              <div key={room.id} style={{border: '1px solid #ddd', padding: 16, borderRadius: 8}}>
                <h3>{room.name}</h3>
                <p>Sức chứa: {room.capacity} người</p>
                <button onClick={() => handleBookClick(room)}>Đặt phòng này</button>
              </div>
            ))}
          </div>

          <h2>Lịch đặt phòng chung</h2>
          <table style={{width: '100%', borderCollapse: 'collapse', marginTop: 10}}>
            <thead>
              <tr style={{borderBottom: '2px solid #ddd', textAlign: 'left'}}>
                <th style={{padding: 8}}>Phòng</th>
                <th style={{padding: 8}}>Nội dung</th>
                <th style={{padding: 8}}>Người đặt</th>
                <th style={{padding: 8}}>Ngày</th>
                <th style={{padding: 8}}>Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: 8}}>{b.room_name}</td>
                  <td style={{padding: 8}}>{b.title}</td>
                  <td style={{padding: 8}}>{b.owner}</td>
                  <td style={{padding: 8}}>{b.date}</td>
                  <td style={{padding: 8}}>{b.start_time} - {b.end_time}</td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr><td colSpan="5" style={{padding: 16, textAlign: 'center'}}>Chưa có lịch đặt nào</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'book' && (
        <div>
          <h2>Đặt phòng họp</h2>
          <form onSubmit={submitBooking} style={{display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400}}>
            <label>Phòng
              <select {...field('roomId')} style={{display: 'block', width: '100%', marginTop: 4, padding: 6}}>
                {rooms.map(room => <option key={room.id} value={room.id}>{room.name} (Sức chứa: {room.capacity})</option>)}
              </select>
            </label>
            <label>Người đặt
              <input {...field('owner')} style={{display: 'block', width: '100%', marginTop: 4, padding: 6}} />
            </label>
            <label>Nội dung cuộc họp
              <input {...field('title')} placeholder="Ví dụ: Họp sprint" style={{display: 'block', width: '100%', marginTop: 4, padding: 6}} />
            </label>
            <label>Ngày
              <input type="date" {...field('date')} style={{display: 'block', width: '100%', marginTop: 4, padding: 6}} />
            </label>
            <div style={{display: 'flex', gap: 12}}>
              <label style={{flex: 1}}>Từ giờ
                <input type="time" {...field('startTime')} style={{display: 'block', width: '100%', marginTop: 4, padding: 6}} />
              </label>
              <label style={{flex: 1}}>Đến giờ
                <input type="time" {...field('endTime')} style={{display: 'block', width: '100%', marginTop: 4, padding: 6}} />
              </label>
            </div>
            <button type="submit" style={{padding: 10, background: '#0066cc', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer'}}>Xác nhận đặt phòng</button>
            {message && <p style={{color: message.includes('thành công') ? 'green' : 'red', fontWeight: 'bold'}}>{message}</p>}
          </form>
        </div>
      )}

      {tab === 'schedule' && (
        <div>
          <h2>Lịch của tôi</h2>
          <div style={{marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center'}}>
            <label style={{margin: 0}}>Xem lịch cho người đặt: 
              <input 
                value={myOwner} 
                onChange={(e) => {
                  setMyOwner(e.target.value);
                  loadMyBookings(e.target.value);
                }} 
                style={{marginLeft: 8, padding: 6}}
              />
            </label>
            <button onClick={() => loadMyBookings(myOwner)} style={{padding: '6px 12px'}}>Tải lại</button>
          </div>

          <table style={{width: '100%', borderCollapse: 'collapse', marginTop: 10}}>
            <thead>
              <tr style={{borderBottom: '2px solid #ddd', textAlign: 'left'}}>
                <th style={{padding: 8}}>Phòng</th>
                <th style={{padding: 8}}>Nội dung</th>
                <th style={{padding: 8}}>Ngày</th>
                <th style={{padding: 8}}>Thời gian</th>
                <th style={{padding: 8}}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {myBookings.map(b => (
                <tr key={b.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: 8}}>{b.room_name}</td>
                  <td style={{padding: 8}}>{b.title}</td>
                  <td style={{padding: 8}}>{b.date}</td>
                  <td style={{padding: 8}}>{b.start_time} - {b.end_time}</td>
                  <td style={{padding: 8}}>
                    <button onClick={() => cancelBooking(b.id)} style={{background: '#cc0000', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: 4, cursor: 'pointer'}}>Hủy lịch</button>
                  </td>
                </tr>
              ))}
              {myBookings.length === 0 && (
                <tr><td colSpan="5" style={{padding: 16, textAlign: 'center'}}>Không có lịch đặt nào cho "{myOwner}"</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
