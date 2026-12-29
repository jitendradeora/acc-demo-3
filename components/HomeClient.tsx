"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

interface VideoModalProps {
    videoLink: string;
    videoLabel: string;
}

/**
 * Extracts a YouTube video ID from various URL formats
 * Supports: youtube.com/watch?v=, youtu.be/, youtube.com/embed/
 */
function extractYouTubeId(url: string): string | null {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    // If it's already just an ID (11 chars), return as-is
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
    return null;
}

export function VideoModal({ videoLink, videoLabel }: VideoModalProps) {
    const [showVideoModal, setShowVideoModal] = useState(false);

    const videoId = extractYouTubeId(videoLink);
    if (!videoId) return null;

    return (
        <>
            <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="group flex w-full items-center gap-4 text-right font-bold text-primary cursor-pointer"
            >
                <span className="w-12 h-12 shrink-0 rounded-lg flex items-center justify-center bg-club-blue text-primary transition-colors group-hover:bg-club-purple group-hover:text-white">
                    <Play size={20} fill="currentColor" />
                </span>
                <span className="font-headline text-lg leading-relaxed">
                    <span className="headline-link">{videoLabel}</span>
                </span>
            </button>

            {showVideoModal && (
                <div
                    className="fixed inset-0 z-[80] flex items-center justify-center bg-primary/90 p-4"
                    onClick={() => setShowVideoModal(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`فيديو: ${videoLabel}`}
                >
                    <div
                        className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setShowVideoModal(false)}
                            className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                            aria-label="إغلاق"
                        >
                            <X size={24} />
                        </button>
                        <iframe
                            title={videoLabel}
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                            className="absolute inset-0 w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </>
    );
}
