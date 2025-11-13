
import React, { useRef, useEffect } from 'react';
import {
    MannequinType, AspectRatio, MannequinPose, ShotType, MannequinStyle,
    LightingStyle, CameraAngle, CreativeStyle, AccordionSection, BackgroundStyle, ClothingFit
} from '../types';
import { AppState, Action } from '../App';
import { ImageUploader } from './ImageUploader';
import { OptionButton } from './OptionButton';
import { SparklesIcon } from './Icons';

type ControlPanelProps = {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    handleGenerate: () => void;
};


const Accordion: React.FC<{
    title: string;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
}> = ({ title, isOpen, onToggle, children }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    return (
        <div className="border-b border-gray-700">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center py-4 text-left text-gray-200 hover:bg-gray-700/50 px-2 rounded-t-md"
            >
                <span className="font-semibold">{title}</span>
                <svg
                    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div
                ref={contentRef}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                    maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
                }}
            >
                <div className="p-4 pt-0">{children}</div>
            </div>
        </div>
    );
};


export const ControlPanel: React.FC<ControlPanelProps> = ({ state, dispatch, handleGenerate }) => {
    const {
        clothingImage, uploadedImagePreview, mannequinType, mannequinStyle, mannequinPose, shotType,
        cameraAngle, lightingStyle, creativeStyle, backgroundColor, additionalDetails, aspectRatio,
        isLoading, openSections, backgroundStyle, clothingFit
    } = state;

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const setField = (field: keyof AppState, payload: any) => {
        dispatch({ type: 'SET_FIELD', field, payload });
    };

    const handleToggleSection = (sectionId: AccordionSection) => {
        const newOpenSections = new Set(openSections);
        if (newOpenSections.has(sectionId)) {
            newOpenSections.delete(sectionId);
        } else {
            newOpenSections.add(sectionId);
        }
        setField('openSections', newOpenSections);
    };
    
    // SMART INTEGRATION: Disable pose for close-up
    useEffect(() => {
        if (shotType === ShotType.CloseUp && mannequinPose !== MannequinPose.Standing) {
            setField('mannequinPose', MannequinPose.Standing);
        }
    }, [shotType]);

    // SMART INTEGRATION: Auto-select background for Street Style
    useEffect(() => {
        if (creativeStyle === CreativeStyle.StreetStyle && backgroundStyle !== BackgroundStyle.Urban) {
            setField('backgroundStyle', BackgroundStyle.Urban);
        }
    }, [creativeStyle]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'; // Reset height
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [additionalDetails]);

    const isPoseDisabled = shotType === ShotType.CloseUp;

    return (
        <div className="lg:col-span-2 bg-gray-800 p-6 rounded-2xl border border-gray-700 h-fit self-start">
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3 tracking-wide">1. UPLOAD IMAGE</h3>
                <ImageUploader
                    uploadedImagePreview={uploadedImagePreview}
                    dispatch={dispatch}
                />
            </div>
            
            <h3 className="text-sm font-semibold text-gray-300 mb-3 tracking-wide">2. CUSTOMIZE SHOT</h3>
            
            <Accordion title="Mannequin" isOpen={openSections.has('mannequin')} onToggle={() => handleToggleSection('mannequin')}>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(MannequinType).map(type => <OptionButton key={type} label={type} isSelected={mannequinType === type} onClick={() => setField('mannequinType', type)} />)}
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Style</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(MannequinStyle).map(style => <OptionButton key={style} label={style} isSelected={mannequinStyle === style} onClick={() => setField('mannequinStyle', style)} />)}
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Clothing Fit</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(ClothingFit).map(fit => <OptionButton key={fit} label={fit} isSelected={clothingFit === fit} onClick={() => setField('clothingFit', fit)} />)}
                        </div>
                    </div>
                     <div className={isPoseDisabled ? 'transition-opacity duration-300 opacity-50' : ''}>
                        <label className="text-xs text-gray-400 block mb-2">Pose {isPoseDisabled && '(N/A for Close-up)'}</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(MannequinPose).map(pose => <OptionButton key={pose} label={pose} isSelected={mannequinPose === pose} onClick={() => setField('mannequinPose', pose)} disabled={isPoseDisabled} />)}
                        </div>
                    </div>
                </div>
            </Accordion>

            <Accordion title="Composition" isOpen={openSections.has('composition')} onToggle={() => handleToggleSection('composition')}>
                <div className="space-y-4">
                     <div>
                        <label className="text-xs text-gray-400 block mb-2">Shot Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(ShotType).map(type => <OptionButton key={type} label={type} isSelected={shotType === type} onClick={() => setField('shotType', type)} />)}
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Camera Angle</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(CameraAngle).map(angle => <OptionButton key={angle} label={angle} isSelected={cameraAngle === angle} onClick={() => setField('cameraAngle', angle)} />)}
                        </div>
                    </div>
                </div>
            </Accordion>
            
            <Accordion title="Ambiance" isOpen={openSections.has('ambiance')} onToggle={() => handleToggleSection('ambiance')}>
                <div className="space-y-4">
                     <div>
                        <label className="text-xs text-gray-400 block mb-2">Lighting</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(LightingStyle).map(style => <OptionButton key={style} label={style} isSelected={lightingStyle === style} onClick={() => setField('lightingStyle', style)} />)}
                        </div>
                    </div>
                     <div>
                        <label className="text-xs text-gray-400 block mb-2">Creative Style</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(CreativeStyle).map(style => <OptionButton key={style} label={style} isSelected={creativeStyle === style} onClick={() => setField('creativeStyle', style)} />)}
                        </div>
                    </div>
                </div>
            </Accordion>
            
            <Accordion title="Environment" isOpen={openSections.has('environment')} onToggle={() => handleToggleSection('environment')}>
                 <div className="space-y-4">
                     <div>
                        <label className="text-xs text-gray-400 block mb-2">Background Style</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(BackgroundStyle).map(style => <OptionButton key={style} label={style} isSelected={backgroundStyle === style} onClick={() => setField('backgroundStyle', style)} />)}
                        </div>
                    </div>
                    {backgroundStyle === BackgroundStyle.SolidColor && (
                        <div>
                            <label className="text-xs text-gray-400 block mb-2">Background Color</label>
                            <div className="flex items-center gap-4">
                               <input type="color" id="bg-color-picker" value={backgroundColor} onChange={(e) => setField('backgroundColor', e.target.value)} className="w-12 h-12 p-1 bg-gray-800 border border-gray-600 rounded-lg cursor-pointer appearance-none" aria-label="Background color picker"/>
                               <div className="flex-1 px-3 py-2.5 text-center text-sm font-mono text-gray-300 bg-gray-700 border border-gray-600 rounded-md">{backgroundColor}</div>
                            </div>
                        </div>
                    )}
                </div>
            </Accordion>

            <Accordion title="Output" isOpen={openSections.has('output')} onToggle={() => handleToggleSection('output')}>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Image Size</label>
                        <div className="grid grid-cols-3 gap-2">
                            {Object.values(AspectRatio).map(ratio => <OptionButton key={ratio} label={ratio} isSelected={aspectRatio === ratio} onClick={() => setField('aspectRatio', ratio)} />)}
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 block mb-2">Additional Details (Optional)</label>
                        <textarea ref={textareaRef} value={additionalDetails} onChange={(e) => setField('additionalDetails', e.target.value)} placeholder="e.g., dynamic pose, facing left..." className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-gray-200 placeholder:text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow text-sm resize-none overflow-hidden" rows={2}></textarea>
                    </div>
                </div>
            </Accordion>

            <div className="mt-8">
                <button onClick={handleGenerate} disabled={isLoading || !clothingImage} className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-lg hover:shadow-indigo-500/40">
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating...
                        </>
                    ) : (
                        <>
                            <SparklesIcon />
                            Generate Image
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};