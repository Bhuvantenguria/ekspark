'use client';
import { useParams } from 'next/navigation';
import { ProfileView } from '@/components/ProfileView';
export default function UserProfilePage() {
  const { uid } = useParams<{ uid: string }>();
  return <ProfileView personId={uid} />;
}
