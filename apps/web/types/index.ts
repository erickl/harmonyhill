export interface ImageProps extends React.HTMLAttributes<HTMLDivElement> {
    src: string;
    alt?: string;
    // optional heading shown above the description
    title?: string;
    description?: string;
    width?: number;
    height?: number;
    aspectRatio?: string;
    
    options?: {
        // index useful if Image part of carousel slide, i.e if index == 0, might only preload first image
        index?: number; 
        rounded?: boolean;
        // where to show the description: inside the image frame (default) or below it
        captionPosition?: 'overlay' | 'below';
    }
}

export interface Deck extends React.HTMLAttributes<HTMLDivElement> {
    images: ImageProps[];
    options?: {
        rounded?: boolean,
        aspectRatio?: string,
        captionPosition?: 'overlay' | 'below',
    };
}