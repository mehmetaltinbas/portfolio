const MEDIA_NODE_TYPES = new Set(['image', 'video']);

interface TipTapNode {
    type?: string;
    attrs?: { src?: unknown };
    content?: unknown;
}

/** Every uploaded-media URL (images and videos) a TipTap document still references. */
export function extractMediaUrlsFromTipTapJson(value: unknown): Set<string> {
    const urls = new Set<string>();
    if (!value || typeof value !== 'object') return urls;

    const node = value as TipTapNode;

    if (node.type && MEDIA_NODE_TYPES.has(node.type) && typeof node.attrs?.src === 'string') {
        urls.add(node.attrs.src);
    }

    if (Array.isArray(node.content)) {
        for (const child of node.content) {
            for (const url of extractMediaUrlsFromTipTapJson(child)) {
                urls.add(url);
            }
        }
    }

    return urls;
}
