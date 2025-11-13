
import React from 'react';
import { DownloadIcon } from './Icons';

type OutputDisplayProps = {
    isLoading: boolean;
    error: string | null;
    generatedImage: string | null;
    handleDownload: () => void;
};

const Placeholder = () => (
    <div className="text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-200">Image Output</h3>
        <p className="mt-1 text-sm text-gray-400">Your generated image will appear here.</p>
    </div>
);

const LoadingIndicator = () => (
    <div className="text-center text-gray-400">
        <svg className="animate-spin mx-auto h-10 w-10 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 font-medium">Generating your masterpiece...</p>
        <p className="text-sm text-gray-500 mt-1">This may take a moment.</p>
    </div>
);

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ isLoading, error, generatedImage, handleDownload }) => {
    return (
        <div className="lg:col-span-3 bg-gray-800 p-6 rounded-2xl border border-gray-700 flex items-center justify-center">
            <div className="w-full h-full min-h-[400px] lg:min-h-[600px] flex items-center justify-center bg-black bg-opacity-20 rounded-lg relative overflow-hidden">
                {error && <div className="text-red-400 bg-red-900 bg-opacity-50 p-4 rounded-lg text-center absolute z-10">{error}</div>}
                
                {!isLoading && !generatedImage && !error && <Placeholder />}
                
                {isLoading && <LoadingIndicator />}
                
                {generatedImage && !isLoading && !error && (
                    <div className="flex flex-col items-center justify-center gap-4 w-full h-full p-4">
                        <img src={generatedImage} alt="Generated mannequin" className="max-w-full max-h-[90%] object-contain rounded-lg shadow-2xl shadow-black/30" />
                        <button onClick={handleDownload} className="flex items-center justify-center bg-gray-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-500 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-gray-400/30">
                            <DownloadIcon />
                            Download Image
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
