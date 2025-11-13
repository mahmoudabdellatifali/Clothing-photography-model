
import { GoogleGenAI, Modality } from "@google/genai";
import { 
    MannequinType, AspectRatio, MimeType, MannequinPose, ShotType, 
    MannequinStyle, LightingStyle, CameraAngle, CreativeStyle, BackgroundStyle, ClothingFit 
} from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable is not set.");
}

const getCreativeStylePrompt = (style: CreativeStyle): string => {
    switch (style) {
        case CreativeStyle.Minimalist:
            return "The overall aesthetic should be minimalist, with clean lines, negative space, and a muted, neutral color palette.";
        case CreativeStyle.VintageFilm:
            return "The image must have a vintage film aesthetic. Apply a subtle grain, slightly desaturated colors, and a warm tone reminiscent of 70s fashion photography.";
        case CreativeStyle.NeonPunk:
            return "The image must have a futuristic, neon-punk aesthetic. Use bold, vibrant neon lighting, a dark, moody background, and a high-tech feel.";
        case CreativeStyle.HighFashion:
            return "The image should evoke a high-fashion magazine editorial. Think bold, artistic, and avant-garde composition and posing.";
        case CreativeStyle.StreetStyle:
            return "The image must look like a candid street style photograph. The attitude should be cool and effortless.";
        case CreativeStyle.SciFi:
            return "The image should have a science-fiction theme. The mannequin and environment could have futuristic elements, materials, or lighting.";
        case CreativeStyle.Default:
        default:
            return "The image should be a clean, high-end commercial photograph, perfect for e-commerce.";
    }
}

export const generateMannequinImage = async (
    clothingImageBase64: string,
    mimeType: MimeType,
    options: {
        mannequinType: MannequinType;
        backgroundColor: string;
        additionalDetails: string;
        aspectRatio: AspectRatio;
        mannequinPose: MannequinPose;
        shotType: ShotType;
        mannequinStyle: MannequinStyle;
        lightingStyle: LightingStyle;
        cameraAngle: CameraAngle;
        creativeStyle: CreativeStyle;
        backgroundStyle: BackgroundStyle;
        clothingFit: ClothingFit;
    }
): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

    const {
        mannequinType, backgroundColor, additionalDetails, aspectRatio, mannequinPose,
        shotType, mannequinStyle, lightingStyle, cameraAngle, creativeStyle,
        backgroundStyle, clothingFit
    } = options;

    try {
        const systemInstruction = "You are an expert AI fashion photographer and stylist. Your sole purpose is to generate stunning, photorealistic commercial images by placing provided clothing onto virtual mannequins. You must follow all instructions with extreme precision. Any deviation from the user's explicit parameters is a failure.";
        
        let backgroundPrompt = '';
        switch (backgroundStyle) {
            case BackgroundStyle.SolidColor:
                backgroundPrompt = `The background MUST be a solid, seamless, professional studio backdrop of this exact hex color: ${backgroundColor}.`;
                break;
            case BackgroundStyle.Gradient:
                backgroundPrompt = `The background MUST be a smooth, two-tone gradient. The primary color should be ${backgroundColor}. Choose a secondary color that complements it beautifully.`;
                break;
            case BackgroundStyle.Studio:
                backgroundPrompt = `The background MUST be a realistic, professional photography studio scene. It could include softboxes, seamless paper, or other subtle studio elements, all tastefully blurred.`;
                break;
            case BackgroundStyle.Urban:
                backgroundPrompt = `The background MUST be a dynamic urban environment, like a stylish city street, a graffiti wall, or a modern architectural setting. The background should have a shallow depth of field (bokeh).`;
                break;
            case BackgroundStyle.Nature:
                backgroundPrompt = `The background MUST be a beautiful nature scene, such as a serene beach, a lush forest, or a minimalist desert landscape. The background should have a shallow depth of field (bokeh).`;
                break;
        }

        const prompt = `
            **--- MISSION ---**
            Generate a single, photorealistic, high-end commercial photograph based on the user-provided clothing image and the following strict parameters.

            **--- CORE DIRECTIVES (NON-NEGOTIABLE) ---**

            1.  **Clothing Integrity (Absolute Highest Priority):**
                -   You MUST preserve *every single detail* of the original clothing item. This includes the exact fabric texture, weave, sheen, patterns, graphics, color accuracy, wrinkles, folds, and seams.
                -   The way the clothing drapes and fits the mannequin MUST be determined by the **Clothing Fit** parameter: **'${clothingFit}'**.
                    -   'Fitted': The garment should be tailored and close to the mannequin's body.
                    -   'Oversized': The garment should be fashionably large, with exaggerated proportions.
                    -   'Flowy': The garment should appear light and airy, as if caught in a gentle breeze, emphasizing its drape.

            2.  **Aspect Ratio (Strictly Enforced):**
                -   The final image's aspect ratio MUST be exactly **${aspectRatio}**. This is a critical technical requirement.

            3.  **Camera & Framing (Strictly Enforced):**
                -   **Angle:** The camera perspective MUST be **'${cameraAngle}'**.
                -   **Shot Type:** The camera framing MUST be a **'${shotType}'** shot. If the shot type is 'Close-up', you must ignore the 'Pose' parameter and focus on a compelling detail of the garment.

            4.  **Lighting (Strictly Enforced):**
                -   The lighting style MUST be exactly **'${lightingStyle}'**. This should dramatically influence the mood and shadows in the image.

            **--- SUBJECT & SCENE DETAILS ---**

            -   **Mannequin Specification:**
                -   **Type:** A ${mannequinType} model.
                -   **Style:** A **${mannequinStyle}** finish. This is a crucial aesthetic detail.
                -   **Pose:** Unless the Shot Type is 'Close-up', the mannequin MUST be in a **'${mannequinPose}'** pose. The pose should feel natural for the chosen creative style.

            -   **Environment:**
                -   ${backgroundPrompt}

            -   **Overall Aesthetic:**
                -   **Creative Style:** ${getCreativeStylePrompt(creativeStyle)}

            ${additionalDetails ? `**Additional User Instructions:** You must also incorporate the following creative direction: "${additionalDetails}"` : ''}

            **--- FINAL CHECK & RESTRICTIONS ---**
            -   Output only the image. No text, logos, or watermarks.
            -   The final image must be clean, professional, and believable.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: clothingImageBase64,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                systemInstruction,
                responseModalities: [Modality.IMAGE],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const imageUrl = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
                return imageUrl;
            }
        }
        
        throw new Error("No image was generated in the response. The model may have refused the request.");

    } catch (error) {
        console.error("Error generating image with Gemini:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate image: ${error.message}`);
        }
        throw new Error("An unknown error occurred during image generation.");
    }
};