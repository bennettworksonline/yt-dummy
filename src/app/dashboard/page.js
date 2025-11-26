'use client';

import { useEffect, useState } from 'react';
import VideoCard from '@/components/VideoCard';
import Link from 'next/link';
import { getCurrentUser } from '@/utils/auth';
import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal';

export default function DashboardPage() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [videoToDelete, setVideoToDelete] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            router.push('/login');
            return;
        }

        const allVideos = JSON.parse(localStorage.getItem('videos') || '[]');
        const userVideos = allVideos.filter(v => v.userId === user.email);
        setVideos(userVideos);
        setLoading(false);
    }, [router]);

    const confirmDelete = (id) => {
        setVideoToDelete(id);
        setDeleteModalOpen(true);
    };

    const handleDelete = () => {
        if (videoToDelete) {
            const allVideos = JSON.parse(localStorage.getItem('videos') || '[]');
            const updatedAllVideos = allVideos.filter(v => v.id !== videoToDelete);
            localStorage.setItem('videos', JSON.stringify(updatedAllVideos));

            // Update local state
            setVideos(videos.filter(v => v.id !== videoToDelete));
            setVideoToDelete(null);
        }
    };

    if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;

    return (
        <div style={{ padding: '24px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>My Videos</h1>
                <Link href="/upload" className="btn btn-primary">
                    Upload Video
                </Link>
            </div>

            {videos.length === 0 ? (
                <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>No videos yet. Upload your first one!</p>
                </div>
            ) : (
                <div className="grid-layout">
                    {videos.map(video => (
                        <VideoCard key={video.id} video={video} onDelete={confirmDelete} />
                    ))}
                </div>
            )}

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Video"
            >
                <p>Are you sure you want to delete this video? This action cannot be undone.</p>
            </Modal>
        </div>
    );
}
