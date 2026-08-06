declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    data: {
        new (blobParts?: BlobPart[], options?: BlobPropertyBag): Blob;
        prototype: Blob;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    filename: {
        type: StringConstructor;
        default: string;
    };
    async: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    download: (...args: any[]) => void;
    asyncDone: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    data: {
        new (blobParts?: BlobPart[], options?: BlobPropertyBag): Blob;
        prototype: Blob;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    filename: {
        type: StringConstructor;
        default: string;
    };
    async: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
}>> & Readonly<{
    onDownload?: ((...args: any[]) => any) | undefined;
    onAsyncDone?: ((...args: any[]) => any) | undefined;
}>, {
    disabled: boolean;
    options: unknown[];
    filename: string;
    async: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    text?: ((props: {}) => any) | undefined;
};
