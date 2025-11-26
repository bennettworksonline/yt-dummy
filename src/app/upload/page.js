'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { getCurrentUser } from '@/utils/auth';
import { saveVideoFile } from '@/utils/db';

export default function UploadPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [videoFile, setVideoFile] = useState(null);
    const [videoUrl, setVideoUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const router = useRouter();

    // Check auth
    useEffect(() => {
        const user = getCurrentUser();
        if (!user) router.push('/login');
    }, [router]);

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            if (type === 'video') {
                setVideoUrl(url);
                setVideoFile(file);
            }
            if (type === 'thumbnail') setThumbnail(url);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUploading(true);
        const user = getCurrentUser();

        try {
            // Save actual file to IndexedDB
            const fileId = await saveVideoFile(videoFile);

            const newVideo = {
                id: fileId, // Use DB ID as video ID
                userId: user.email,
                title,
                description,
                thumbnail: thumbnail || 'https://via.placeholder.com/640x360',
                videoUrl: null, // Don't store blob URL
                views: 0,
                uploadedAt: new Date().toLocaleDateString(),
                duration: '00:00'
            };

            const existingVideos = JSON.parse(localStorage.getItem('videos') || '[]');
            localStorage.setItem('videos', JSON.stringify([newVideo, ...existingVideos]));

            setIsUploading(false);
            router.push('/dashboard');
        } catch (error) {
            console.error('Upload failed:', error);
            setIsUploading(false);
            alert('Failed to upload video. Please try again.');
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px' }}>Upload Video</h1>

            <div className="glass-panel" style={{ padding: '40px' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Video File Upload */}
                    <div style={{ border: '2px dashed var(--glass-border)', borderRadius: 'var(--radius-md)', padding: '40px', textAlign: 'center', cursor: 'pointer', background: videoUrl ? 'rgba(0,0,0,0.2)' : 'transparent' }}>
                        <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => handleFileChange(e, 'video')}
                            style={{ display: 'none' }}
                            id="video-upload"
                        />
                        <label htmlFor="video-upload" style={{ cursor: 'pointer', display: 'block', width: '100%', height: '100%' }}>
                            {videoUrl ? (
                                <div>
                                    <p style={{ color: '#4caf50', marginBottom: '8px' }}>✓ Video Selected</p>
                                    <video src={videoUrl} style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }} controls />
                                </div>
                            ) : (
                                <div>
                                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>☁️</div>
                                    <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Drag and drop video files to upload</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your videos will be private until you publish them.</p>
                                    <div className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-block' }}>Select Files</div>
                                </div>
                            )}
                        </label>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Title (required)</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="Add a title that describes your video"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Description</label>
                                <textarea
                                    className="input-field"
                                    placeholder="Tell viewers about your video"
                                    rows="5"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    style={{ resize: 'vertical' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Thumbnail</label>
                            <div style={{ border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', padding: '16px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--glass-bg)', overflow: 'hidden' }}>
                                {thumbnail ? (
                                    <img src={thumbnail} alt="Thumbnail preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <div style={{ textAlign: 'center' }}>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Upload a file or paste URL</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleFileChange(e, 'thumbnail')}
                                            style={{ fontSize: '0.8rem' }}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                        <button type="button" onClick={() => router.back()} className="btn btn-ghost">Cancel</button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={!title || !videoUrl || isUploading}
                            style={{ opacity: (!title || !videoUrl || isUploading) ? 0.5 : 1 }}
                        >
                            {isUploading ? 'Uploading...' : 'Save Video'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
