import React, { useEffect, useState } from "react";
import { DateTime } from "luxon";
import axiosInstance from "../../lib/axiosInstance";

// SlotPicker shows available slots for a doctor on a given date.
// Props:
// - doctorId (string)
// - date (YYYY-MM-DD string)
// - durationMinutes (number, default 30)
// - onSelect({ startISO, endISO }) callback when a slot is chosen
export default function SlotPicker({ doctorId, date, durationMinutes = 30, onSelect }) {
  const [clinicTz, setClinicTz] = useState(process.env.REACT_APP_CLINIC_TZ || "UTC");
  const [schedules, setSchedules] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    axiosInstance
      .get("/config")
      .then((r) => {
        const d = r && r.data ? r.data : r;
        if (mounted && d && d.clinicTz) setClinicTz(d.clinicTz);
      })
      .catch(() => {
        // ignore, use default
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!doctorId || !date) {
      setSchedules([]);
      return;
    }
    setLoading(true);
    axiosInstance
      .get("/schedules", { params: { doctorId, date } })
      .then((r) => {
        const d = r && r.data ? r.data : r;
        const list = Array.isArray(d) ? d : d.items || [];
        setSchedules(list);
      })
      .catch(() => setSchedules([]))
      .finally(() => setLoading(false));
  }, [doctorId, date]);

  useEffect(() => {
    if (!date || schedules.length === 0) {
      setSlots([]);
      return;
    }

    const buildSlotsFromSchedule = (sch) => {
      if (!sch.startTime || !sch.endTime) return [];
      const [sh, sm] = sch.startTime.split(":").map(Number);
      const [eh, em] = sch.endTime.split(":").map(Number);
      const day = DateTime.fromISO(date, { zone: clinicTz });
      const start = day.set({ hour: sh, minute: sm, second: 0, millisecond: 0 });
      const end = day.set({ hour: eh, minute: em, second: 0, millisecond: 0 });
      if (!start.isValid || !end.isValid || start >= end) return [];
      const dur = Number(durationMinutes) || 30;
      const out = [];
      let cursor = start;
      while (cursor.plus({ minutes: dur }) <= end) {
        const s = cursor;
        const e = cursor.plus({ minutes: dur });
        out.push({
          startISO: s.toISO(), // includes offset for clinic tz
          endISO: e.toISO(),
          display: `${s.toLocaleString(DateTime.TIME_SIMPLE)} - ${e.toLocaleString(DateTime.TIME_SIMPLE)}`,
        });
        cursor = cursor.plus({ minutes: dur });
      }
      return out;
    };

    const all = schedules.flatMap((s) => buildSlotsFromSchedule(s));
    const dedup = [];
    const seen = new Set();
    for (const sl of all) {
      if (!seen.has(sl.startISO)) {
        seen.add(sl.startISO);
        dedup.push(sl);
      }
    }
    setSlots(dedup);
  }, [schedules, date, clinicTz, durationMinutes]);

  if (!date) return <div>Select a date</div>;

  return (
    <div className="slot-picker">
      <h4 style={{ margin: "0 0 8px 0" }}>
        Available slots ({DateTime.fromISO(date, { zone: clinicTz }).toLocaleString(DateTime.DATE_MED)})
      </h4>
      {loading ? (
        <div>Loading schedules...</div>
      ) : slots.length === 0 ? (
        <div>No slots</div>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {slots.map((s) => (
            <li key={s.startISO} style={{ marginBottom: 8 }}>
              <button
                type="button"
                onClick={() => onSelect && onSelect({ startISO: s.startISO, endISO: s.endISO })}
                style={{
                  padding: "8px 12px",
                  borderRadius: 8,
                  border: "1px solid #e6e9ee",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                {s.display}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

