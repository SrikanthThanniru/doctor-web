import { useState, useEffect } from "react";
import { DateTime } from "luxon";
import "./BookingPage.css";
import axiosInstance from "../../lib/axiosInstance";
import SlotPicker from "./SlotPicker";

function BookingPage() {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    String(new Date().getDate())
  );
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [currentMonthIndex, setCurrentMonthIndex] = useState(
    new Date().getMonth()
  ); // current month
  const [currentPeriod, setCurrentPeriod] = useState("AM");
  const [clinicTz, setClinicTz] = useState(
    process.env.REACT_APP_CLINIC_TZ || "UTC"
  );
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [slotRefreshKey, setSlotRefreshKey] = useState(0);

  const formatTimeForSummary = (time, period) => {
    const hour = parseInt(time.split(":")[0]);

    if (period === "AM") {
      return hour === 9 ? "9:00" : `${hour}:00`;
    } else {
      // PM: 13→1, 14→2, 15→3, 16→4, 17→5
      const pmHour = hour === 13 ? 1 : hour - 12;
      return `${pmHour}:00`;
    }
  };
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Fetch doctors from API on mount
  useEffect(() => {
    fetchDoctors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // fetch clinic tz (used when creating appointment)
  useEffect(() => {
    let mounted = true;
    axiosInstance
      .get("/config")
      .then((r) => {
        const d = r && r.data ? r.data : r;
        if (mounted && d && d.clinicTz) setClinicTz(d.clinicTz);
      })
      .catch(() => {})
      .finally(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  async function fetchDoctors() {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/doctors");
      const data = res && res.data ? res.data : res;
      const list =
        data && data.items ? data.items : Array.isArray(data) ? data : [];
      setDoctors(list);
      // set default selected doctor if none chosen
      if (list.length > 0 && !selectedDoctor) {
        const firstId = list[0]._id || list[0].id || "";
        setSelectedDoctor(firstId);
      }
    } catch (err) {
      console.error("fetch doctors error", err);
    } finally {
      setLoading(false);
    }
  }

  // AM Times (9,10,11 AM)
  const amTimes = ["09:00", "10:00", "11:00"];
  // PM Times (12PM, 1,2,3,4,5 PM)
  const pmTimes = ["13:00", "14:00", "15:00", "16:00", "17:00"];

  const currentTimes = currentPeriod === "AM" ? amTimes : pmTimes;

  // Previous/Next month
  const prevMonth = () => setCurrentMonthIndex((prev) => Math.max(0, prev - 1));
  const nextMonth = () =>
    setCurrentMonthIndex((prev) => Math.min(11, prev + 1));

  // Generate FULL month calendar (42 cells - 6 weeks)
  // Disable dates that are before today
  const generateCalendar = (monthIndex) => {
    const today = new Date();
    const year = today.getFullYear();
    const date = new Date(year, monthIndex, 1);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const firstDay = date.getDay();

    const cells = [];

    // Empty cells before 1st
    for (let i = 0; i < firstDay; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(year, monthIndex, day);
      // Compare only year/month/day (ignore time)
      const todayOnly = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      );
      const isPastDate = cellDate < todayOnly;

      if (isPastDate) {
        cells.push({ type: "past", day: day.toString() });
      } else {
        cells.push({ type: "future", day: day.toString() });
      }
    }

    while (cells.length < 42) {
      cells.push(null);
    }

    return cells;
  };

  const calendarCells = generateCalendar(currentMonthIndex);

  const YEAR = new Date().getFullYear();
  const getSelectedISODate = (day) => {
    if (!day) return "";
    const mm = String(currentMonthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${YEAR}-${mm}-${dd}`;
  };

  async function confirmBooking() {
    if (!patientName || !patientPhone) {
      alert("Please enter patient name and phone.");
      return;
    }
    if (!selectedDoctor) {
      alert("Please select a doctor.");
      return;
    }
    if (!selectedDate || !selectedTime) {
      alert("Please select date and time.");
      return;
    }

    setConfirming(true);
    try {
      // Build clinic-local ISO (no offset) like backend expects
      const localIso = `${getSelectedISODate(selectedDate)}T${selectedTime}`;
      const clinicDt = DateTime.fromISO(localIso, { zone: clinicTz });
      const clinicLocalIso = clinicDt.toISO({
        suppressMilliseconds: true,
        includeOffset: false,
      });

      const payload = {
        name: patientName,
        phone: patientPhone,
        doctorId: selectedDoctor,
        appointmentDate: clinicLocalIso,
        durationMinutes: 30,
        notes: "",
      };

      const res = await axiosInstance.post("/appointments/guest", payload);
      if (res && (res.status === 201 || res.status === 200)) {
        setBookingError("");
        // show inline success message (simple alert for now)
        alert("Booking confirmed. Thank you!");
        // reset patient fields
        setPatientName("");
        setPatientPhone("");
      } else {
        setBookingError("");
        alert("Booking created.");
      }
    } catch (err) {
      // Handle overlap / 409 specially to show friendly UI message
      const status = err && err.response && err.response.status;
      const respMsg =
        err && err.response && err.response.data && err.response.data.error;
      if (status === 409) {
        setBookingError(
          "This slot is no longer available — please choose another slot."
        );
        // refresh SlotPicker by bumping key so it refetches schedules
        setSlotRefreshKey((k) => k + 1);
      } else {
        const msg = respMsg || err.message || "Booking failed";
        setBookingError(msg);
      }
      console.error("booking error", err);
    } finally {
      setConfirming(false);
    }
  }

  return (
    <div className="booking-page">
      <section className="booking-hero">
        <div className="booking-hero-container">
          <h1 className="booking-hero-title">Natural Healing starts here</h1>
        </div>
      </section>

      <section className="booking-main">
        <div className="booking-layout">
          {/* LEFT SIDE */}
          <div className="booking-left">
            {/* Doctor Selection */}
            <div className="booking-card doctor-card">
              <h3>Select Doctor</h3>
              <div className="doctors-grid">
                {loading ? (
                  <div>Loading doctors...</div>
                ) : doctors.length === 0 ? (
                  <div>No doctors available.</div>
                ) : (
                  <>
                    {doctors.map((doctor) => {
                      const docId =
                        doctor._id || doctor.id || doctor.slug || "";
                      return (
                        <div
                          key={docId}
                          className={`doctor-item ${
                            selectedDoctor === docId ? "active" : ""
                          }`}
                          onClick={() => setSelectedDoctor(docId)}
                        >
                          <div className="doctor-avatar">
                            <img
                              src={
                                doctor.avatar ||
                                doctor.img ||
                                "https://randomuser.me/api/portraits/lego/1.jpg"
                              }
                              alt={doctor.name || "Doctor"}
                            />
                            {selectedDoctor === docId && (
                              <div className="check-icon">✅</div>
                            )}
                          </div>
                          <div className="doctor-info">
                            <h4>{doctor.name || "Doctor"}</h4>
                            <p className="doctor-title">
                              {doctor.specialty || doctor.title || "General"}
                            </p>
                            <p className="doctor-rating">
                              {doctor.rating || ""}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            </div>

            {/* Date/Time */}
            <div className="booking-card datetime-card">
              <h3>Select Date & Time</h3>

              <div className="calendar-header">
                <button className="nav-btn" onClick={prevMonth}>
                  &lt;
                </button>
                <span className="month-title">
                  {months[currentMonthIndex]} 2026
                </span>
                <button className="nav-btn" onClick={nextMonth}>
                  &gt;
                </button>
              </div>

              <div className="calendar-weekdays">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>

              <div className="calendar-grid">
                {calendarCells.map((cell, index) => {
                  if (cell === null) {
                    return <div key={index} className="date-cell empty"></div>;
                  }

                  const dayNumber =
                    typeof cell === "string"
                      ? parseInt(cell)
                      : parseInt(cell.day);
                  const isPast =
                    cell === "past" || (cell && cell.type === "past");

                  if (isPast) {
                    return (
                      <div
                        key={index}
                        className="date-cell past-date"
                        style={{ pointerEvents: "none", cursor: "not-allowed" }}
                      >
                        {dayNumber}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={index}
                      className={`date-cell ${
                        selectedDate === cell.day ? "active" : ""
                      }`}
                      onClick={() => setSelectedDate(cell.day)}
                    >
                      {dayNumber}
                    </div>
                  );
                })}
              </div>

              {/* PROPER AM/PM TIME SELECTION or SlotPicker */}
              <div className="time-section">
                {selectedDoctor && selectedDate ? (
                  <div className="slot-wrapper" style={{ marginTop: 6 }}>
                    <SlotPicker
                      key={`${slotRefreshKey}-${selectedDoctor}-${getSelectedISODate(
                        selectedDate
                      )}`}
                      doctorId={selectedDoctor}
                      date={getSelectedISODate(selectedDate)}
                      durationMinutes={30}
                      onSelect={(slot) => {
                        const dt = DateTime.fromISO(slot.startISO);
                        // set selected day (as string) and time
                        setSelectedDate(String(dt.day));
                        setSelectedTime(dt.toFormat("HH:mm"));
                        setCurrentPeriod(dt.hour < 12 ? "AM" : "PM");
                        // clear any previous booking error when user selects a new slot
                        setBookingError("");
                      }}
                    />
                    {bookingError && (
                      <div className="form-error" style={{ marginTop: 10 }}>
                        {bookingError}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="time-header">
                      <span>Select Time ({currentPeriod})</span>
                      <div className="period-toggle">
                        <button
                          className={`period-btn ${
                            currentPeriod === "AM" ? "active" : ""
                          }`}
                          onClick={() => {
                            setCurrentPeriod("AM");
                            if (
                              selectedTime.startsWith("13") ||
                              selectedTime.startsWith("1")
                            ) {
                              setSelectedTime("09:00");
                            }
                          }}
                        >
                          AM
                        </button>
                        <button
                          className={`period-btn ${
                            currentPeriod === "PM" ? "active" : ""
                          }`}
                          onClick={() => {
                            setCurrentPeriod("PM");
                            if (
                              selectedTime === "09:00" ||
                              selectedTime === "10:00" ||
                              selectedTime === "11:00"
                            ) {
                              setSelectedTime("13:00");
                            }
                          }}
                        >
                          PM
                        </button>
                      </div>
                    </div>

                    <div className="time-grid">
                      {currentTimes.map((time) => {
                        const hour = parseInt(time.split(":")[0]);
                        let displayHour;

                        if (currentPeriod === "AM") {
                          displayHour = hour === 9 ? "9" : hour.toString();
                        } else {
                          // PM: 13→12, 14→2, 15→3, 16→4, 17→5
                          displayHour =
                            hour === 13 ? "12" : (hour - 12).toString();
                        }

                        return (
                          <div
                            key={time}
                            className={`time-item ${
                              selectedTime === time ? "active" : ""
                            }`}
                            onClick={() => setSelectedTime(time)}
                          >
                            {displayHour}:00
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="booking-right">
            <div className="booking-card patient-card">
              <div className="card-header">
                <h3>Patient Details</h3>
              </div>
              <div className="form-field">
                <label>Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Phone</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="booking-card summary-card">
              <div className="card-header">
                <h3>BOOKING SUMMARY</h3>
              </div>
              <div className="summary-row">
                <span className="summary-label">Doctor</span>
                <span className="summary-value">
                  {
                    doctors.find(
                      (d) => (d._id || d.id || "") === selectedDoctor
                    )?.name
                  }
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Date</span>
                <span className="summary-value">
                  {selectedDate} {months[currentMonthIndex]} 2026
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Time</span>
                <span className="summary-value">
                  {formatTimeForSummary(selectedTime, currentPeriod)}{" "}
                  {currentPeriod}
                </span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Consultation Fee</span>
                <span className="summary-value">₹500</span>
              </div>
              <button
                className="confirm-btn"
                disabled={confirming}
                onClick={confirmBooking}
              >
                {confirming ? "Confirming..." : "Confirm Booking →"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BookingPage;
