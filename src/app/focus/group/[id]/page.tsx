'use client';

import {
  ArrowLeft,
  ChatCircle,
  Coffee,
  PaperPlaneRight,
  Pause,
  Play,
  Stop,
  X,
} from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { formatDuration } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function GroupRoomPage() {
  const router = useRouter();
  const me = useEkSparkStore((s) => s.getMe());
  const people = useEkSparkStore((s) => s.people);
  const gr = useEkSparkStore((s) => s.groupRoom);
  const enter = useEkSparkStore((s) => s.enterGroupDemoRoom);
  const leave = useEkSparkStore((s) => s.leaveGroupRoom);
  const toggleMyTimer = useEkSparkStore((s) => s.toggleGroupMyTimer);
  const startBreak = useEkSparkStore((s) => s.startGroupBreak);
  const stopRound = useEkSparkStore((s) => s.stopGroupRound);
  const toggleChat = useEkSparkStore((s) => s.toggleGroupChat);
  const sendMessage = useEkSparkStore((s) => s.sendGroupMessage);

  const [aditiSec, setAditiSec] = useState(17 * 60 + 3);
  const [rohanSec, setRohanSec] = useState(21 * 60 + 52);
  const [chatInput, setChatInput] = useState('');
  const [confirmLeave, setConfirmLeave] = useState(false);

  useEffect(() => {
    if (!gr.activeRoomId) {
      enter('Study sprint', 2, 25);
    }
  }, [enter, gr.activeRoomId]);

  useEffect(() => {
    const iv = setInterval(() => {
      setAditiSec((s) => (s > 1 ? s - 1 : 25 * 60));
      setRohanSec((s) => (s > 1 ? s - 1 : 25 * 60));
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  const seats = [
    { name: me.name, avatar: me.avatarIndex, seconds: gr.mySeconds, status: gr.myOnBreak ? 'On break' : gr.myRunning ? 'Focusing' : 'Ready', isMe: true },
    { name: 'Aditi Rao', avatar: 1, seconds: aditiSec, status: 'Focusing', isMe: false },
    { name: 'Rohan Shah', avatar: 2, seconds: rohanSec, status: 'Focusing', isMe: false },
  ];

  return (
    <AppShell title={gr.roomName} maxMainWidth="wide">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[var(--tint)] px-3 py-1 text-[12px] font-bold text-[var(--link)]">
            SIMULATED SESSION · 3/3 seats
          </span>
          <span className="text-[13px] text-[var(--muted)]">
            {gr.marathonHours} hr marathon · {gr.roundMinutes}m rounds
          </span>
        </div>
        <button
          type="button"
          onClick={() => setConfirmLeave(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-4 text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
        >
          <ArrowLeft size={15} /> Leave
        </button>
      </div>

      {/* 3 Seat Rings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {seats.map((seat) => {
          const total = seat.isMe && gr.myOnBreak ? 5 * 60 : gr.roundMinutes * 60;
          const pct = Math.min(1, Math.max(0, 1 - seat.seconds / Math.max(1, total)));
          const r = 64;
          const c = 2 * Math.PI * r;
          return (
            <div
              key={seat.name}
              className={`rounded-[21px] border p-5 flex flex-col items-center ${
                seat.isMe ? 'border-[var(--link)]/50 bg-[var(--card)]' : 'border-[var(--line)] bg-[var(--card)]'
              }`}
            >
              <div className="flex items-center gap-2 mb-4">
                <Avatar index={seat.avatar} name={seat.name} size={32} />
                <div>
                  <div className="text-[14px] font-bold leading-tight">{seat.isMe ? `${seat.name} (You)` : seat.name}</div>
                  <div className="text-[12px] text-[var(--link)]">{seat.status}</div>
                </div>
              </div>

              <div className="relative flex h-[156px] w-[156px] items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 156 156">
                  <circle cx="78" cy="78" r={r} fill="none" stroke="var(--surface)" strokeWidth="10" />
                  <circle
                    cx="78"
                    cy="78"
                    r={r}
                    fill="none"
                    stroke={seat.isMe && gr.myOnBreak ? 'var(--reward)' : 'var(--brand)'}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={c * (1 - pct)}
                  />
                </svg>
                <div className="absolute tabular-nums text-[30px] font-bold tracking-[-0.02em]">
                  {formatDuration(seat.seconds)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
        <button
          type="button"
          onClick={toggleMyTimer}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--brand)] px-6 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
        >
          {gr.myRunning && !gr.myOnBreak ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
          <span>{gr.myRunning && !gr.myOnBreak ? 'Pause' : 'Start my timer'}</span>
        </button>
        <button
          type="button"
          onClick={startBreak}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold hover:bg-[var(--surface)] cursor-pointer"
        >
          <Coffee size={17} /> 5 min break
        </button>
        <button
          type="button"
          onClick={stopRound}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
        >
          <Stop size={17} /> Stop my round
        </button>
      </div>

      {/* Floating Room Chat Dock */}
      <div className="fixed bottom-20 md:bottom-6 right-4 md:right-8 z-30">
        {gr.chatOpen ? (
          <div
            className="w-[320px] sm:w-[350px] rounded-[20px] border border-[var(--line)] bg-[var(--bg)] overflow-hidden"
            style={{ boxShadow: 'var(--shadow-dock)' }}
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
              <span className="font-bold text-[14px]">Room chat · {gr.messages.length}</span>
              <button type="button" onClick={toggleChat} className="text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[240px] overflow-y-auto p-3 flex flex-col gap-2.5">
              {gr.messages.map((m) => {
                const author = people.find((p) => p.id === m.authorId);
                return (
                  <div key={m.id} className="rounded-[12px] bg-[var(--surface)] px-3 py-2 text-[13px]">
                    <div className="font-bold text-[12px] text-[var(--link)]">{author?.name ?? m.authorId}</div>
                    <div>{m.text}</div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-2 border-t border-[var(--line)] p-2.5">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && chatInput.trim()) {
                    sendMessage(chatInput);
                    setChatInput('');
                  }
                }}
                placeholder="Say hi…"
                className="h-9 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 text-[13px]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!chatInput.trim()) return;
                  sendMessage(chatInput);
                  setChatInput('');
                }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)] cursor-pointer"
              >
                <PaperPlaneRight size={15} weight="fill" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={toggleChat}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--surface)] border border-[var(--line)] px-5 text-[14px] font-semibold text-[var(--ink)] hover:border-[var(--link)]/50 cursor-pointer"
            style={{ boxShadow: 'var(--shadow-dock)' }}
          >
            <ChatCircle size={19} weight="fill" className="text-[var(--link)]" />
            <span>Room chat · {gr.messages.length}</span>
          </button>
        )}
      </div>

      {confirmLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-[380px] rounded-[20px] border border-[var(--line)] bg-[var(--bg)] p-6 text-center">
            <h3 className="text-[19px] font-bold">Leave study sprint?</h3>
            <p className="mt-1.5 text-[14px] text-[var(--muted)]">Your simulated seat will reset when you exit.</p>
            <div className="mt-5 flex gap-2.5 justify-center">
              <button
                type="button"
                onClick={() => setConfirmLeave(false)}
                className="h-10 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold cursor-pointer"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={() => {
                  leave();
                  router.push('/focus/group');
                }}
                className="h-10 rounded-full bg-[var(--danger)] px-5 text-[14px] font-semibold text-[#0D1117] cursor-pointer"
              >
                Leave room
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
