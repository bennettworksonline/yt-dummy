'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import VideoCard from '@/components/VideoCard';
import { getVideoFile } from '@/utils/db';

function WatchContent() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [video, setVideo] = useState(null);
    const [videoUrl, setVideoUrl] = useState(null);
    const [relatedVideos, setRelatedVideos] = useState([]);

    useEffect(() => {
        if (!id) return;

        const storedVideos = JSON.parse(localStorage.getItem('videos') || '[]');
        const currentVideo = storedVideos.find(v => v.id === id);
        const others = storedVideos.filter(v => v.id !== id);

        setVideo(currentVideo);
        setRelatedVideos(others);

        if (currentVideo) {
            // Fetch actual file from DB
            getVideoFile(currentVideo.id).then(file => {
                if (file) {
                    const url = URL.createObjectURL(file);
                    setVideoUrl(url);
                }
            });
        }

        return () => {
            if (videoUrl) URL.revokeObjectURL(videoUrl);
        };
    }, [id]);

    if (!id) return <div style={{ padding: '40px', textAlign: 'center' }}>No video specified</div>;
    if (!video) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;

    return (
        <div style={{ padding: '24px 0', display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
            {/* Main Content */}
            <div>
                <div className="glass-panel" style={{ overflow: 'hidden', marginBottom: '16px' }}>
                    <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
                        {videoUrl ? (
                            <video
                                src={videoUrl}
                                controls
                                autoPlay
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                            />
                        ) : (
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                {video ? 'Loading video...' : 'Video not available'}
                            </div>
                        )}
                    </div>
                </div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px' }}>{video.title}</h1>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--glass-border)' }}>
                    <div style={{ color: 'var(--text-secondary)' }}>
                        {video.views || 0} views • {video.uploadedAt || 'Unknown date'}
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <button className="btn btn-ghost">👍 Like</button>
                        <button className="btn btn-ghost">👎 Dislike</button>
                        <button className="btn btn-ghost">↗ Share</button>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '16px', background: 'var(--glass-bg)' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '8px' }}>Description</p>
                    <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        {video.description || 'No description provided.'}
                    </p>
                </div>
            </div>

            {/* Sidebar / Up Next */}
            <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '16px' }}>Up Next</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {relatedVideos.map(v => (
                        <Link key={v.id} href={`/watch?id=${v.id}`} style={{ display: 'flex', gap: '8px', textDecoration: 'none' }}>
                            <div style={{ width: '160px', height: '90px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                                <img src={v.thumbnail} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {v.title}
                                </h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{v.views || 0} views</p>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{v.uploadedAt}</p>
                            </div>
                        </Link>
                    ))}
                    {relatedVideos.length === 0 && (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No other videos available.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function WatchPage() {
    return (
        <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>}>
            <WatchContent />
        </Suspense>
    );
}
