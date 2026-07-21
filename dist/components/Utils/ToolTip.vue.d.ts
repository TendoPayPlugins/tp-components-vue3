declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    text: {
        type: StringConstructor;
        required: false;
        default: () => null;
    };
    position: {
        type: StringConstructor;
        default: string;
        validator: (val: unknown) => boolean;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    text: {
        type: StringConstructor;
        required: false;
        default: () => null;
    };
    position: {
        type: StringConstructor;
        default: string;
        validator: (val: unknown) => boolean;
    };
}>> & Readonly<{}>, {
    text: string;
    position: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    default?: ((props: {}) => any) | undefined;
} & {
    icon?: ((props: {}) => any) | undefined;
} & {
    html?: ((props: {}) => any) | undefined;
};
