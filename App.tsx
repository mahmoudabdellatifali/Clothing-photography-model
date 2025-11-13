
import React, { useReducer, useCallback } from 'react';
import { 
    MannequinType, AspectRatio, MimeType, MannequinPose, ShotType, MannequinStyle, 
    LightingStyle, CameraAngle, CreativeStyle, BackgroundStyle, ClothingFit, AccordionSection
} from './types';
import { generateMannequinImage } from './services/geminiService';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { OutputDisplay } from './components/OutputDisplay';

// Define state shape
export type AppState = {
    clothingImage: string | null;
    uploadedImagePreview: string | null;
    mimeType: MimeType;
    mannequinType: MannequinType;
    mannequinStyle: MannequinStyle;
    clothingFit: ClothingFit;
    mannequinPose: MannequinPose;
    shotType: ShotType;
    lightingStyle: LightingStyle;
    cameraAngle: CameraAngle;
    creativeStyle: CreativeStyle;
    backgroundStyle: BackgroundStyle;
    backgroundColor: string;
    additionalDetails: string;
    aspectRatio: AspectRatio;
    generatedImage: string | null;
    isLoading: boolean;
    error: string | null;
    openSections: Set<AccordionSection>;
};

// Define actions
export type Action = 
    | { type: 'SET_FIELD'; field: keyof AppState; payload: any }
    | { type: 'START_GENERATION' }
    | { type: 'GENERATION_SUCCESS'; payload: string }
    | { type: 'GENERATION_ERROR'; payload: string }
    | { type: 'SET_UPLOAD_DATA'; payload: { imageBase64: string; previewUrl: string; mimeType: MimeType } };

const initialState: AppState = {
    clothingImage: null,
    uploadedImagePreview: null,
    mimeType: 'image/png',
    mannequinType: MannequinType.Female,
    mannequinStyle: MannequinStyle.Realistic,
    clothingFit: ClothingFit.Fitted,
    mannequinPose: MannequinPose.Standing,
    shotType: ShotType.FullBody,
    lightingStyle: LightingStyle.Studio,
    cameraAngle: CameraAngle.EyeLevel,
    creativeStyle: CreativeStyle.Default,
    backgroundStyle: BackgroundStyle.SolidColor,
    backgroundColor: '#f0f0f0',
    additionalDetails: '',
    aspectRatio: AspectRatio.Portrait,
    generatedImage: null,
    isLoading: false,
    error: null,
    openSections: new Set(['mannequin']),
};

function reducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case 'SET_FIELD':
            return { ...state, [action.field]: action.payload, error: action.field === 'error' ? action.payload : state.error };
        case 'SET_UPLOAD_DATA':
            return { 
                ...state, 
                clothingImage: action.payload.imageBase64,
                uploadedImagePreview: action.payload.previewUrl,
                mimeType: action.payload.mimeType,
                error: null 
            };
        case 'START_GENERATION':
            return { ...state, isLoading: true, generatedImage: null, error: null };
        case 'GENERATION_SUCCESS':
            return { ...state, isLoading: false, generatedImage: action.payload };
        case 'GENERATION_ERROR':
            return { ...state, isLoading: false, error: action.payload };
        default:
            return state;
    }
}

const App: React.FC = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleGenerate = async () => {
        if (!state.clothingImage) {
            dispatch({ type: 'SET_FIELD', field: 'error', payload: "Please upload a clothing image first." });
            return;
        }
        dispatch({ type: 'START_GENERATION' });
        try {
            const { clothingImage, mimeType, generatedImage, isLoading, error, openSections, uploadedImagePreview, ...options } = state;
            const result = await generateMannequinImage(
                clothingImage, mimeType, options
            );
            dispatch({ type: 'GENERATION_SUCCESS', payload: result });
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
            dispatch({ type: 'GENERATION_ERROR', payload: errorMessage });
        }
    };

    const handleDownload = useCallback(() => {
        if (!state.generatedImage) return;
        const link = document.createElement('a');
        link.href = state.generatedImage;
        const extension = state.generatedImage.split(';')[0].split('/')[1] || 'png';
        link.download = `ai-mannequin-image.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [state.generatedImage]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
            <Header />
            <main className="flex-grow p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 h-full">
                    <ControlPanel
                        state={state}
                        dispatch={dispatch}
                        handleGenerate={handleGenerate}
                    />
                    <OutputDisplay
                        isLoading={state.isLoading}
                        error={state.error}
                        generatedImage={state.generatedImage}
                        handleDownload={handleDownload}
                    />
                </div>
            </main>
        </div>
    );
};

export default App;