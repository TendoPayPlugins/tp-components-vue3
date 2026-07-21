declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    scrollable: {
        type: BooleanConstructor;
        default: boolean;
    };
    buttons: {
        type: BooleanConstructor;
        default: boolean;
    };
    closeOutside: {
        type: BooleanConstructor;
        default: boolean;
    };
    backdrop: {
        type: BooleanConstructor;
        default: boolean;
    };
    size: {
        type: StringConstructor;
        default: string;
    };
    zindex: {
        type: NumberConstructor;
        default: number;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: (...args: any[]) => void;
    save: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    scrollable: {
        type: BooleanConstructor;
        default: boolean;
    };
    buttons: {
        type: BooleanConstructor;
        default: boolean;
    };
    closeOutside: {
        type: BooleanConstructor;
        default: boolean;
    };
    backdrop: {
        type: BooleanConstructor;
        default: boolean;
    };
    size: {
        type: StringConstructor;
        default: string;
    };
    zindex: {
        type: NumberConstructor;
        default: number;
    };
}>> & Readonly<{
    onClose?: ((...args: any[]) => any) | undefined;
    onSave?: ((...args: any[]) => any) | undefined;
}>, {
    size: string;
    scrollable: boolean;
    buttons: boolean;
    closeOutside: boolean;
    backdrop: boolean;
    zindex: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    title?: ((props: {}) => any) | undefined;
} & {
    content?: ((props: {}) => any) | undefined;
} & {
    buttons?: ((props: {
        class: string;
    }) => any) | undefined;
};
