import Link from 'next/link';

export default function VideoCard({ video, onDelete }) {
    return (
        <div className="glass-panel" style={{ overflow: 'hidden', transition: 'transform 0.2s' }}>
            <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
                <img
                    src={video.thumbnail || 'https://via.placeholder.com/640x360'}
                    alt={video.title}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    background: 'rgba(0,0,0,0.8)',
                    padding: '2px 4px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                }}>
                    {video.duration || '00:00'}
                </div>
            </div>
            <div style={{ padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px', lineHeight: '1.4' }}>
                        {video.title}
                    </h3>
                    <Link
                        href={`/edit?id=${video.id}`}
                        className="btn-ghost"
                        style={{ padding: '4px', marginLeft: 'auto', color: 'var(--text-secondary)' }}
                        title="Edit Video"
                    >
                        ✎
                    </Link>
                    <button
                        onClick={() => onDelete(video.id)}
                        className="btn-ghost"
                        style={{ padding: '4px', marginLeft: '8px', color: '#ff3b30' }}
                        title="Delete Video"
                    >
                        ✕
                    </button>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    {video.views || 0} views • {video.uploadedAt || 'Just now'}
                </p>
                <Link href={`/watch?id=${video.id}`} className="btn btn-primary" style={{ width: '100%', padding: '8px', fontSize: '0.9rem' }}>
                    Watch Now
                </Link>
            </div>
        </div>
    );
}
