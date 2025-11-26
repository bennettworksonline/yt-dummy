'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function EditContent() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const router = useRouter();

    useEffect(() => {
        if (!id) {
            router.push('/dashboard');
            return;
        }

        const storedVideos = JSON.parse(localStorage.getItem('videos') || '[]');
        const video = storedVideos.find(v => v.id === id);
        if (video) {
            setTitle(video.title);
            setDescription(video.description);
            setThumbnail(video.thumbnail);
            setVideoUrl(video.videoUrl);
        } else {
            router.push('/dashboard');
        }
    }, [id, router]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const storedVideos = JSON.parse(localStorage.getItem('videos') || '[]');
        const updatedVideos = storedVideos.map(v => {
            if (v.id === id) {
                return { ...v, title, description, thumbnail };
            }
            return v;
        });

        localStorage.setItem('videos', JSON.stringify(updatedVideos));
        router.push('/dashboard');
    };

    if (!id) return null;

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '24px' }}>Edit Video</h1>

            <div className="glass-panel" style={{ padding: '40px' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Title</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Description</label>
                                <textarea
                                    className="input-field"
                                    rows="5"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    style={{ resize: 'vertical' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Thumbnail Preview</label>
                            <div style={{ border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', padding: '16px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--glass-bg)', overflow: 'hidden' }}>
                                <img src={thumbnail} alt="Thumbnail preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ marginTop: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Upload Thumbnail</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="input-field"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setThumbnail(reader.result);
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                                    Or enter URL below:
                                </p>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={thumbnail}
                                    onChange={(e) => setThumbnail(e.target.value)}
                                    placeholder="https://..."
                                    style={{ marginTop: '8px' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                        <button type="button" onClick={() => router.back()} className="btn btn-ghost">Cancel</button>
                        <button type="submit" className="btn btn-primary">Save Changes</button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default function EditPage() {
    return (
        <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>}>
            <EditContent />
        </Suspense>
    );
}
