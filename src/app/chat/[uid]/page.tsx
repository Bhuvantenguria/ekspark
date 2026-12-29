'use client';
import { useParams } from 'next/navigation';
import { ChatView } from '@/components/ChatView';
export default function ChatPeerPage() {
  const { uid } = useParams<{ uid: string }>();
  return <ChatView peerId={uid} />;
}
