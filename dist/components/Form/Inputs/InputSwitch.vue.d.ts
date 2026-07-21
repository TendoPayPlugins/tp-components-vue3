declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    enabledIcon: {
        type: ObjectConstructor;
        default: null;
    };
    disabledIcon: {
        type: ObjectConstructor;
        default: null;
    };
    enabledText: {
        type: StringConstructor;
        default: null;
    };
    disabledText: {
        type: StringConstructor;
        default: null;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<boolean>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    enabledIcon: {
        type: ObjectConstructor;
        default: null;
    };
    disabledIcon: {
        type: ObjectConstructor;
        default: null;
    };
    enabledText: {
        type: StringConstructor;
        default: null;
    };
    disabledText: {
        type: StringConstructor;
        default: null;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<boolean>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    disabled: boolean;
    showError: boolean;
    v: Record<string, any>;
    enabledIcon: Record<string, any>;
    disabledIcon: Record<string, any>;
    enabledText: string;
    disabledText: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
