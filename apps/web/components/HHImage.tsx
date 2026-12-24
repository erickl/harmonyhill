'use client';

import Image from 'next/image';
import styles from "./HHImage.module.css"
import { ImageProps } from "@/types";

export default function HHImage({ src, ...props }: ImageProps) {
    let imgStyle = `${styles.imgGeneral}`;

    if (props.options?.rounded === true) {
        imgStyle += ` ${styles.rounding}`;
    }

    const hasCaption = Boolean(props.title || props.description);
    const captionBelow = props.options?.captionPosition === 'below';

    return (
        <div className={styles.figure}>
            <div className={styles.imageWrapper}
                style={{ aspectRatio: props.aspectRatio ?? "16/9" }}
            >
                <Image
                    className={imgStyle}
                    src={src}
                    alt={props.alt ?? ""}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    // Pre load only the first picture, if this image is in a carousel
                    // priority={props.options?.index === 0}
                />
                {hasCaption && !captionBelow && (
                    <div className={styles.caption}>
                        <span>
                            {props.title && <strong className={styles.title}>{props.title}</strong>}
                            {props.description}
                        </span>
                    </div>
                )}
            </div>
            {hasCaption && captionBelow && (
                <p className={styles.captionBelow}>
                    {props.title && <strong className={styles.title}>{props.title}</strong>}
                    {props.description}
                </p>
            )}
        </div>
    );
}