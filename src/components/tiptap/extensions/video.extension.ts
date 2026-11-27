import { mergeAttributes, Node } from '@tiptap/core';

declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        video: {
            setVideo: (options: { src: string }) => ReturnType;
        };
    }
}

/**
 * An uploaded video file embedded in rich-text content. Rendered inside a
 * `.tiptap-video` wrapper, which is what the media lightbox hooks onto.
 */
export const Video = Node.create<{ controls: boolean }>({
    name: 'video',
    group: 'block',
    atom: true,
    draggable: true,

    addOptions() {
        // Off in the read-only viewer, where clicking a video opens the lightbox instead.
        return { controls: true };
    },

    addAttributes() {
        return {
            src: { default: null },
        };
    },

    parseHTML() {
        return [{ tag: 'div.tiptap-video video[src]' }, { tag: 'video[src]' }];
    },

    renderHTML({ HTMLAttributes }) {
        return [
            'div',
            { class: 'tiptap-video' },
            [
                'video',
                mergeAttributes(HTMLAttributes, {
                    preload: 'metadata',
                    playsinline: 'true',
                    ...(this.options.controls ? { controls: 'true' } : {}),
                }),
            ],
        ];
    },

    addCommands() {
        return {
            setVideo:
                (options) =>
                ({ commands }) =>
                    commands.insertContent({ type: this.name, attrs: options }),
        };
    },
});
