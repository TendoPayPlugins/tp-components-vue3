declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    actions: {
        type: (ArrayConstructor | FunctionConstructor)[];
        required: true;
    };
    position: {
        type: StringConstructor;
        default: string;
    };
    buttonClass: {
        type: StringConstructor;
        default: string;
    };
    isDisabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    item: {
        type: (StringConstructor | NumberConstructor | ObjectConstructor)[];
        default: () => null;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    actions: {
        type: (ArrayConstructor | FunctionConstructor)[];
        required: true;
    };
    position: {
        type: StringConstructor;
        default: string;
    };
    buttonClass: {
        type: StringConstructor;
        default: string;
    };
    isDisabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    item: {
        type: (StringConstructor | NumberConstructor | ObjectConstructor)[];
        default: () => null;
    };
}>> & Readonly<{}>, {
    item: string | number | Record<string, any>;
    position: string;
    buttonClass: string;
    isDisabled: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    icon?: ((props: {}) => any) | undefined;
};
