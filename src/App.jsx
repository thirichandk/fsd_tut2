import { useState, useEffect } from 'react'
import axios from 'axios'
import AttendanceList from './components/AttendanceList'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // API base URL
  const API_URL = 'http://localhost:5000/api/attendance'

  // Fetch attendance list
  const fetchAttendance = async () => {
    try {
      setLoading(true)
      const response = await axios.get(API_URL)
      setStudents(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch attendance data')
      console.error('Error fetching attendance:', err)
    } finally {
      setLoading(false)
    }
  }

  // Update attendance status
  const updateAttendance = async (studentId, status) => {
    try {
      await axios.put(`${API_URL}/${studentId}`, { status })
      // Update local state instantly without page refresh
      setStudents(prevStudents =>
        prevStudents.map(student =>
          student._id === studentId ? { ...student, status } : student
        )
      )
    } catch (err) {
      setError('Failed to update attendance')
      console.error('Error updating attendance:', err)
    }
  }

  // Delete attendance record
  const deleteAttendance = async (studentId) => {
    try {
      await axios.delete(`${API_URL}/${studentId}`)
      // Update local state instantly without page refresh
      setStudents(prevStudents =>
        prevStudents.filter(student => student._id !== studentId)
      )
    } catch (err) {
      setError('Failed to delete attendance record')
      console.error('Error deleting attendance:', err)
    }
  }

  // Fetch data on component mount
  useEffect(() => {
    fetchAttendance()
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Attendance System</h1>
        <p>Manage and track student attendance in real-time</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchAttendance}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <p>Loading attendance data...</p>
          </div>
        ) : (
          <AttendanceList
            students={students}
            onUpdateAttendance={updateAttendance}
            onDeleteAttendance={deleteAttendance}
            onRefresh={fetchAttendance}
          />
        )}
      </main>
    </div>
  )
}

export default App
