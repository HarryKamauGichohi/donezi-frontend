'use client';

import { useState, useCallback } from 'react';

interface ImageUploaderProps {
    maxImages?: number;
    maxImageSize?: number;
    maxVideoSize?: number;
    onUpload: (files: { images: File[]; video: File | null }) => Promise<void>;
}

export default function ImageUploader({
    maxImages = 10,
    maxImageSize = 5 * 1024 * 1024, // 5MB
    maxVideoSize = 50 * 1024 * 1024, // 50MB
    onUpload,
}: ImageUploaderProps) {
    const [images, setImages] = useState<File[]>([]);
    const [video, setVideo] = useState<File | null>(null);
    const [previews, setPreviews] = useState<string[]>([]);
    const [videoPreview, setVideoPreview] = useState<string | null>(null);
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);

    const validateImage = (file: File): string | null => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            return `Invalid image type. Allowed: JPG, PNG, WebP. Got: ${file.type}`;
        }
        if (file.size > maxImageSize) {
            return `Image too large. Maximum ${maxImageSize / 1024 / 1024}MB. Yours is ${(file.size / 1024 / 1024).toFixed(2)}MB`;
        }
        return null;
    };

    const validateVideo = (file: File): string | null => {
        const allowedTypes = ['video/mp4', 'video/webm'];
        if (!allowedTypes.includes(file.type)) {
            return `Invalid video type. Allowed: MP4, WebM. Got: ${file.type}`;
        }
        if (file.size > maxVideoSize) {
            return `Video too large. Maximum ${maxVideoSize / 1024 / 1024}MB. Yours is ${(file.size / 1024 / 1024).toFixed(2)}MB`;
        }
        return null;
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError('');
        const files = Array.from(e.target.files || []);

        if (images.length + files.length > maxImages) {
            setError(`Maximum ${maxImages} images allowed`);
            return;
        }

        const validFiles: File[] = [];
        const newPreviews: string[] = [];

        for (const file of files) {
            const validationError = validateImage(file);
            if (validationError) {
                setError(validationError);
                return;
            }
            validFiles.push(file);
            newPreviews.push(URL.createObjectURL(file));
        }

        setImages([...images, ...validFiles]);
        setPreviews([...previews, ...newPreviews]);
    };

    const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError('');
        const file = e.target.files?.[0];
        if (!file) return;

        const validationError = validateVideo(file);
        if (validationError) {
            setError(validationError);
            return;
        }

        setVideo(file);
        setVideoPreview(URL.createObjectURL(file));
    };

    const removeImage = (index: number) => {
        URL.revokeObjectURL(previews[index]);
        setImages(images.filter((_, i) => i !== index));
        setPreviews(previews.filter((_, i) => i !== index));
    };

    const removeVideo = () => {
        if (videoPreview) {
            URL.revokeObjectURL(videoPreview);
        }
        setVideo(null);
        setVideoPreview(null);
    };

    const handleUpload = async () => {
        if (images.length === 0 && !video) {
            setError('Please select at least one file to upload');
            return;
        }

        setUploading(true);
        setError('');

        try {
            await onUpload({ images, video });
            // Clear on success
            setImages([]);
            setVideo(null);
            previews.forEach(p => URL.revokeObjectURL(p));
            setPreviews([]);
            if (videoPreview) URL.revokeObjectURL(videoPreview);
            setVideoPreview(null);
        } catch (err: any) {
            setError(err.message || 'Upload failed. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-4">
            {/* Image Upload */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Images ({images.length}/{maxImages})
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageSelect}
                        className="hidden"
                        id="image-upload"
                        disabled={uploading || images.length >= maxImages}
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                        <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-600">
                            {images.length >= maxImages ? 'Maximum images reached' : 'Click to upload or drag and drop'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            JPG, PNG, or WebP (max {maxImageSize / 1024 / 1024}MB each)
                        </p>
                    </label>
                </div>

                {/* Image Previews */}
                {previews.length > 0 && (
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-4">
                        {previews.map((preview, index) => (
                            <div key={index} className="relative group">
                                <img
                                    src={preview}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-24 object-cover rounded"
                                />
                                <button
                                    onClick={() => removeImage(index)}
                                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                    type="button"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Video Upload */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Video (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                    <input
                        type="file"
                        accept="video/mp4,video/webm"
                        onChange={handleVideoSelect}
                        className="hidden"
                        id="video-upload"
                        disabled={uploading || !!video}
                    />
                    <label htmlFor="video-upload" className="cursor-pointer">
                        <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <p className="text-gray-600">
                            {video ? 'Video selected' : 'Click to upload video'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            MP4 or WebM (max {maxVideoSize / 1024 / 1024}MB)
                        </p>
                    </label>
                </div>

                {/* Video Preview */}
                {videoPreview && (
                    <div className="relative mt-4">
                        <video
                            src={videoPreview}
                            controls
                            className="w-full max-h-64 rounded"
                        />
                        <button
                            onClick={removeVideo}
                            className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-2"
                            type="button"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            {/* Upload Button */}
            <button
                onClick={handleUpload}
                disabled={uploading || (images.length === 0 && !video)}
                className="btn btn-primary w-full"
            >
                {uploading ? 'Uploading...' : `Upload ${images.length + (video ? 1 : 0)} file(s)`}
            </button>
        </div>
    );
}
