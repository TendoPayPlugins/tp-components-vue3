declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    inline: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    shortcutsOverride: {
        type: FunctionConstructor;
        default: undefined;
    };
    time: {
        type: BooleanConstructor;
        default: () => boolean;
    };
    disableDate: {
        type: FunctionConstructor;
        default: () => boolean;
    };
    modelValue: {
        type: import('vue').PropType<unknown[]>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: unknown[]) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    inline: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    shortcutsOverride: {
        type: FunctionConstructor;
        default: undefined;
    };
    time: {
        type: BooleanConstructor;
        default: () => boolean;
    };
    disableDate: {
        type: FunctionConstructor;
        default: () => boolean;
    };
    modelValue: {
        type: import('vue').PropType<unknown[]>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: unknown[]) => any) | undefined;
}>, {
    placeholder: string;
    disabled: boolean;
    showError: boolean;
    v: Record<string, any>;
    time: boolean;
    disableDate: Function;
    inline: boolean;
    shortcutsOverride: Function;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
