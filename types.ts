
export enum MannequinType {
    Female = 'Female',
    Male = 'Male',
    Neutral = 'Gender-Neutral',
}

export enum MannequinStyle {
    Realistic = 'Photorealistic',
    FacelessWhite = 'Faceless White',
    MatteBlack = 'Matte Black',
    GlossyBlack = 'Glossy Black',
    Wooden = 'Wooden',
    Chrome = 'Chrome',
    Wireframe = 'Wireframe',
}

export enum ClothingFit {
    Fitted = 'Fitted',
    Oversized = 'Oversized',
    Flowy = 'Flowy',
}

export enum AspectRatio {
    Square = '1:1',
    Portrait = '9:16',
    Landscape = '16:9',
}

export enum MannequinPose {
    Standing = 'Standing',
    Walking = 'Walking',
    Posing = 'Posing',
    Sitting = 'Sitting',
    Leaning = 'Leaning',
    Action = 'Action',
    HandOnHip = 'Hand on Hip',
    Reclining = 'Reclining',
    Dancing = 'Dancing',
    Jumping = 'Jumping',
}

export enum ShotType {
    FullBody = 'Full Body',
    UpperBody = 'Upper Body',
    CloseUp = 'Close-up',
    DutchAngle = 'Dutch Angle',
    BirdsEyeView = "Bird's Eye View",
}

export enum LightingStyle {
    Studio = 'Studio',
    Natural = 'Natural',
    Dramatic = 'Dramatic',
    RingLight = 'Ring Light',
    Rembrandt = 'Rembrandt',
    SplitLight = 'Split Light',
    Backlight = 'Backlight',
}

export enum CameraAngle {
    EyeLevel = 'Eye-Level',
    HighAngle = 'High Angle',
    LowAngle = 'Low Angle',
}

export enum CreativeStyle {
    Default = 'Default',
    Minimalist = 'Minimalist',
    VintageFilm = 'Vintage Film',
    NeonPunk = 'Neon Punk',
    HighFashion = 'High Fashion',
    StreetStyle = 'Street Style',
    SciFi = 'Sci-Fi',
}

export enum BackgroundStyle {
    SolidColor = 'Solid Color',
    Gradient = 'Gradient',
    Studio = 'Studio Scene',
    Urban = 'Urban Scene',
    Nature = 'Nature Scene',
}


export type MimeType = 'image/jpeg' | 'image/png' | 'image/webp';

export type AccordionSection = 'mannequin' | 'composition' | 'ambiance' | 'environment' | 'output';