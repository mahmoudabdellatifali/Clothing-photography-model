
import React, { useState, useCallback, DragEvent } from 'react';
import { MimeType } from '../types';
import { Action } from '../App';
import { UploadIcon } from './Icons';

type ImageUploaderProps = {
    uploadedImagePreview: string | null;
    dispatch: React.Dispatch<Action>;
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({
    uploadedImagePreview,
    dispatch,
}) => {
    const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);

    const processFile = useCallback((file: File) => {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            dispatch({ type: 'SET_FIELD', field: 'error', payload: 'Invalid file type. Please upload a JPEG, PNG, or WebP image.' });
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            const imageBase64 = (reader.result as string).split(',')[1];
            const previewUrl = reader.result as string;
            const mimeType = file.type as MimeType;
            dispatch({ type: 'SET_UPLOAD_DATA', payload: { imageBase64, previewUrl, mimeType } });
        };
        reader.onerror = () => {
            dispatch({ type: 'SET_FIELD', field: 'error', payload: 'Failed to read the file.' });
        };
        reader.readAsDataURL(file);
    }, [dispatch]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const handleDragEnter = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(true);
    };

    const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(true);
    };

    const handleDragLeave = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(false);
    };

    const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDraggingOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    return (
        <>
            <label
                htmlFor="file-upload"
                className="cursor-pointer group"
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div className={`border-2 border-dashed border-gray-600 rounded-lg p-6 text-center transition-all duration-300 ${isDraggingOver ? 'border-indigo-400 bg-gray-700 scale-105' : 'group-hover:border-indigo-400 group-hover:bg-gray-700'}`}>
                    {uploadedImagePreview ? (
                        <img src={uploadedImagePreview} alt="Clothing preview" className="max-h-32 mx-auto rounded-md" />
                    ) : (
                        <div className="flex flex-col items-center text-gray-400">
                            <UploadIcon />
                            <p className="mt-2 text-sm">Click to upload or drag & drop</p>
                            <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
                        </div>
                    )}
                </div>
            </label>
            <input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
        </>
    );
};