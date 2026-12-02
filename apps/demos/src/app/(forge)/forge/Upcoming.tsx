"use client";
import { addDays, sessionsOn } from "./data";
import { SessionCard, useNow } from "./ui";

/** The next sessions of a class or with a coach, over the coming week. */
export function Upcoming({ classId, coachId, limit = 6 }: { classId?: string; coachId?: string; limit?: number }) {
  const now = useNow();
  if (!now) return <div className="fg-skeleton fg-skeleton-sm" />;
  const list = Array.from({ length: 8 }, (_, i) => addDays(now.today, i)).flatMap(sessionsOn)
    .filter((s) => (!classId || s.classId === classId) && (!coachId || s.coach === coachId) && new Date(`${s.date}T${s.time}:00`).getTime() > now.ms)
    .slice(0, limit);
  return <div className="fg-upcoming">{list.map((s) => <SessionCard key={s.id} s={s} showDate />)}</div>;
}
